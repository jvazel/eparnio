import type {
  PeriodPredictionsResult,
  PredictionConfidence
} from '../../types/prediction.types';

export type WhatIfScenarioId = 'income-drop-15' | 'seasonal-peak' | 'savings-boost';

export interface WhatIfPresetScenario {
  id: WhatIfScenarioId;
  titleKey: 'incomeDrop' | 'seasonalPeak' | 'savingsBoost';
  incomeDelta: number;
  expenseDelta: number;
  savingsDelta: number;
  confidence: PredictionConfidence;
  reason: string;
}

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Construit des scénarios « Et si… ? » pré-remplis en 1 tap à partir de l'API
 * de prédictions (Étape 184). Retourne un tableau vide en Cold Start (< 2 mois).
 */
export function buildAnnualTrendScenarios(
  predictions: PeriodPredictionsResult | null | undefined,
  plannedIncome: number
): WhatIfPresetScenario[] {
  if (!predictions || !predictions.hasEnoughHistory) {
    return [];
  }

  const scenarios: WhatIfPresetScenario[] = [];
  const baseIncome = plannedIncome > 0 ? plannedIncome : predictions.incomeRange.median;

  // 1) Baisse de revenus (-15 %)
  if (baseIncome > 0) {
    const drop = roundToTwo(baseIncome * 0.15);
    scenarios.push({
      id: 'income-drop-15',
      titleKey: 'incomeDrop',
      incomeDelta: -drop,
      expenseDelta: 0,
      savingsDelta: 0,
      confidence: predictions.confidence,
      reason: `−15 % sur ${Math.round(baseIncome)} € (${predictions.completedMonthsCount} mois analysés)`
    });
  }

  // 2) Mois saisonnier (uniquement si ajustement saisonnier positif détecté)
  const seasonalItems = predictions.nextMonthCalibration.filter(
    (item) => item.seasonalAdjusted && item.delta > 0
  );
  if (seasonalItems.length > 0) {
    const seasonalTotal = roundToTwo(
      seasonalItems.reduce((sum, item) => sum + item.delta, 0)
    );
    scenarios.push({
      id: 'seasonal-peak',
      titleKey: 'seasonalPeak',
      incomeDelta: 0,
      expenseDelta: seasonalTotal,
      savingsDelta: 0,
      confidence: predictions.confidence,
      reason: `Saisonnalité sur ${seasonalItems.length} enveloppe(s) (ex. ${seasonalItems[0].name})`
    });
  }

  // 3) Objectif d'épargne renforcé
  const projectedRal = predictions.landing.projectedRemainingToLive;
  if (projectedRal >= 100) {
    const suggestedBoost = Math.min(500, Math.max(50, Math.round((projectedRal * 0.15) / 10) * 10));
    scenarios.push({
      id: 'savings-boost',
      titleKey: 'savingsBoost',
      incomeDelta: 0,
      expenseDelta: 0,
      savingsDelta: suggestedBoost,
      confidence: predictions.confidence,
      reason: `Basé sur un reste à vivre projeté de ${Math.round(projectedRal)} €`
    });
  }

  return scenarios;
}
