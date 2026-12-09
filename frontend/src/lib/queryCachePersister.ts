import type { QueryClient, QueryKey } from '@tanstack/react-query';

const DB_NAME = 'eparnio-query-cache';
const STORE_NAME = 'cache';
const CACHE_RECORD_KEY = 'react-query-v1';
const CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 jours
const PERSIST_DEBOUNCE_MS = 500;

interface PersistedQueryEntry {
  queryKey: QueryKey;
  data: unknown;
  updatedAt: number;
}

interface PersistedCachePayload {
  savedAt: number;
  entries: PersistedQueryEntry[];
}

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openCacheDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB open failed'));
  });
}

async function readCachePayload(): Promise<PersistedCachePayload | null> {
  if (!isIndexedDbAvailable()) return null;
  try {
    const db = await openCacheDb();
    return await new Promise<PersistedCachePayload | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(CACHE_RECORD_KEY);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as PersistedCachePayload | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return null;
  }
}

async function writeCachePayload(payload: PersistedCachePayload): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openCacheDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(payload, CACHE_RECORD_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignorer les erreurs de quota ou de navigation privée.
  }
}

/**
 * Supprime le cache React Query persisté dans IndexedDB (à appeler lors de la déconnexion).
 */
export async function clearPersistedQueryCache(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openCacheDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(CACHE_RECORD_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignorer silencieusement.
  }
}

/**
 * Hydrate le `QueryClient` au démarrage depuis IndexedDB pour permettre la lecture hors-ligne.
 */
export async function hydrateQueryCache(queryClient: QueryClient): Promise<void> {
  const payload = await readCachePayload();
  if (!payload || !Array.isArray(payload.entries)) return;

  const now = Date.now();
  if (now - payload.savedAt > CACHE_MAX_AGE_MS) {
    await clearPersistedQueryCache();
    return;
  }

  for (const entry of payload.entries) {
    if (!entry || !Array.isArray(entry.queryKey) || entry.data === undefined) continue;
    if (now - entry.updatedAt > CACHE_MAX_AGE_MS) continue;
    // Ne pas écraser des données plus fraîches déjà chargées en mémoire
    const existing = queryClient.getQueryState(entry.queryKey);
    if (existing && existing.dataUpdatedAt >= entry.updatedAt) continue;
    queryClient.setQueryData(entry.queryKey, entry.data, { updatedAt: entry.updatedAt });
  }
}

/**
 * Persiste automatiquement les requêtes React Query réussies dans IndexedDB (avec debounce).
 */
export function attachQueryCachePersister(queryClient: QueryClient): () => void {
  if (!isIndexedDbAvailable()) {
    return () => {};
  }

  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const schedulePersist = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      timeoutId = null;
      const entries: PersistedQueryEntry[] = [];
      for (const query of queryClient.getQueryCache().getAll()) {
        if (query.state.status !== 'success' || query.state.data === undefined) continue;
        entries.push({
          queryKey: query.queryKey,
          data: query.state.data,
          updatedAt: query.state.dataUpdatedAt || Date.now()
        });
      }
      void writeCachePayload({
        savedAt: Date.now(),
        entries
      });
    }, PERSIST_DEBOUNCE_MS);
  };

  const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
    if (event.type === 'updated' || event.type === 'added' || event.type === 'removed') {
      schedulePersist();
    }
  });

  return () => {
    if (timeoutId !== null) clearTimeout(timeoutId);
    unsubscribe();
  };
}
