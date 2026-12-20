import type { EnvelopeItem } from '../types/budget.types';
import { applyPayeeRules, type PayeeRule } from './applyPayeeRules';

export type CategorizationSource = 'rule' | 'history' | 'dictionary';

export interface SmartCategorizationResult {
  envelopeId: string;
  confidence: number;
  source: CategorizationSource;
  matchedKeyword?: string;
}

export interface HistoricalTransactionSample {
  label: string;
  envelopeId: string;
  type?: 'expense' | 'income';
}

export interface SuggestEnvelopeOptions {
  rawLabel: string;
  amount?: number;
  transactionType?: 'expense' | 'income';
  envelopes: EnvelopeItem[];
  history?: HistoricalTransactionSample[];
  rules?: PayeeRule[];
  minConfidence?: number;
}

const DEFAULT_MIN_CONFIDENCE = 0.65;

const NOISE_TOKENS = new Set([
  'cb',
  'carte',
  'fact',
  'facture',
  'paiement',
  'prlv',
  'prelevement',
  'virement',
  'vir',
  'sepa',
  'ach',
  'achat',
  'sarl',
  'sas',
  'eurl',
  'france',
  'fr',
  'paris',
  'lyon',
  'marseille',
  'toulouse',
  'bordeaux',
  'nantes',
  'lille'
]);

/**
 * Dictionnaire compact FR/EN : associe des familles d'enveloppes (alias de noms)
 * à des mots-clés de commerçants courants.
 */
const CATEGORY_DICTIONARY: ReadonlyArray<{
  envelopeAliases: readonly string[];
  keywords: readonly string[];
}> = [
  {
    envelopeAliases: ['courses', 'alimentation', 'supermarche', 'groceries', 'food', 'epicerie'],
    keywords: [
      'carrefour',
      'leclerc',
      'lidl',
      'aldi',
      'monoprix',
      'franprix',
      'intermarche',
      'auchan',
      'super u',
      'hyper u',
      'casino',
      'picard',
      'biocoop',
      'naturalia',
      'grand frais',
      'cora',
      'match',
      'boulangerie',
      'boucherie',
      'fromagerie',
      'primeur',
      'marche',
      'bakery',
      'supermarket',
      'grocery',
      'trader joes',
      'whole foods'
    ]
  },
  {
    envelopeAliases: ['restaurant', 'restaurants', 'restau', 'resto', 'sorties', 'dining', 'eating out'],
    keywords: [
      'mcdonalds',
      'mcdo',
      'burger king',
      'kfc',
      'subway',
      'dominos',
      'uber eats',
      'ubereats',
      'deliveroo',
      'just eat',
      'starbucks',
      'paul',
      'brasserie',
      'bistrot',
      'pizzeria',
      'sushi',
      'kebab',
      'tacos',
      'creperie',
      'cafe',
      'coffee',
      'restaurant',
      'resto',
      'bar',
      'pub'
    ]
  },
  {
    envelopeAliases: ['transport', 'transports', 'deplacement', 'voiture', 'auto', 'mobility', 'car', 'fuel'],
    keywords: [
      'sncf',
      'ratp',
      'navigo',
      'uber',
      'bolt',
      'freenow',
      'blablacar',
      'totalenergies',
      'total',
      'shell',
      'esso',
      'bp',
      'peage',
      'vinci autoroutes',
      'sanef',
      'aprr',
      'parking',
      'indigo',
      'lime',
      'dott',
      'tier',
      'velib',
      'essence',
      'carburant',
      'diesel',
      'station',
      'garage',
      'norauto',
      'feu vert',
      'midas',
      'gas',
      'metro',
      'train',
      'airline',
      'air france',
      'easyjet',
      'ryanair'
    ]
  },
  {
    envelopeAliases: ['sante', 'medical', 'pharmacie', 'health', 'healthcare', 'pharmacy'],
    keywords: [
      'pharmacie',
      'pharmacy',
      'doctolib',
      'medecin',
      'dentiste',
      'ophtalmo',
      'osteo',
      'kine',
      'laboratoire',
      'biogroup',
      'synlab',
      'hopital',
      'clinique',
      'mutuelle',
      'optique',
      'afflelou',
      'krys',
      'opticien',
      'ameli'
    ]
  },
  {
    envelopeAliases: ['loisirs', 'divertissement', 'culture', 'sport', 'entertainment', 'fun', 'leisure'],
    keywords: [
      'cinema',
      'ugc',
      'pathe',
      'gaumont',
      'mk2',
      'fnac',
      'cultura',
      'decathlon',
      'basic fit',
      'fitness park',
      'salle de sport',
      'gym',
      'steam',
      'playstation',
      'nintendo',
      'xbox',
      'ticketmaster',
      'concert',
      'musee',
      'bowling',
      'piscine',
      'sport'
    ]
  },
  {
    envelopeAliases: ['shopping', 'vetements', 'habillement', 'mode', 'clothes', 'maison', 'home'],
    keywords: [
      'amazon',
      'zara',
      'h&m',
      'uniqlo',
      'mango',
      'kiabi',
      'celio',
      'galeries lafayette',
      'ikea',
      'leroy merlin',
      'castorama',
      'bricorama',
      'action',
      'gifi',
      'sephora',
      'nocibe',
      'yves rocher',
      'vinted',
      'zalando',
      'asos',
      'shein',
      'cdiscount',
      'boulanger',
      'darty',
      'apple'
    ]
  },
  {
    envelopeAliases: ['abonnements', 'abonnement', 'subscriptions', 'telecom', 'internet', 'logement'],
    keywords: [
      'netflix',
      'spotify',
      'disney',
      'prime video',
      'canal',
      'deezer',
      'apple music',
      'youtube',
      'orange',
      'sfr',
      'bouygues',
      'free mobile',
      'free',
      'sosh',
      'edf',
      'engie',
      'total energie',
      'veolia',
      'loyer',
      'assurance',
      'maif',
      'macif',
      'axa',
      'allianz',
      'luko'
    ]
  },
  {
    envelopeAliases: ['epargne', 'savings', 'placement', 'investissement'],
    keywords: ['livret a', 'ldds', 'pel', 'pea', 'assurance vie', 'epargne', 'savings']
  }
];

