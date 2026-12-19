import { AlertTriangle, Clock, RefreshCw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import type { OfflineAction } from '../../utils/offlineQueue';
import { BottomSheet } from '../ui/BottomSheet';

export interface OfflineQueueSheetProps {
  isOpen: boolean;
  onClose: () => void;
  actions: OfflineAction[];
  isOnline: boolean;
  isSyncing: boolean;
  onSyncAll: () => Promise<void> | void;
  onRetryAction: (id: string) => Promise<void> | void;
  onDiscardAction: (id: string) => void;
}

function resolveActionErrorReason(
  action: OfflineAction,
  t: (key: string, params?: Record<string, string | number>) => string
): string {
  if (action.lastError) {
    return action.lastError;
  }
  if (action.httpStatus === 423) {
    return t('pwa.queueErrorClosedPeriod');
  }
  if (action.httpStatus === 404) {
    return t('pwa.queueErrorNotFound');
  }
  if (action.httpStatus === 409) {
    return t('pwa.queueErrorConflict');
  }
  return t('pwa.queueErrorGeneric');
}

function formatActionTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

/**
 * Tiroir de gestion de la file d'attente hors-ligne :
 * affiche les actions en attente et les conflits/erreurs avec actions Réessayer / Supprimer.
 */
export function OfflineQueueSheet({
  isOpen,
  onClose,
  actions,
  isOnline,
  isSyncing,
  onSyncAll,
  onRetryAction,
  onDiscardAction
}: OfflineQueueSheetProps) {
  const { t, language } = useTranslation('common');
  const isEn = language?.startsWith('en');
  const [confirmingDiscardId, setConfirmingDiscardId] = useState<string | null>(null);

  const handleDiscardClick = (id: string) => {
    if (confirmingDiscardId === id) {
      setConfirmingDiscardId(null);
      onDiscardAction(id);
    } else {
      setConfirmingDiscardId(id);
    }
  };

  const conflictActions = actions.filter(
    (action) => action.status === 'conflict' || action.status === 'failed'
  );
  const pendingActions = actions.filter((action) => action.status === 'pending');

  const footer =
    isOnline && pendingActions.length > 0 ? (
      <button
        type="button"
        disabled={isSyncing}
        onClick={() => {
          void onSyncAll();
        }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-eparnio-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
        <span>{isSyncing ? t('pwa.syncing') : t('pwa.syncNow')}</span>
      </button>
    ) : undefined;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('pwa.queueTitle')} footer={footer}>
      {actions.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('pwa.queueEmpty')}
        </p>
      ) : (
        <div className="space-y-4">
          {conflictActions.length > 0 ? (
            <section className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('pwa.queueConflictSection', { count: conflictActions.length })}</span>
              </h3>
              <ul className="space-y-2">
                {conflictActions.map((action) => (
                  <li
                    key={action.id}
                    className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {action.label ?? t('pwa.queueDefaultLabel')}
                        </p>
                        <p className="mt-0.5 text-xs text-rose-700 dark:text-rose-300">
                          {resolveActionErrorReason(action, t)}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-900/60 dark:text-rose-200">
                        {action.status === 'conflict'
                          ? t('pwa.queueStatusConflict')
                          : t('pwa.queueStatusFailed')}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={!isOnline || isSyncing}
                        onClick={() => {
                          setConfirmingDiscardId(null);
                          void onRetryAction(action.id);
                        }}
                        className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('pwa.queueRetry')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDiscardClick(action.id)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {confirmingDiscardId === action.id
                            ? isEn
                              ? 'Confirm?'
                              : 'Confirmer ?'
                            : t('pwa.queueDiscard')}
                        </span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {pendingActions.length > 0 ? (
            <section className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('pwa.queuePendingSection', { count: pendingActions.length })}</span>
              </h3>
              <ul className="space-y-2">
                {pendingActions.map((action) => (
                  <li
                    key={action.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {action.label ?? t('pwa.queueDefaultLabel')}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {formatActionTime(action.createdAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDiscardClick(action.id)}
                      aria-label={
                        confirmingDiscardId === action.id
                          ? isEn
                            ? 'Confirm discard'
                            : 'Confirmer la suppression'
                          : t('pwa.queueDiscard')
                      }
                      className={
                        confirmingDiscardId === action.id
                          ? 'inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700'
                          : 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800 dark:hover:text-rose-400'
                      }
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      {confirmingDiscardId === action.id ? (
                        <span>{isEn ? 'Confirm?' : 'Confirmer ?'}</span>
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      )}
    </BottomSheet>
  );
}
