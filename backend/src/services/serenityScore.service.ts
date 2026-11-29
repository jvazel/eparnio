import { AssetAccountModel } from '../models/AssetAccount.model';
import {
  DEFAULT_ALLOCATION_TARGET,
  type IAllocationTarget,
  type IBudget
} from '../models/Budget.model';
import { BudgetPeriodModel, type IBudgetPeriod } from '../models/BudgetPeriod.model';
import { EnvelopeModel, type IEnvelope } from '../models/Envelope.model';
import { SavingsGoalModel } from '../models/SavingsGoal.model';
import type { AgeOfMoneyResult } from './ageOfMoney.service';
import { roundCurrency } from './zeroBasedBudget.service';

export type SerenityLevelKey = 'serein' | 'solide' | 'en_construction' | 'nouveau_depart';

export interface SerenityPillar {
  key: 'zero_based' | 'envelopes' | 'allocation' | 'savings' | 'runway';
  label: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface SerenityTip {
  pillarKey: SerenityPillar['key'];
  message: string;
  potentialGain: number;
  actionTab?: 'envelopes' | 'savings' | 'expenses' | 'budget';
}

export interface SerenityHistoryPoint {
  periodId: string;
  month: number;
  year: number;
  label: string;
  score: number;
}

export interface SerenityAllocationComparison {
  target: IAllocationTarget;
  actual: {
    fixedPct: number;
    variablePct: number;
    savingsPct: number;
  };
}

export interface SerenityScoreResult {
  status: 'ready' | 'insufficient_data';
  score: number | null;
  level: SerenityLevelKey | null;
  levelLabel: string;
  levelDescription: string;
  deltaFromPreviousMonth: number | null;
  pillars: SerenityPillar[];
  tips: SerenityTip[];
  allocationComparison: SerenityAllocationComparison;
  history: SerenityHistoryPoint[];
}

export interface ComputeSerenityScoreInput {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  spentVariables: number;
  plannedSavings: number;
  remainingToAllocate: number;
  variableEnvelopes: Array<{
    name: string;
    allocatedAmount: number;
    spentOrPaidAmount: number;
  }>;
  allocationTarget?: IAllocationTarget;
  emergencyFundAmount: number;
  ageOfMoney?: Pick<AgeOfMoneyResult, 'ageDays' | 'status' | 'sampleSize' | 'minSamples'>;
}

const MONTH_SHORT_FR = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.'
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundPct(value: number): number {
  return Math.round((value + Number.EPSILON) * 10) / 10;
}

function resolveLevel(score: number): {
  key: SerenityLevelKey;
  label: string;
  description: string;
} {
  if (score >= 80) {
    return {
      key: 'serein',
      label: 'Serein',
      description: 'Votre budget est équilibré et votre matelas vous protège.'
    };
  }
  if (score >= 60) {
    return {
      key: 'solide',
      label: 'Solide',
      description: 'De très bonnes bases, encore 1 ou 2 ajustements pour être totalement serein.'
    };
  }
  if (score >= 40) {
    return {
      key: 'en_construction',
      label: 'En construction',
      description: 'Vous reprenez le contrôle, chaque mois compte.'
    };
  }
  return {
    key: 'nouveau_depart',
    label: 'Nouveau départ',
    description: 'Commençons par une première étape simple pour stabiliser votre mois.'
  };
}

/**
 * Fonction pure calculant l'Indice de Sérénité Budgétaire (0–100) sur 5 piliers transparents,
 * sans jamais pénaliser un nouvel utilisateur (re-pondération si Âge de l'argent indisponible).
 */
export function computeSerenityScore(input: ComputeSerenityScoreInput): Omit<
  SerenityScoreResult,
  'deltaFromPreviousMonth' | 'history'
> {
  const target: IAllocationTarget = input.allocationTarget
    ? {
        preset: input.allocationTarget.preset ?? 'classic',
        fixedPct: input.allocationTarget.fixedPct ?? 50,
        variablePct: input.allocationTarget.variablePct ?? 30,
        savingsPct: input.allocationTarget.savingsPct ?? 20
      }
    : { ...DEFAULT_ALLOCATION_TARGET };

  if (input.plannedIncome <= 0) {
    return {
      status: 'insufficient_data',
      score: null,
      level: null,
      levelLabel: 'En attente de revenus',
      levelDescription: 'Ajoutez vos revenus du mois pour calculer votre indice de sérénité.',
      pillars: [],
      tips: [
        {
          pillarKey: 'zero_based',
          message: 'Ajoutez vos revenus du mois pour démarrer votre suivi de sérénité.',
          potentialGain: 20
        }
      ],
      allocationComparison: {
        target,
        actual: { fixedPct: 0, variablePct: 0, savingsPct: 0 }
      }
    };
  }

  const income = input.plannedIncome;
  const actualFixedPct = roundPct((input.plannedFixedCharges / income) * 100);
  const actualVariablePct = roundPct(
    (Math.max(input.plannedEnvelopes, input.spentVariables) / income) * 100
  );
  const actualSavingsPct = roundPct((input.plannedSavings / income) * 100);

  const tipsCandidates: SerenityTip[] = [];

  // 1. Équilibre Base Zéro (20 pts)
  const absRemaining = Math.abs(input.remainingToAllocate);
  const remainingRatio = absRemaining / income;
  let zeroBasedScore = 0;
  let zeroBasedDetail = 'Budget non encore réparti';
  if (absRemaining < 0.01) {
    zeroBasedScore = 20;
    zeroBasedDetail = 'Équilibré à 0,00 €';
  } else if (remainingRatio < 0.05) {
    zeroBasedScore = 12;
    zeroBasedDetail = `${roundCurrency(absRemaining)} € d'écart (< 5 %)`;
  } else if (
    input.plannedFixedCharges + input.plannedEnvelopes + input.plannedSavings >
    0
  ) {
    zeroBasedScore = 5;
    zeroBasedDetail = `${roundCurrency(absRemaining)} € restant à répartir`;
  }
  if (zeroBasedScore < 20) {
    const actionLabel =
      input.remainingToAllocate > 0
        ? `Répartissez les ${roundCurrency(input.remainingToAllocate)} € restants pour atteindre 0 €`
        : `Ajustez votre budget de ${roundCurrency(absRemaining)} € pour revenir à 0 €`;
    tipsCandidates.push({
      pillarKey: 'zero_based',
      message: `${actionLabel} (+${20 - zeroBasedScore} pts)`,
      potentialGain: 20 - zeroBasedScore,
      actionTab: 'envelopes'
    });
  }

  // 2. Maîtrise des enveloppes (20 pts)
  const activeEnvelopes = input.variableEnvelopes.filter(
    (env) => env.allocatedAmount > 0 || env.spentOrPaidAmount > 0
  );
  const overspentEnvelopes = activeEnvelopes.filter(
    (env) => env.spentOrPaidAmount > env.allocatedAmount + 0.009
  );
  let envelopesScore = 20;
  let envelopesDetail = 'Aucune enveloppe dépassée';
  if (activeEnvelopes.length > 0) {
    const healthyCount = activeEnvelopes.length - overspentEnvelopes.length;
    envelopesScore = Math.round((healthyCount / activeEnvelopes.length) * 20);
    envelopesDetail =
      overspentEnvelopes.length === 0
        ? `${healthyCount}/${activeEnvelopes.length} enveloppes maîtrisées`
        : `${overspentEnvelopes.length} enveloppe${overspentEnvelopes.length > 1 ? 's' : ''} dépassée${overspentEnvelopes.length > 1 ? 's' : ''}`;
  }
  if (envelopesScore < 20 && overspentEnvelopes.length > 0) {
    const worst = [...overspentEnvelopes].sort(
      (a, b) =>
        b.spentOrPaidAmount - b.allocatedAmount - (a.spentOrPaidAmount - a.allocatedAmount)
    )[0];
    const overrun = roundCurrency(worst.spentOrPaidAmount - worst.allocatedAmount);
    tipsCandidates.push({
      pillarKey: 'envelopes',
      message: `L'enveloppe ${worst.name} dépasse de ${overrun} € : rééquilibrez depuis une autre enveloppe (+${20 - envelopesScore} pts)`,
      potentialGain: 20 - envelopesScore,
      actionTab: 'envelopes'
    });
  }

  // 3. Répartition vs Ma Cible (20 pts) — tolérance douce de ±5 pts sur chaque catégorie
  const fixedDiff = Math.max(0, Math.abs(actualFixedPct - target.fixedPct) - 5);
  const variableDiff = Math.max(0, Math.abs(actualVariablePct - target.variablePct) - 5);
  const savingsDiff = Math.max(0, target.savingsPct - actualSavingsPct - 5);
  const totalDeviation = fixedDiff + variableDiff + savingsDiff;
  const allocationScore = Math.round(clamp(20 - totalDeviation * 0.5, 0, 20));
  const allocationDetail =
    totalDeviation === 0
      ? `Aligné avec votre cible ${target.fixedPct}/${target.variablePct}/${target.savingsPct}`
      : `Écart modéré vs cible ${target.fixedPct}/${target.variablePct}/${target.savingsPct}`;
  if (allocationScore < 18) {
    tipsCandidates.push({
      pillarKey: 'allocation',
      message: `Ajustez votre répartition ou votre cible (${target.fixedPct}/${target.variablePct}/${target.savingsPct}) selon votre situation (+${20 - allocationScore} pts)`,
      potentialGain: 20 - allocationScore,
      actionTab: 'budget'
    });
  }

  // 4. Effort d'épargne (20 pts)
  const targetSavingsPct = Math.max(5, target.savingsPct);
  let savingsScore = 0;
  let savingsDetail = 'Aucune épargne prévue ce mois-ci';
  if (actualSavingsPct >= targetSavingsPct) {
    savingsScore = 20;
    savingsDetail = `${actualSavingsPct} % épargnés (cible ${target.savingsPct} % atteinte)`;
  } else if (actualSavingsPct > 0) {
    savingsScore = Math.max(4, Math.round((actualSavingsPct / targetSavingsPct) * 20));
    savingsDetail = `${actualSavingsPct} % épargnés (cible ${target.savingsPct} %)`;
  }
  if (savingsScore < 20) {
    const missingSavings = Math.max(
      1,
      roundCurrency((targetSavingsPct / 100) * income - input.plannedSavings)
    );
    tipsCandidates.push({
      pillarKey: 'savings',
      message: `Ajoutez ${missingSavings} € d'épargne ce mois-ci pour atteindre votre cible de ${targetSavingsPct} % (+${20 - savingsScore} pts)`,
      potentialGain: 20 - savingsScore,
      actionTab: 'savings'
    });
  }

  // 5. Matelas de sécurité & Âge de l'argent (20 pts, ou 10 pts re-pondérés si FIFO non prêt)
  const monthlyEssential =
    input.plannedFixedCharges > 0 ? input.plannedFixedCharges : income * 0.5;
  const runwayMonths =
    monthlyEssential > 0 ? Math.max(0, input.emergencyFundAmount / monthlyEssential) : 0;
  const runwaySubScore = Math.round(clamp((runwayMonths / 3) * 10, 0, 10));

  const hasAgeOfMoney =
    input.ageOfMoney !== undefined &&
    input.ageOfMoney.ageDays !== null &&
    input.ageOfMoney.sampleSize >= input.ageOfMoney.minSamples;

  let runwayScore: number;
  let runwayMaxScore: number;
  let runwayDetail: string;

  if (hasAgeOfMoney && input.ageOfMoney && input.ageOfMoney.ageDays !== null) {
    const ageSubScore = Math.round(clamp((input.ageOfMoney.ageDays / 30) * 10, 0, 10));
    runwayScore = runwaySubScore + ageSubScore;
    runwayMaxScore = 20;
    runwayDetail = `${roundPct(runwayMonths)} mois de matelas · ${input.ageOfMoney.ageDays} j d'âge`;
  } else {
    runwayScore = runwaySubScore;
    runwayMaxScore = 10;
    runwayDetail = `${roundPct(runwayMonths)} mois de matelas (objectif 3 mois)`;
  }

  if (runwaySubScore < 10) {
    tipsCandidates.push({
      pillarKey: 'runway',
      message: `Renforcez votre matelas de sécurité vers 3 mois de charges fixes (+${10 - runwaySubScore} pts)`,
      potentialGain: 10 - runwaySubScore,
      actionTab: 'savings'
    });
  }

  const pillars: SerenityPillar[] = [
    {
      key: 'zero_based',
      label: 'Équilibre Base Zéro',
      score: zeroBasedScore,
      maxScore: 20,
      detail: zeroBasedDetail
    },
    {
      key: 'envelopes',
      label: 'Maîtrise des enveloppes',
      score: envelopesScore,
      maxScore: 20,
      detail: envelopesDetail
    },
    {
      key: 'allocation',
      label: 'Répartition vs Ma Cible',
      score: allocationScore,
      maxScore: 20,
      detail: allocationDetail
    },
    {
      key: 'savings',
      label: "Effort d'épargne",
      score: savingsScore,
      maxScore: 20,
      detail: savingsDetail
    },
    {
      key: 'runway',
      label: hasAgeOfMoney ? "Matelas & Âge de l'argent" : 'Matelas de sécurité',
      score: runwayScore,
      maxScore: runwayMaxScore,
      detail: runwayDetail
    }
  ];

  const rawTotal = pillars.reduce((sum, p) => sum + p.score, 0);
  const rawMax = pillars.reduce((sum, p) => sum + p.maxScore, 0);
  const normalizedScore = rawMax > 0 ? Math.round((rawTotal / rawMax) * 100) : 0;
  const levelInfo = resolveLevel(normalizedScore);

  const tips = tipsCandidates
    .sort((a, b) => b.potentialGain - a.potentialGain)
    .slice(0, 2);

  return {
    status: 'ready',
    score: normalizedScore,
    level: levelInfo.key,
    levelLabel: levelInfo.label,
    levelDescription: levelInfo.description,
    pillars,
    tips,
    allocationComparison: {
      target,
      actual: {
        fixedPct: actualFixedPct,
        variablePct: actualVariablePct,
        savingsPct: actualSavingsPct
      }
    }
  };
}

/**
 * Calcule le montant du matelas de sécurité liquide d'un budget en évitant le double comptage
 * entre comptes patrimoniaux `cash` et objectifs d'épargne liés.
 */
async function getBudgetEmergencyFundAmount(budgetId: IBudget['_id']): Promise<number> {
  const [cashAccounts, goals] = await Promise.all([
    AssetAccountModel.find({ budgetId, category: 'cash' }).select('_id currentBalance').lean(),
    SavingsGoalModel.find({ budgetId }).select('currentAmount assetAccountId').lean()
  ]);

  const cashAccountIds = new Set(cashAccounts.map((acc) => acc._id.toString()));
  const liquidAssetsTotal = cashAccounts.reduce(
    (sum, acc) => sum + Math.max(0, acc.currentBalance ?? 0),
    0
  );
  const unlinkedGoalsTotal = goals.reduce((sum, goal) => {
    if (goal.assetAccountId && cashAccountIds.has(goal.assetAccountId.toString())) {
      return sum;
    }
    return sum + Math.max(0, goal.currentAmount ?? 0);
  }, 0);

  return roundCurrency(liquidAssetsTotal + unlinkedGoalsTotal);
}

/**
 * Calcule l'Indice de Sérénité complet d'une période budgétaire avec historique sur 6 mois
 * et delta par rapport au mois précédent.
 */
export async function computeBudgetSerenityScore(
  budget: IBudget,
  period: IBudgetPeriod,
  envelopes: IEnvelope[],
  ageOfMoney?: AgeOfMoneyResult
): Promise<SerenityScoreResult> {
  const emergencyFundAmount = await getBudgetEmergencyFundAmount(budget._id);
  const allocationTarget = budget.allocationTarget ?? DEFAULT_ALLOCATION_TARGET;

  const currentResult = computeSerenityScore({
    plannedIncome: period.summary.plannedIncome,
    plannedFixedCharges: period.summary.plannedFixedCharges,
    plannedEnvelopes: period.summary.plannedEnvelopes,
    spentVariables: period.summary.spentVariables,
    plannedSavings: period.summary.plannedSavings,
    remainingToAllocate: period.summary.remainingToAllocate,
    variableEnvelopes: envelopes
      .filter((env) => env.pillar === 'variable_envelope')
      .map((env) => ({
        name: env.name,
        allocatedAmount: env.allocatedAmount,
        spentOrPaidAmount: env.spentOrPaidAmount
      })),
    allocationTarget,
    emergencyFundAmount,
    ageOfMoney
  });

  // Récupération des 6 dernières périodes jusqu'à la période active incluse
  const recentPeriods = await BudgetPeriodModel.find({
    budgetId: budget._id,
    $or: [
      { year: { $lt: period.year } },
      { year: period.year, month: { $lte: period.month } }
    ]
  })
    .sort({ year: -1, month: -1 })
    .limit(6)
    .lean();

  const orderedPeriods = [...recentPeriods].reverse();
  const otherPeriodIds = orderedPeriods
    .filter((p) => p._id.toString() !== period._id.toString())
    .map((p) => p._id);

  const otherEnvelopes =
    otherPeriodIds.length > 0
      ? await EnvelopeModel.find({
          budgetPeriodId: { $in: otherPeriodIds },
          pillar: 'variable_envelope'
        })
          .select('budgetPeriodId name allocatedAmount spentOrPaidAmount')
          .lean()
      : [];

  const envelopesByPeriodId = new Map<
    string,
    Array<{ name: string; allocatedAmount: number; spentOrPaidAmount: number }>
  >();
  for (const env of otherEnvelopes) {
    const pid = env.budgetPeriodId.toString();
    const list = envelopesByPeriodId.get(pid) ?? [];
    list.push({
      name: env.name,
      allocatedAmount: env.allocatedAmount,
      spentOrPaidAmount: env.spentOrPaidAmount
    });
    envelopesByPeriodId.set(pid, list);
  }

  const history: SerenityHistoryPoint[] = [];
  for (const p of orderedPeriods) {
    const pid = p._id.toString();
    const label = `${MONTH_SHORT_FR[(p.month - 1) % 12] ?? ''} ${String(p.year).slice(-2)}`;
    if (pid === period._id.toString()) {
      if (currentResult.score !== null) {
        history.push({
          periodId: pid,
          month: p.month,
          year: p.year,
          label,
          score: currentResult.score
        });
      }
      continue;
    }

    const pastScore = computeSerenityScore({
      plannedIncome: p.summary.plannedIncome,
      plannedFixedCharges: p.summary.plannedFixedCharges,
      plannedEnvelopes: p.summary.plannedEnvelopes,
      spentVariables: p.summary.spentVariables,
      plannedSavings: p.summary.plannedSavings,
      remainingToAllocate: p.summary.remainingToAllocate,
      variableEnvelopes: envelopesByPeriodId.get(pid) ?? [],
      allocationTarget,
      emergencyFundAmount,
      ageOfMoney
    });
    if (pastScore.score !== null) {
      history.push({
        periodId: pid,
        month: p.month,
        year: p.year,
        label,
        score: pastScore.score
      });
    }
  }

  let deltaFromPreviousMonth: number | null = null;
  if (currentResult.score !== null && history.length >= 2) {
    const last = history[history.length - 1];
    const prev = history[history.length - 2];
    if (last.periodId === period._id.toString()) {
      deltaFromPreviousMonth = last.score - prev.score;
    }
  }

  return {
    ...currentResult,
    deltaFromPreviousMonth,
    history
  };
}
