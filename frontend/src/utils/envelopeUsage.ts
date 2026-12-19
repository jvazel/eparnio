import type { EnvelopeItem } from '../types/budget.types';

export const ENVELOPE_USAGE_STORAGE_KEY = 'eparnio:envelopeUsage:v1';

interface EnvelopeUsageEntry {
  count: number;
  lastUsedAt: number;
}

type EnvelopeUsageStore = Record<string, Record<string, EnvelopeUsageEntry>>;

function normalizeEnvelopeKey(name: string): string {
  return name.trim().toLowerCase();
}

function readUsageStore(): EnvelopeUsageStore {
  try {
    const raw = window.localStorage.getItem(ENVELOPE_USAGE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as EnvelopeUsageStore;
    }
  } catch {
    // Ignorer les erreurs de stockage privé ou JSON invalide.
  }
  return {};
}

function writeUsageStore(store: EnvelopeUsageStore): void {
  try {
    window.localStorage.setItem(ENVELOPE_USAGE_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignorer les erreurs de quota / navigation privée.
  }
}

/**
 * Enregistre l'utilisation d'une enveloppe (clé par nom normalisé et budgetId
 * pour rester persistant d'un mois à l'autre lors de la reconduction).
 */
export function recordEnvelopeUsage(
  envelope: Pick<EnvelopeItem, 'budgetId' | 'name'>,
  now: number = Date.now()
): void {
  const nameKey = normalizeEnvelopeKey(envelope.name);
  if (!nameKey) return;

  const budgetKey = envelope.budgetId || 'default';
  const store = readUsageStore();
  const budgetMap = store[budgetKey] ?? {};
  const previous = budgetMap[nameKey];

  budgetMap[nameKey] = {
    count: (previous?.count ?? 0) + 1,
    lastUsedAt: now
  };
  store[budgetKey] = budgetMap;
  writeUsageStore(store);
}

/**
 * Remonte automatiquement les `topCount` (par défaut 4) enveloppes les plus utilisées
 * en tête de liste, tout en préservant l'ordre d'origine pour les autres.
 */
export function sortEnvelopesByUsage(envelopes: EnvelopeItem[], topCount = 4): EnvelopeItem[] {
  if (envelopes.length <= 1 || topCount <= 0) return envelopes;

  const budgetKey = envelopes[0]?.budgetId || 'default';
  const budgetMap = readUsageStore()[budgetKey];
  if (!budgetMap) return envelopes;

  const usedEntries = envelopes
    .map((env, index) => ({
      env,
      index,
      usage: budgetMap[normalizeEnvelopeKey(env.name)]
    }))
    .filter((entry): entry is { env: EnvelopeItem; index: number; usage: EnvelopeUsageEntry } =>
      Boolean(entry.usage && entry.usage.count > 0)
    );

  if (usedEntries.length === 0) return envelopes;

  usedEntries.sort((a, b) => {
    if (b.usage.count !== a.usage.count) {
      return b.usage.count - a.usage.count;
    }
    if (b.usage.lastUsedAt !== a.usage.lastUsedAt) {
      return b.usage.lastUsedAt - a.usage.lastUsedAt;
    }
    return a.index - b.index;
  });

  const topEnvelopes = usedEntries.slice(0, topCount).map((entry) => entry.env);
  const topIds = new Set(topEnvelopes.map((env) => env.id));
  const remaining = envelopes.filter((env) => !topIds.has(env.id));

  return [...topEnvelopes, ...remaining];
}
