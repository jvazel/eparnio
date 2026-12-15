import { fetchBudgetTrends } from '../services/analytics.service';
import { fetchBudgetNetWorth } from '../services/netWorth.service';
import { listTransactions } from '../services/transaction.service';
import { fetchAnnualWrapped } from '../services/wrapped.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../types/budget.types';

interface UseAppExportHandlersOptions {
  activeBudget: BudgetSpace | null;
  activePeriod?: BudgetPeriod | null;
  periodLabel: string;
  resolvedAnalytics: PeriodAnalytics | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
}

/**
 * Regroupe les handlers d'export (CSV, PDF mensuel, PDF annuel, sauvegarde JSON)
 * avec chargement dynamique de `exportReport` pour alléger le bundle initial.
 */
export function useAppExportHandlers({
  activeBudget,
  activePeriod,
  periodLabel,
  resolvedAnalytics,
  envelopes,
  goals
}: UseAppExportHandlersOptions) {
  const onExportCsv = activeBudget
    ? async () => {
        const { downloadBudgetCsv } = await import('../utils/exportReport');
        return downloadBudgetCsv(activeBudget.id, {
          budgetName: activeBudget.name,
          periodId: activePeriod?.id,
          periodLabel
        });
      }
    : undefined;

  const onExportPdf =
    activeBudget && resolvedAnalytics
      ? async () => {
        const [{ downloadPeriodPdfReport }, netWorthData, txs] = await Promise.all([
          import('../utils/exportReport'),
          fetchBudgetNetWorth(activeBudget.id).catch(() => undefined),
          activePeriod
            ? listTransactions(activePeriod.id)
                .then((res) => res.transactions)
                .catch(() => [])
            : Promise.resolve([])
        ]);
        return downloadPeriodPdfReport({
          budgetName: activeBudget.name,
          periodLabel,
          analytics: resolvedAnalytics,
          envelopes,
          goals,
          transactions: txs,
          netWorth: netWorthData,
          serenity:
            resolvedAnalytics.serenityScore && resolvedAnalytics.serenityScore.score !== null
              ? {
                  score: resolvedAnalytics.serenityScore.score,
                  status:
                    resolvedAnalytics.serenityScore.level ??
                    resolvedAnalytics.serenityScore.status
                }
              : undefined
        });
      }
    : undefined;

  const onExportAnnualPdf = activeBudget
    ? async () => {
        const year = activePeriod?.year ?? new Date().getFullYear();
        const [{ downloadAnnualPdfReport }, trendsRes, netWorthData, wrappedData] =
          await Promise.all([
            import('../utils/exportReport'),
            fetchBudgetTrends(activeBudget.id, 24).catch(() => ({ months: 24, items: [] })),
            fetchBudgetNetWorth(activeBudget.id).catch(() => undefined),
            fetchAnnualWrapped(activeBudget.id, year).catch(() => undefined)
          ]);

        const yearItems = trendsRes.items.filter((m) => m.year === year);
        const resolvedMonths = yearItems.length > 0 ? yearItems : trendsRes.items.slice(-12);

        const frequencyMultiplier = (freq?: EnvelopeItem['recurrenceFrequency']): number => {
          if (freq === 'yearly') return 1;
          if (freq === 'semiannual') return 2;
          if (freq === 'quarterly') return 4;
          return 12;
        };

        const subscriptions = envelopes
          .filter((env) => env.pillar === 'fixed_charge' && env.isSubscription)
          .map((env) => ({
            name: env.name,
            annualCost: Math.round(env.allocatedAmount * frequencyMultiplier(env.recurrenceFrequency) * 100) / 100
          }))
          .sort((a, b) => b.annualCost - a.annualCost);

        return downloadAnnualPdfReport({
          budgetName: activeBudget.name,
          year,
          months: resolvedMonths.map((m) => ({
            label: m.label,
            plannedIncome: m.plannedIncome,
            plannedFixedCharges: m.plannedFixedCharges,
            spentVariables: m.spentVariables,
            plannedSavings: m.plannedSavings
          })),
          netWorth: netWorthData,
          goals,
          topEnvelopes: wrappedData?.highlights.topEnvelopes,
          topTags: wrappedData?.topTags,
          memberBreakdown:
            activeBudget.type === 'shared' ? wrappedData?.memberBreakdown : undefined,
          subscriptions: subscriptions.length > 0 ? subscriptions : undefined
        });
      }
    : undefined;

  const onExportJson = activeBudget
    ? async () => {
        const { downloadBudgetJsonBackup } = await import('../utils/exportReport');
        return downloadBudgetJsonBackup(activeBudget.id, activeBudget.name);
      }
    : undefined;

  return {
    onExportCsv,
    onExportPdf,
    onExportAnnualPdf,
    onExportJson
  };
}
