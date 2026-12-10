export const LAST_SYNC_STORAGE_KEY = 'eparnio_last_sync_at';

export type ServiceWorkerStatus = 'active' | 'waiting' | 'installing' | 'none' | 'unsupported';

export interface StorageDiagnostics {
  supported: boolean;
  usageBytes: number | null;
  quotaBytes: number | null;
  percentUsed: number | null;
  indexedDbBytes: number | null;
  cacheBytes: number | null;
  persisted: boolean | null;
}

export interface ServiceWorkerDiagnostics {
  supported: boolean;
  status: ServiceWorkerStatus;
  scope: string | null;
}

export interface PwaDiagnosticsSnapshot {
  collectedAt: string;
  isOnline: boolean;
  displayMode: 'standalone' | 'browser';
  lastSyncedAt: string | null;
  pendingCount: number;
  conflictCount: number;
  storage: StorageDiagnostics;
  serviceWorker: ServiceWorkerDiagnostics;
}

interface StorageEstimateWithDetails extends StorageEstimate {
  usageDetails?: {
    indexedDB?: number;
    caches?: number;
  };
}

export function recordLastSyncTimestamp(isoDate: string = new Date().toISOString()): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LAST_SYNC_STORAGE_KEY, isoDate);
    }
  } catch {
    // Stockage indisponible (navigation privée stricte)
  }
}

export function getLastSyncTimestamp(): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(LAST_SYNC_STORAGE_KEY);
    }
  } catch {
    // Stockage indisponible
  }
  return null;
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes < 0) {
    return '—';
  }
  if (bytes < 1024) return `${Math.round(bytes)} o`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1).replace('.', ',')} Ko`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1).replace('.', ',')} Mo`;
  const gb = mb / 1024;
  return `${gb.toFixed(2).replace('.', ',')} Go`;
}

export function detectDisplayMode(): 'standalone' | 'browser' {
  if (typeof window === 'undefined') return 'browser';
  const nav = navigator as Navigator & { standalone?: boolean };
  if (nav.standalone === true) return 'standalone';
  if (typeof window.matchMedia === 'function') {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return 'standalone';
    }
  }
  return 'browser';
}

export async function collectPwaDiagnostics(options: {
  isOnline: boolean;
  pendingCount: number;
  conflictCount: number;
}): Promise<PwaDiagnosticsSnapshot> {
  const storage: StorageDiagnostics = {
    supported: false,
    usageBytes: null,
    quotaBytes: null,
    percentUsed: null,
    indexedDbBytes: null,
    cacheBytes: null,
    persisted: null
  };

  if (typeof navigator !== 'undefined' && navigator.storage) {
    if (typeof navigator.storage.estimate === 'function') {
      try {
        const estimate = (await navigator.storage.estimate()) as StorageEstimateWithDetails;
        storage.supported = true;
        storage.usageBytes = typeof estimate.usage === 'number' ? estimate.usage : null;
        storage.quotaBytes = typeof estimate.quota === 'number' ? estimate.quota : null;
        if (
          storage.usageBytes !== null &&
          storage.quotaBytes !== null &&
          storage.quotaBytes > 0
        ) {
          storage.percentUsed = Math.min(
            100,
            Math.round((storage.usageBytes / storage.quotaBytes) * 1000) / 10
          );
        }
        if (estimate.usageDetails) {
          if (typeof estimate.usageDetails.indexedDB === 'number') {
            storage.indexedDbBytes = estimate.usageDetails.indexedDB;
          }
          if (typeof estimate.usageDetails.caches === 'number') {
            storage.cacheBytes = estimate.usageDetails.caches;
          }
        }
      } catch {
        storage.supported = false;
      }
    }

    if (typeof navigator.storage.persisted === 'function') {
      try {
        storage.persisted = await navigator.storage.persisted();
      } catch {
        storage.persisted = null;
      }
    }
  }

  const serviceWorker: ServiceWorkerDiagnostics = {
    supported: false,
    status: 'unsupported',
    scope: null
  };

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && navigator.serviceWorker) {
    serviceWorker.supported = true;
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration) {
        serviceWorker.status = 'none';
      } else {
        serviceWorker.scope = registration.scope ?? null;
        if (registration.waiting) {
          serviceWorker.status = 'waiting';
        } else if (registration.installing) {
          serviceWorker.status = 'installing';
        } else if (registration.active) {
          serviceWorker.status = 'active';
        } else {
          serviceWorker.status = 'none';
        }
      }
    } catch {
      serviceWorker.status = 'none';
    }
  }

  return {
    collectedAt: new Date().toISOString(),
    isOnline: options.isOnline,
    displayMode: detectDisplayMode(),
    lastSyncedAt: getLastSyncTimestamp(),
    pendingCount: options.pendingCount,
    conflictCount: options.conflictCount,
    storage,
    serviceWorker
  };
}

export async function checkForServiceWorkerUpdate(): Promise<
  'update_available' | 'up_to_date' | 'unsupported'
> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return 'unsupported';
  }
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration) return 'unsupported';
    await registration.update();
    if (registration.waiting || registration.installing) {
      return 'update_available';
    }
    return 'up_to_date';
  } catch {
    return 'unsupported';
  }
}

export async function applyWaitingServiceWorker(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return false;
  }
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

/**
 * Vide uniquement les caches d'assets statiques (Cache Storage) et invalide le cache mémoire React Query,
 * sans toucher à localStorage, à la session ni à la file hors-ligne.
 */
export async function refreshAppCacheSafely(clearQueryCache?: () => Promise<void> | void): Promise<number> {
  let deletedCaches = 0;
  if (typeof window !== 'undefined' && 'caches' in window && window.caches) {
    try {
      const keys = await window.caches.keys();
      await Promise.all(
        keys.map(async (key) => {
          const deleted = await window.caches.delete(key);
          if (deleted) deletedCaches += 1;
        })
      );
    } catch {
      // Cache Storage indisponible
    }
  }
  if (clearQueryCache) {
    await clearQueryCache();
  }
  return deletedCaches;
}

export function buildAnonymizedDiagnosticReport(snapshot: PwaDiagnosticsSnapshot): string {
  return JSON.stringify(
    {
      app: 'Eparnio',
      collectedAt: snapshot.collectedAt,
      displayMode: snapshot.displayMode,
      isOnline: snapshot.isOnline,
      lastSyncedAt: snapshot.lastSyncedAt,
      offlineQueue: {
        pendingCount: snapshot.pendingCount,
        conflictCount: snapshot.conflictCount
      },
      storage: snapshot.storage,
      serviceWorker: {
        supported: snapshot.serviceWorker.supported,
        status: snapshot.serviceWorker.status
      }
    },
    null,
    2
  );
}
