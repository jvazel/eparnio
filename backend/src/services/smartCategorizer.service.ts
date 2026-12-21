import { Types } from 'mongoose';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { PayeeRuleModel, type IPayeeRule } from '../models/PayeeRule.model';
import { TransactionModel } from '../models/Transaction.model';
import { assertBudgetAccess } from './budgetAccess.service';

export const MIN_NAIVE_BAYES_CONFIDENCE = 0.65;
export const MIN_CONFIDENCE_MARGIN = 0.15;
export const MIN_RULE_SUGGESTION_OCCURRENCES = 2;

export interface CategorySuggestionInput {
  label: string;
  amount?: number;
  date?: string | Date;
}

export interface CategorySuggestionResult {
  envelopeId: string;
  envelopeName: string;
  confidence: number;
  source: 'payee_rule' | 'naive_bayes';
  reason: string;
}

export interface PayeeRuleSuggestion {
  pattern: string;
  targetEnvelopeName: string;
  targetEnvelopeId?: string;
  occurrences: number;
  reason: string;
}

export interface TrainingSample {
  label: string;
  amount: number;
  date: Date;
  envelopeId: string;
  envelopeName: string;
}

const STOP_WORDS = new Set([
  'le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'et', 'en', 'au', 'aux',
  'par', 'pour', 'sur', 'cb', 'carte', 'paiement', 'achat', 'sarl', 'sas', 'sa',
  'the', 'and', 'for', 'with', 'from', 'payment'
]);

