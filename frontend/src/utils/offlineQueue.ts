export type OfflineActionStatus = 'pending' | 'conflict' | 'failed';

export interface OfflineAction {
  id: string;
  method: 'POST' | 'PATCH' | 'DELETE';
  url: string;
  payload?: unknown;
  createdAt: string;
  userId?: string;
  label?: string;
  status: OfflineActionStatus;
  retryCount: number;
  lastError?: string;
  httpStatus?: number;
}

export type EnqueueOfflineActionInput = Omit<
  OfflineAction,
  'id' | 'createdAt' | 'status' | 'retryCount'
> & {
  status?: OfflineActionStatus;
  retryCount?: number;
};

const OFFLINE_QUEUE_KEY = 'eparnio-offline-queue';
export const OFFLINE_QUEUE_CHANGE_EVENT = 'eparnio-offline-queue-change';

function notifyQueueChange(): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(OFFLINE_QUEUE_CHANGE_EVENT));
  }
}

function normalizeAction(raw: Partial<OfflineAction>): OfflineAction | null {
  if (!raw || typeof raw.id !== 'string' || typeof raw.url !== 'string' || !raw.method) {
    return null;
  }
  return {
    id: raw.id,
    method: raw.method,
    url: raw.url,
    payload: raw.payload,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    userId: typeof raw.userId === 'string' ? raw.userId : undefined,
    label: typeof raw.label === 'string' ? raw.label : undefined,
    status:
      raw.status === 'conflict' || raw.status === 'failed' || raw.status === 'pending'
        ? raw.status
        : 'pending',
    retryCount: typeof raw.retryCount === 'number' && Number.isFinite(raw.retryCount) ? raw.retryCount : 0,
    lastError: typeof raw.lastError === 'string' ? raw.lastError : undefined,
    httpStatus: typeof raw.httpStatus === 'number' ? raw.httpStatus : undefined
  };
}

function readAllOfflineActions(): OfflineAction[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(OFFLINE_QUEUE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .map((item) => normalizeAction(item as Partial<OfflineAction>))
      .filter((item): item is OfflineAction => item !== null);
  } catch {
    return [];
  }
}

function writeAllOfflineActions(actions: OfflineAction[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(actions));
  notifyQueueChange();
}

export function getOfflineQueue(userId?: string): OfflineAction[] {
  const all = readAllOfflineActions();
  if (!userId) {
    return all;
  }
  return all.filter((item) => !item.userId || item.userId === userId);
}

export function enqueueOfflineAction(action: EnqueueOfflineActionInput): OfflineAction {
  const nextItem: OfflineAction = {
    ...action,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: action.status ?? 'pending',
    retryCount: action.retryCount ?? 0
  };
  const current = readAllOfflineActions();
  current.push(nextItem);
  writeAllOfflineActions(current);
  return nextItem;
}

export function updateOfflineAction(
  id: string,
  patch: Partial<Omit<OfflineAction, 'id' | 'createdAt'>>
): OfflineAction | null {
  const current = readAllOfflineActions();
  let updated: OfflineAction | null = null;
  const next = current.map((item) => {
    if (item.id !== id) {
      return item;
    }
    updated = { ...item, ...patch };
    return updated;
  });
  if (!updated) {
    return null;
  }
  writeAllOfflineActions(next);
  return updated;
}

export function removeOfflineAction(id: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  const filtered = readAllOfflineActions().filter((item) => item.id !== id);
  writeAllOfflineActions(filtered);
}

export function clearOfflineQueue(): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.removeItem(OFFLINE_QUEUE_KEY);
  notifyQueueChange();
}