/**
 * Normalise un libellé de ticket ou bancaire pour faciliter le matching lexical.
 */
export function normalizeMerchantLabel(rawLabel: string): string {
  return rawLabel
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b\d{1,2}[/.-]\d{1,2}([/.-]\d{2,4})?\b/g, ' ')
    .replace(/['’*]/g, ' ')
    .replace(/[^a-z0-9\s&]/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(normalized: string): string[] {
  if (!normalized) return [];
  return normalized
    .split(' ')
    .filter((token) => token.length >= 2 && !NOISE_TOKENS.has(token));
}

function tokenSimilarity(a: string, b: string): number {
  if (a === b) return 1;
  const minLen = Math.min(a.length, b.length);
  const maxLen = Math.max(a.length, b.length);
  if (minLen >= 4 && (a.startsWith(b) || b.startsWith(a))) {
    const ratio = minLen / maxLen;
    if (ratio >= 0.4) {
      return Math.max(0.7, ratio);
    }
  }
  return 0;
}

function findMatchingEnvelopeByAliases(
  envelopes: EnvelopeItem[],
  aliases: readonly string[]
): EnvelopeItem | null {
  for (const envelope of envelopes) {
    const envNorm = normalizeMerchantLabel(envelope.name);
    if (!envNorm) continue;
    for (const alias of aliases) {
      if (envNorm === alias || envNorm.includes(alias) || alias.includes(envNorm)) {
        return envelope;
      }
    }
  }
  return null;
}

/**
 * Suggère une enveloppe en 100 % local avec la cascade déterministe :
 * 1) Payee Rules explicites
 * 2) Historique personnel (matching exact ou fuzzy sur les tokens)
 * 3) Dictionnaire FR/EN embarqué
 */
export function suggestEnvelope({
  rawLabel,
  amount,
  transactionType = 'expense',
  envelopes,
  history = [],
  rules = [],
  minConfidence = DEFAULT_MIN_CONFIDENCE
}: SuggestEnvelopeOptions): SmartCategorizationResult | null {
  if (!rawLabel.trim() || envelopes.length === 0) {
    return null;
  }

  // 1) Payee Rules explicites (priorité absolue)
  if (rules.length > 0) {
    const ruleResult = applyPayeeRules(rawLabel, transactionType, rules, envelopes, amount);
    if (ruleResult?.resolvedEnvelopeId) {
      return {
        envelopeId: ruleResult.resolvedEnvelopeId,
        confidence: 1,
        source: 'rule'
      };
    }
  }

  const normalized = normalizeMerchantLabel(rawLabel);
  const queryTokens = tokenize(normalized);
  if (!normalized || queryTokens.length === 0) {
    return null;
  }

  const validEnvelopeIds = new Set(envelopes.map((e) => e.id));

  // 2) Historique personnel (vote pondéré par fréquence et similarité)
  const historyVotes = new Map<
    string,
    { weightedSum: number; bestScore: number; count: number; matchedKeyword?: string }
  >();

  for (const item of history) {
    if (item.type && item.type !== transactionType) continue;
    if (!validEnvelopeIds.has(item.envelopeId)) continue;

    const histNorm = normalizeMerchantLabel(item.label);
    if (!histNorm) continue;

    let score = 0;
    let matchedToken: string | undefined;

    if (histNorm === normalized) {
      score = 0.96;
      matchedToken = item.label;
    } else {
      const histTokens = tokenize(histNorm);
      if (histTokens.length === 0) continue;

      let totalBest = 0;
      for (const qToken of queryTokens) {
        let bestForToken = 0;
        for (const hToken of histTokens) {
          const sim = tokenSimilarity(qToken, hToken);
          if (sim > bestForToken) {
            bestForToken = sim;
            if (sim >= 0.7) matchedToken = hToken;
          }
        }
        totalBest += bestForToken;
      }

      score = Math.min(0.92, totalBest / queryTokens.length);
    }

    if (score >= minConfidence) {
      const current = historyVotes.get(item.envelopeId);
      if (current) {
        current.weightedSum += score;
        current.count += 1;
        if (score > current.bestScore) {
          current.bestScore = score;
          current.matchedKeyword = matchedToken;
        }
      } else {
        historyVotes.set(item.envelopeId, {
          weightedSum: score,
          bestScore: score,
          count: 1,
          matchedKeyword: matchedToken
        });
      }
    }
  }

  let bestHistory: { envelopeId: string; score: number; matchedKeyword?: string } | null = null;
  let bestWeightedSum = 0;
  for (const [envelopeId, vote] of historyVotes.entries()) {
    if (vote.weightedSum > bestWeightedSum) {
      bestWeightedSum = vote.weightedSum;
      bestHistory = {
        envelopeId,
        score: vote.bestScore,
        matchedKeyword: vote.matchedKeyword
      };
    }
  }

  if (bestHistory && bestHistory.score >= minConfidence) {
    return {
      envelopeId: bestHistory.envelopeId,
      confidence: Math.round(bestHistory.score * 100) / 100,
      source: 'history',
      matchedKeyword: bestHistory.matchedKeyword
    };
  }

  // 2.5) Correspondance directe avec le nom d'une enveloppe de l'utilisateur (sur limite de mot)
  // (ex. "Carrefour - Carburant" doit privilégier l'enveloppe "Carburant" sur "Courses",
  // sans que "Sport" ne matche "passeport")
  for (const env of envelopes) {
    const envNorm = normalizeMerchantLabel(env.name);
    if (!envNorm || envNorm.length < 4) continue;
    const escaped = envNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\b${escaped}\\b`).test(normalized)) {
      return {
        envelopeId: env.id,
        confidence: 0.88,
        source: 'dictionary',
        matchedKeyword: env.name
      };
    }
  }

  // 3) Dictionnaire FR/EN embarqué
  for (const entry of CATEGORY_DICTIONARY) {
    const matchedEnv = findMatchingEnvelopeByAliases(envelopes, entry.envelopeAliases);
    if (!matchedEnv) continue;

    for (const keyword of entry.keywords) {
      if (keyword.includes(' ')) {
        if (normalized.includes(keyword)) {
          const confidence = 0.85;
          if (confidence >= minConfidence) {
            return {
              envelopeId: matchedEnv.id,
              confidence,
              source: 'dictionary',
              matchedKeyword: keyword
            };
          }
        }
      } else {
        for (const qToken of queryTokens) {
          const sim = tokenSimilarity(qToken, keyword);
          if (sim >= 0.7) {
            const confidence = sim === 1 ? 0.82 : 0.72;
            if (confidence >= minConfidence) {
              return {
                envelopeId: matchedEnv.id,
                confidence,
                source: 'dictionary',
                matchedKeyword: keyword
              };
            }
          }
        }
      }
    }
  }

  return null;
}
