import { useQueryClient } from '@tanstack/react-query';
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  Database,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import {
  applyWaitingServiceWorker,
  buildAnonymizedDiagnosticReport,
  checkForServiceWorkerUpdate,
  collectPwaDiagnostics,
  formatBytes,
  refreshAppCacheSafely,
  type PwaDiagnosticsSnapshot,
  type ServiceWorkerStatus
} from '../../utils/pwaDiagnostics';
import { BottomSheet } from '../ui/BottomSheet';
import { Button } from '../ui/Button';

export interface PwaDiagnosticsSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

function getSwBadge(status: ServiceWorkerStatus): { label: string; className: string } {
  switch (status) {
    case 'active':
      return {
        label: 'Actif',
        className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
      };
    case 'waiting':
      return {
        label: 'Mise à jour prête',
        className: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
      };
    case 'installing':
      return {
        label: 'Installation…',
        className: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
      };
    case 'none':
      return {
        label: 'Inactif',
        className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
      };
    default:
      return {
        label: 'Non supporté',
        className: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
      };
  }
}

function formatSyncDate(iso: string | null): string {
  if (!iso) return 'Aucune synchro récente enregistrée';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '—';
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(parsed);
}

/**
 * Tiroir « Diagnostics & Stockage » (PWA Offline-First) :
 * affiche l'espace utilisé par IndexedDB/Cache, l'état du Service Worker,
 * la date de dernière synchro et permet de rafraîchir le cache applicatif sans perte de données.
 */
