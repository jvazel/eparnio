import { AlertTriangle, ChevronRight, RefreshCw, WifiOff } from 'lucide-react';
import { useState } from 'react';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import { useTranslation } from '../../i18n';
import { OfflineQueueSheet } from './OfflineQueueSheet';

/**
 * Bandeau discret affiché hors-ligne ou lorsque des actions locales attendent une synchronisation
 * ou présentent un conflit. Cliquable pour ouvrir le tiroir détaillé `OfflineQueueSheet`.
 */
export function OfflineBanner() {
  const { t } = useTranslation('common');
  const {
    isOnline,
    actions,
    pendingCount,
    conflictCount,
    totalCount,
    isSyncing,
    syncQueue,
    retryAction,
    discardAction
  } = useOfflineSync();
  const [isQueueOpen, setIsQueueOpen] = useState(false);

  if (isOnline && totalCount === 0) {
    return null;
  }

  const hasConflicts = conflictCount > 0;
  const label = hasConflicts
    ? t('pwa.conflictsCount', { count: conflictCount })
    : !isOnline
      ? pendingCount > 0
        ? t('pwa.offlinePending', { count: pendingCount })
        : t('pwa.offline')
      : t('pwa.pendingSync', { count: pendingCount });

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className={`mx-4 mb-3 flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 text-xs font-medium shadow-sm ${
          hasConflicts
            ? 'border-rose-200 bg-rose-50/90 text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-100'
            : 'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-100'
        }`}
      >
        {totalCount > 0 ? (
          <button
            type="button"
            onClick={() => setIsQueueOpen(true)}
            aria-label={t('pwa.openQueueAria')}
            className="flex min-w-0 flex-1 items-center gap-2 text-left"
          >
            {hasConflicts ? (
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                aria-hidden="true"
              />
            ) : (
              <WifiOff
                className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
            )}
            <span className="truncate">{label}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          </button>
        ) : (
          <div className="flex min-w-0 items-center gap-2">
            <WifiOff
              className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <span className="truncate">{label}</span>
          </div>
        )}

        {isOnline && pendingCount > 0 ? (
          <button
            type="button"
            disabled={isSyncing}
            onClick={() => {
              void syncQueue();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
          >
            <RefreshCw className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{isSyncing ? t('pwa.syncing') : t('pwa.syncNow')}</span>
          </button>
        ) : null}
      </div>

      <OfflineQueueSheet
        isOpen={isQueueOpen}
        onClose={() => setIsQueueOpen(false)}
        actions={actions}
        isOnline={isOnline}
        isSyncing={isSyncing}
        onSyncAll={syncQueue}
        onRetryAction={retryAction}
        onDiscardAction={discardAction}
      />
    </>
  );
}