export function normalizeLabel(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getAmountBucket(amount: number): string {
  const abs = Math.abs(amount);
  if (abs < 10) return 'amt:xs';
  if (abs < 30) return 'amt:sm';
  if (abs < 80) return 'amt:md';
  if (abs < 200) return 'amt:lg';
  return 'amt:xl';
}

export function getDayBucket(date: Date): string {
  const day = date.getUTCDay();
  return day === 0 || day === 6 ? 'day:weekend' : 'day:weekday';
}

export function extractTokens(sample: { label: string; amount?: number; date?: Date }): string[] {
  const normalized = normalizeLabel(sample.label);
  const words = normalized
    .split(' ')
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  const tokens = [...words];
  if (typeof sample.amount === 'number' && Number.isFinite(sample.amount) && sample.amount > 0) {
    tokens.push(getAmountBucket(sample.amount));
  }
  if (sample.date && !Number.isNaN(sample.date.getTime())) {
    tokens.push(getDayBucket(sample.date));
  }
  return tokens;
}

/**
 * Classifieur Naïve Bayes multinomial pur avec lissage de Laplace (+1).
 */
export function predictEnvelopeWithNaiveBayes(
  input: CategorySuggestionInput,
  samples: TrainingSample[],
  options?: {
    minConfidence?: number;
    minMargin?: number;
  }
): CategorySuggestionResult | null {
  if (samples.length < 2) return null;

  const minConfidence = options?.minConfidence ?? MIN_NAIVE_BAYES_CONFIDENCE;
  const minMargin = options?.minMargin ?? MIN_CONFIDENCE_MARGIN;

  const parsedDate =
    input.date instanceof Date
      ? input.date
      : typeof input.date === 'string'
        ? new Date(input.date)
        : undefined;

  const queryTokens = extractTokens({
    label: input.label,
    amount: input.amount,
    date: parsedDate
  });

  // On exige au moins un mot du libellé pour éviter de prédire uniquement sur montant/jour
  const hasWordToken = queryTokens.some((t) => !t.startsWith('amt:') && !t.startsWith('day:'));
  if (!hasWordToken) return null;

  const vocab = new Set<string>();
  const classCounts = new Map<string, number>();
  const classNameMap = new Map<string, string>();
  const tokenCountsByClass = new Map<string, Map<string, number>>();
  const totalTokensByClass = new Map<string, number>();

  for (const sample of samples) {
    const cls = sample.envelopeId;
    classCounts.set(cls, (classCounts.get(cls) ?? 0) + 1);
    classNameMap.set(cls, sample.envelopeName);

    let map = tokenCountsByClass.get(cls);
    if (!map) {
      map = new Map<string, number>();
      tokenCountsByClass.set(cls, map);
    }

    const tokens = extractTokens({
      label: sample.label,
      amount: sample.amount,
      date: sample.date
    });

    for (const token of tokens) {
      vocab.add(token);
      map.set(token, (map.get(token) ?? 0) + 1);
      totalTokensByClass.set(cls, (totalTokensByClass.get(cls) ?? 0) + 1);
    }
  }

  const vocabSize = Math.max(1, vocab.size);
  const totalSamples = samples.length;
  const classes = Array.from(classCounts.keys());
  if (classes.length === 0) return null;

  const logScores: Array<{ envelopeId: string; logScore: number }> = [];

  for (const cls of classes) {
    const prior = (classCounts.get(cls) ?? 0) / totalSamples;
    let logScore = Math.log(prior);
    const tokenMap = tokenCountsByClass.get(cls) ?? new Map<string, number>();
    const totalTokens = totalTokensByClass.get(cls) ?? 0;

    for (const token of queryTokens) {
      const count = tokenMap.get(token) ?? 0;
      const prob = (count + 1) / (totalTokens + vocabSize);
      logScore += Math.log(prob);
    }

    logScores.push({ envelopeId: cls, logScore });
  }

  // Softmax numériquement stable
  const maxLog = Math.max(...logScores.map((s) => s.logScore));
  const expScores = logScores.map((s) => ({
    envelopeId: s.envelopeId,
    exp: Math.exp(s.logScore - maxLog)
  }));
  const sumExp = expScores.reduce((acc, s) => acc + s.exp, 0);

  const ranked = expScores
    .map((s) => ({
      envelopeId: s.envelopeId,
      confidence: Math.round((s.exp / sumExp) * 100) / 100
    }))
    .sort((a, b) => b.confidence - a.confidence);

  const best = ranked[0];
  const second = ranked[1];
  if (!best) return null;

  const margin = second ? best.confidence - second.confidence : best.confidence;
  if (best.confidence < minConfidence || (classes.length > 1 && margin < minMargin)) {
    return null;
  }

  const envelopeName = classNameMap.get(best.envelopeId) ?? '';
  return {
    envelopeId: best.envelopeId,
    envelopeName,
    confidence: best.confidence,
    source: 'naive_bayes',
    reason: `Basé sur votre historique (${Math.round(best.confidence * 100)} % de confiance)`
  };
}

function matchesPayeeRule(rule: IPayeeRule, label: string, amount?: number): boolean {
  if (!rule.isActive) return false;
  if (rule.transactionType === 'income') return false;

  const normalizedRule = normalizeLabel(rule.pattern ?? '');
  const normalizedInput = normalizeLabel(label);

  if (normalizedRule.length > 0) {
    if (rule.matchType === 'exact' && normalizedInput !== normalizedRule) return false;
    if (rule.matchType === 'starts_with' && !normalizedInput.startsWith(normalizedRule)) {
      return false;
    }
    if (rule.matchType === 'contains' && !normalizedInput.includes(normalizedRule)) return false;
  }

  if (rule.amountCondition && rule.amountCondition !== 'any' && typeof amount === 'number') {
    if (rule.amountCondition === 'exact' && rule.amountMin !== undefined) {
      if (Math.abs(amount - rule.amountMin) > 0.01) return false;
    } else if (rule.amountCondition === 'min' && rule.amountMin !== undefined) {
      if (amount < rule.amountMin) return false;
    } else if (rule.amountCondition === 'max' && rule.amountMax !== undefined) {
      if (amount > rule.amountMax) return false;
    } else if (
      rule.amountCondition === 'between' &&
      rule.amountMin !== undefined &&
      rule.amountMax !== undefined
    ) {
      if (amount < rule.amountMin || amount > rule.amountMax) return false;
    }
  }

  return true;
}

/**
 * Détecte de façon pure les libellés récurrents (≥ minOccurrences) assignés
 * de manière cohérente à la même enveloppe sans règle PayeeRule existante.
 */
export function detectRecurringRuleSuggestions(
  samples: TrainingSample[],
  existingRules: Array<Pick<IPayeeRule, 'pattern' | 'isActive'>>,
  minOccurrences = MIN_RULE_SUGGESTION_OCCURRENCES
): PayeeRuleSuggestion[] {
  const activePatterns = new Set(
    existingRules
      .filter((r) => r.isActive && r.pattern)
      .map((r) => normalizeLabel(r.pattern))
  );

  const grouped = new Map<
    string,
    {
      displayLabel: string;
      envelopeCounts: Map<string, { id: string; name: string; count: number }>;
      total: number;
    }
  >();

  for (const sample of samples) {
    const normalized = normalizeLabel(sample.label);
    if (normalized.length < 3) continue;

    // Ignorer si déjà couvert par une règle active
    let alreadyCovered = false;
    for (const pat of activePatterns) {
      if (pat && (normalized === pat || normalized.includes(pat))) {
        alreadyCovered = true;
        break;
      }
    }
    if (alreadyCovered) continue;

    let entry = grouped.get(normalized);
    if (!entry) {
      entry = {
        displayLabel: sample.label.trim().slice(0, 40),
        envelopeCounts: new Map(),
        total: 0
      };
      grouped.set(normalized, entry);
    }

    entry.total += 1;
    const prev = entry.envelopeCounts.get(sample.envelopeName.toLowerCase());
    if (prev) {
      prev.count += 1;
    } else {
      entry.envelopeCounts.set(sample.envelopeName.toLowerCase(), {
        id: sample.envelopeId,
        name: sample.envelopeName,
        count: 1
      });
    }
  }

  const suggestions: PayeeRuleSuggestion[] = [];

  for (const entry of grouped.values()) {
    if (entry.total < minOccurrences) continue;

    const top = Array.from(entry.envelopeCounts.values()).sort((a, b) => b.count - a.count)[0];
    if (!top) continue;

    // Cohérence >= 80 % des occurrences sur la même enveloppe
    if (top.count / entry.total < 0.8) continue;

    suggestions.push({
      pattern: entry.displayLabel,
      targetEnvelopeName: top.name,
      targetEnvelopeId: top.id,
      occurrences: top.count,
      reason: `Assigné ${top.count} fois à « ${top.name} »`
    });
  }

  return suggestions.sort((a, b) => b.occurrences - a.occurrences).slice(0, 10);
}

async function loadBudgetTrainingContext(budgetId: string): Promise<{
  samples: TrainingSample[];
  currentEnvelopes: Array<{ id: string; name: string }>;
  rules: IPayeeRule[];
}> {
  const objectId = new Types.ObjectId(budgetId);

  const [rules, recentPeriods] = await Promise.all([
    PayeeRuleModel.find({ budgetId: objectId }).sort({ order: 1, createdAt: 1 }).lean(),
    BudgetPeriodModel.find({ budgetId: objectId })
      .sort({ endDate: -1 })
      .limit(6)
      .select('_id')
      .lean()
  ]);

  if (recentPeriods.length === 0) {
    return { samples: [], currentEnvelopes: [], rules };
  }

  const periodIds = recentPeriods.map((p) => p._id);
  const currentPeriodId = recentPeriods[0]._id;

  const envelopes = await EnvelopeModel.find({
    budgetPeriodId: { $in: periodIds },
    pillar: 'variable_envelope'
  })
    .select('_id name budgetPeriodId')
    .lean();

  const envelopeById = new Map<string, { id: string; name: string }>();
  const currentEnvelopes: Array<{ id: string; name: string }> = [];

  for (const env of envelopes) {
    const id = env._id.toString();
    envelopeById.set(id, { id, name: env.name });
    if (env.budgetPeriodId.toString() === currentPeriodId.toString()) {
      currentEnvelopes.push({ id, name: env.name });
    }
  }

  const transactions = await TransactionModel.find({
    budgetPeriodId: { $in: periodIds },
    type: 'expense'
  })
    .sort({ date: -1 })
    .limit(500)
    .select('label amount date envelopeId')
    .lean();

  const samples: TrainingSample[] = [];
  for (const tx of transactions) {
    const env = envelopeById.get(tx.envelopeId.toString());
    if (!env || !tx.label) continue;
    samples.push({
      label: tx.label,
      amount: tx.amount,
      date: new Date(tx.date),
      envelopeId: env.id,
      envelopeName: env.name
    });
  }

  return { samples, currentEnvelopes, rules };
}

export async function suggestCategoryForBudget(params: {
  budgetId: string;
  userId?: string;
  input: CategorySuggestionInput;
}): Promise<CategorySuggestionResult | null> {
  const { budgetId, userId, input } = params;
  await assertBudgetAccess(budgetId, userId);

  const { samples, currentEnvelopes, rules } = await loadBudgetTrainingContext(budgetId);

  // 1. Priorité absolue : PayeeRule explicite
  for (const rule of rules) {
    if (!rule.targetEnvelopeName) continue;
    if (matchesPayeeRule(rule, input.label, input.amount)) {
      const targetNameLower = rule.targetEnvelopeName.trim().toLowerCase();
      const matchedEnv = currentEnvelopes.find(
        (e) => e.name.trim().toLowerCase() === targetNameLower
      );
      if (matchedEnv) {
        return {
          envelopeId: matchedEnv.id,
          envelopeName: matchedEnv.name,
          confidence: 1,
          source: 'payee_rule',
          reason: `Règle d'auto-catégorisation « ${rule.pattern} »`
        };
      }
    }
  }

  // 2. Classifieur Naïve Bayes sur l'historique multi-mois en base
  const prediction = predictEnvelopeWithNaiveBayes(input, samples);
  if (!prediction) return null;

  // Mapper vers l'enveloppe équivalente de la période courante si disponible
  const currentMatch = currentEnvelopes.find(
    (e) => e.name.trim().toLowerCase() === prediction.envelopeName.trim().toLowerCase()
  );

  return currentMatch
    ? {
        ...prediction,
        envelopeId: currentMatch.id,
        envelopeName: currentMatch.name
      }
    : prediction;
}

export async function getPayeeRuleSuggestionsForBudget(params: {
  budgetId: string;
  userId?: string;
}): Promise<PayeeRuleSuggestion[]> {
  const { budgetId, userId } = params;
  await assertBudgetAccess(budgetId, userId);

  const { samples, rules } = await loadBudgetTrainingContext(budgetId);
  return detectRecurringRuleSuggestions(samples, rules);
}
