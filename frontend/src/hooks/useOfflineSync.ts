import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import {
  getOfflineQueue,
  OFFLINE_QUEUE_CHANGE_EVENT,
  removeOfflineAction,
  updateOfflineAction,
  type OfflineAction
} from '../utils/offlineQueue';
import { recordLastSyncTimestamp } from '../utils/pwaDiagnostics';

const TERMINAL_HTTP_STATUSES = new Set([400, 403, 404, 409, 422, 423]);
const CONFLICT_HTTP_STATUSES = new Set([404, 409, 423]);

interface AxiosLikeError {
  message?: string;
  response?: {
    status?: number;
    data?: {
      message?: string;
      error?: string;
    };
  };
}

function extractErrorDetails(error: unknown): { status?: number; message?: string } {
  const err = error as AxiosLikeError | null | undefined;
  const status = err?.response?.status;
  const serverMessage = err?.response?.data?.message ?? err?.response?.data?.error;
  const message =
    typeof serverMessage === 'string' && serverMessage.trim().length > 0
      ? serverMessage.trim()
      : typeof err?.message === 'string' && err.message.trim().length > 0
        ? err.message.trim()
        : undefined;
  return { status, message };
}

/**
 * Hook gérant la détection réseau (online/offline), l'état réactif de la file hors-ligne
 * et la synchronisation résiliente (anti-doublon, gestion des conflits sans blocage).
 */
export function useOfflineSync() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);
  const token = useAuthStore((state) => state.token);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [actions, setActions] = useState<OfflineAction[]>(() => getOfflineQueue(userId));
  const [isSyncing, setIsSyncing] = useState(false);
  const isSyncingRef = useRef(false);

  const refreshQueue = useCallback(() => {
    setActions(getOfflineQueue(userId));
  }, [userId]);

  useEffect(() => {
    refreshQueue();
  }, [refreshQueue]);

  const pendingCount = useMemo(
    () => actions.filter((action) => action.status === 'pending').length,
    [actions]
  );

  const conflictCount = useMemo(
    () => actions.filter((action) => action.status === 'conflict' || action.status === 'failed').length,
    [actions]
  );

  const syncQueue = useCallback(
    async (options?: { onlyId?: string }) => {
      if (isSyncingRef.current) {
        return;
      }
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        refreshQueue();
        return;
      }

      const queue = getOfflineQueue(userId);
      const targets = options?.onlyId
        ? queue.filter((action) => action.id === options.onlyId)
        : queue.filter((action) => action.status === 'pending');

      if (targets.length === 0) {
        refreshQueue();
        return;
      }

      isSyncingRef.current = true;
      setIsSyncing(true);
      let succeededCount = 0;

      try {
        for (const action of targets) {
          try {
            await apiClient.request({
              method: action.method,
              url: action.url,
              data: action.payload,
              ...(action.method === 'POST'
                ? { headers: { 'X-Idempotency-Key': action.id } }
                : {})
            });
            removeOfflineAction(action.id);
            succeededCount += 1;
          } catch (error) {
            const { status, message } = extractErrorDetails(error);
            if (typeof status === 'number' && TERMINAL_HTTP_STATUSES.has(status)) {
              const nextStatus = CONFLICT_HTTP_STATUSES.has(status) ? 'conflict' : 'failed';
              updateOfflineAction(action.id, {
                status: nextStatus,
                httpStatus: status,
                lastError: message,
                retryCount: action.retryCount + 1
              });
              // Ne pas bloquer les actions suivantes valides (pas de head-of-line blocking)
              continue;
            }

            // Erreur réseau, 5xx, 429 ou 401 : on conserve en pending et on interrompt ce cycle
            updateOfflineAction(action.id, {
              retryCount: action.retryCount + 1,
              httpStatus: status,
              lastError: message
            });
            break;
          }
        }

        if (succeededCount > 0) {
          recordLastSyncTimestamp();
          await queryClient.invalidateQueries();
        }
      } finally {
        refreshQueue();
        isSyncingRef.current = false;
        setIsSyncing(false);
      }
    },
    [queryClient, refreshQueue, userId]
  );

  const retryAction = useCallback(
    async (id: string) => {
      updateOfflineAction(id, {
        status: 'pending',
        lastError: undefined,
        httpStatus: undefined
      });
      await syncQueue({ onlyId: id });
    },
    [syncQueue]
  );

  const discardAction = useCallback((id: string) => {
    removeOfflineAction(id);
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      void syncQueue();
    };
    const handleOffline = () => {
      setIsOnline(false);
      refreshQueue();
    };
    const handleQueueChange = () => {
      refreshQueue();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener(OFFLINE_QUEUE_CHANGE_EVENT, handleQueueChange);
    window.addEventListener('storage', handleQueueChange);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener(OFFLINE_QUEUE_CHANGE_EVENT, handleQueueChange);
      window.removeEventListener('storage', handleQueueChange);
    };
  }, [refreshQueue, syncQueue]);

  // Synchronisation automatique dès que la session JWT est restaurée après un démarrage à froid hors-ligne
  useEffect(() => {
    if (isOnline && Boolean(token) && pendingCount > 0) {
      void syncQueue();
    }
  }, [isOnline, token, pendingCount, syncQueue]);

  return {
    isOnline,
    actions,
    pendingCount,
    conflictCount,
    totalCount: actions.length,
    isSyncing,
    syncQueue,
    retryAction,
    discardAction,
    refreshCount: refreshQueue
  };
}