export function PwaDiagnosticsSheet({ isOpen, onClose }: PwaDiagnosticsSheetProps) {
  const queryClient = useQueryClient();
  const { isOnline, pendingCount, conflictCount } = useOfflineSync();

  const [snapshot, setSnapshot] = useState<PwaDiagnosticsSnapshot | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [isRefreshingCache, setIsRefreshingCache] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const loadDiagnostics = useCallback(async () => {
    setIsLoading(true);
    try {
      const next = await collectPwaDiagnostics({
        isOnline,
        pendingCount,
        conflictCount
      });
      setSnapshot(next);
    } finally {
      setIsLoading(false);
    }
  }, [isOnline, pendingCount, conflictCount]);

  useEffect(() => {
    if (!isOpen) return;
    setFeedbackMessage(null);
    setCopiedReport(false);
    void loadDiagnostics();
  }, [isOpen, loadDiagnostics]);

  const handleCheckUpdate = async () => {
    setIsCheckingUpdate(true);
    setFeedbackMessage(null);
    try {
      const result = await checkForServiceWorkerUpdate();
      await loadDiagnostics();
      if (result === 'update_available') {
        setFeedbackMessage('Une nouvelle version est prête à être appliquée.');
      } else if (result === 'up_to_date') {
        setFeedbackMessage('L’application est déjà à jour.');
      } else {
        setFeedbackMessage('Service Worker non disponible dans cet environnement.');
      }
    } finally {
      setIsCheckingUpdate(false);
    }
  };

  const handleApplyUpdate = async () => {
    const applied = await applyWaitingServiceWorker();
    if (applied && typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const handleRefreshCache = async () => {
    setIsRefreshingCache(true);
    setFeedbackMessage(null);
    try {
      const deletedCount = await refreshAppCacheSafely(() => queryClient.invalidateQueries());
      await loadDiagnostics();
      setFeedbackMessage(
        deletedCount > 0
          ? `Cache applicatif rafraîchi (${deletedCount} cache${deletedCount > 1 ? 's' : ''} vidé${deletedCount > 1 ? 's' : ''}). Vos données sont intactes.`
          : 'Cache applicatif rafraîchi. Vos données et votre file hors-ligne sont intactes.'
      );
    } finally {
      setIsRefreshingCache(false);
    }
  };

  const handleCopyReport = async () => {
    if (!snapshot || typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      return;
    }
    const report = buildAnonymizedDiagnosticReport(snapshot);
    try {
      await navigator.clipboard.writeText(report);
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 2000);
    } catch {
      setFeedbackMessage('Impossible de copier le rapport dans le presse-papiers.');
    }
  };

  const swBadge = getSwBadge(snapshot?.serviceWorker.status ?? 'unsupported');

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Diagnostics & Stockage">
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          État du mode hors-ligne, du Service Worker et du stockage local de votre navigateur.
        </p>

        {/* 1. Stockage local */}
        <section className="space-y-2.5 rounded-2xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-eparnio-violet" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Stockage local
              </h3>
            </div>
            {snapshot?.storage.persisted !== null && snapshot?.storage.persisted !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <ShieldCheck className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                {snapshot.storage.persisted ? 'Stockage persistant' : 'Stockage standard'}
              </span>
            )}
          </div>

          {isLoading && !snapshot ? (
            <p className="text-xs text-slate-400">Analyse du stockage…</p>
          ) : snapshot?.storage.supported ? (
            <div className="space-y-2">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Espace utilisé</span>
                <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {formatBytes(snapshot.storage.usageBytes)} /{' '}
                  {formatBytes(snapshot.storage.quotaBytes)}
                  {snapshot.storage.percentUsed !== null
                    ? ` (${snapshot.storage.percentUsed} %)`
                    : ''}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-eparnio-violet transition-all"
                  style={{ width: `${Math.min(100, Math.max(2, snapshot.storage.percentUsed ?? 0))}%` }}
                />
              </div>
              {(snapshot.storage.indexedDbBytes !== null ||
                snapshot.storage.cacheBytes !== null) && (
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                  <div className="rounded-xl bg-slate-50 px-2.5 py-1.5 dark:bg-slate-800/70">
                    <span className="block text-slate-500 dark:text-slate-400">IndexedDB</span>
                    <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {formatBytes(snapshot.storage.indexedDbBytes)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-2.5 py-1.5 dark:bg-slate-800/70">
                    <span className="block text-slate-500 dark:text-slate-400">Cache PWA</span>
                    <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {formatBytes(snapshot.storage.cacheBytes)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              L’estimation du stockage n’est pas exposée par ce navigateur.
            </p>
          )}
        </section>

        {/* 2. Service Worker & Mode PWA */}
        <section className="space-y-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Service Worker & PWA
              </h3>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${swBadge.className}`}>
              {swBadge.label}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Mode d’affichage</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {snapshot?.displayMode === 'standalone' ? 'Application installée (PWA)' : 'Navigateur web'}
            </span>
          </div>

          {snapshot?.serviceWorker.status === 'waiting' && (
            <div className="pt-1">
              <Button type="button" variant="primary" fullWidth onClick={() => void handleApplyUpdate()}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Appliquer la mise à jour maintenant
              </Button>
            </div>
          )}
        </section>

        {/* 3. Synchronisation hors-ligne */}
        <section className="space-y-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Cloud className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <CloudOff className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              )}
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Synchronisation hors-ligne
              </h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                isOnline
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
              }`}
            >
              {isOnline ? 'En ligne' : 'Hors-ligne'}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Dernière synchro</span>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {formatSyncDate(snapshot?.lastSyncedAt ?? null)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">File d’attente locale</span>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {pendingCount} en attente{conflictCount > 0 ? ` · ${conflictCount} conflit(s)` : ''}
            </span>
          </div>
        </section>

        {feedbackMessage && (
          <p
            role="status"
            className="rounded-2xl bg-violet-50 px-3.5 py-2.5 text-xs font-semibold text-violet-800 dark:bg-violet-950/50 dark:text-violet-200"
          >
            {feedbackMessage}
          </p>
        )}

        {/* 4. Actions de maintenance sûres */}
        <div className="space-y-2 pt-1">
          <Button
            type="button"
            variant="secondary"
            fullWidth
            disabled={isCheckingUpdate}
            onClick={() => void handleCheckUpdate()}
          >
            <RefreshCw
              className={`h-4 w-4 ${isCheckingUpdate ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {isCheckingUpdate ? 'Vérification…' : 'Vérifier les mises à jour'}
          </Button>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            disabled={isRefreshingCache}
            onClick={() => void handleRefreshCache()}
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            {isRefreshingCache
              ? 'Rafraîchissement du cache…'
              : 'Rafraîchir le cache applicatif (sans perte)'}
          </Button>

          <Button
            type="button"
            variant="ghost"
            fullWidth
            disabled={!snapshot}
            onClick={() => void handleCopyReport()}
          >
            {copiedReport ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Rapport technique copié
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copier le rapport technique (anonymisé)
              </>
            )}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
