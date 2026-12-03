import { Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { getLanguage } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { summarizeSubscriptions } from '../../utils/subscriptionUtils';

export interface SubscriptionsSummaryCardProps {
  fixedCharges: EnvelopeItem[];
  plannedIncome?: number;
  isPrivacyMode?: boolean;
}

/**
 * Carte dédiée « Mes Abonnements » : coût mensuel cumulé, coût annuel projeté,
 * part des revenus et simulateur de résiliation sans suppression.
 */
export function SubscriptionsSummaryCard({
  fixedCharges,
  plannedIncome = 0,
  isPrivacyMode = false
}: SubscriptionsSummaryCardProps) {
  const isEn = getLanguage() === 'en';
  const summary = useMemo(
    () => summarizeSubscriptions(fixedCharges, plannedIncome),
    [fixedCharges, plannedIncome]
  );
  const [simulatedCancelIds, setSimulatedCancelIds] = useState<string[]>([]);

  if (summary.count === 0) {
    return (
      <Card className="border-dashed border-slate-200 bg-slate-50/70 text-center dark:border-slate-700 dark:bg-slate-900/60">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {isEn ? 'No subscriptions tagged yet' : 'Aucun abonnement identifié pour le moment'}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {isEn
            ? 'Edit a recurring fixed expense (Netflix, Spotify, gym, telecom…) and toggle "Subscription" to track its annual cost.'
            : 'Modifiez une dépense fixe récurrente (Netflix, Spotify, salle de sport, télécom…) et cochez « Abonnement » pour suivre son coût annuel.'}
        </p>
      </Card>
    );
  }

  const toggleSimulate = (id: string) => {
    setSimulatedCancelIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const simulatedMonthlySavings = summary.items
    .filter((item) => simulatedCancelIds.includes(item.envelope.id))
    .reduce((sum, item) => sum + item.monthlyCost, 0);
  const simulatedAnnualSavings = summary.items
    .filter((item) => simulatedCancelIds.includes(item.envelope.id))
    .reduce((sum, item) => sum + item.annualCost, 0);

  const mask = (value: string) => (isPrivacyMode ? '•••• €' : value);

  return (
    <Card className="space-y-4 border border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/50 dark:border-violet-900/50 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
            {isEn ? 'Subscriptions overview' : 'Vue Abonnements'}
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {mask(formatCurrency(summary.totalAnnual))}
            <span className="ml-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isEn ? '/ year' : '/ an'}
            </span>
          </p>
        </div>
        <div className="rounded-xl bg-white/90 px-3 py-1.5 text-right shadow-sm dark:bg-slate-800/90">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? 'Monthly eq.' : 'Éq. mensuel'}
          </p>
          <p className="text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
            {mask(formatCurrency(summary.totalMonthly))}
          </p>
          {plannedIncome > 0 && (
            <p className="text-[10px] font-medium text-violet-600 dark:text-violet-400">
              {summary.incomeSharePercentage} % {isEn ? 'of income' : 'des revenus'}
            </p>
          )}
        </div>
      </div>

      {/* Simulateur de résiliation rapide */}
      <div className="space-y-2 border-t border-violet-100/80 pt-3 dark:border-violet-900/40">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Sparkles className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
            {isEn ? 'Cancellation savings simulator' : 'Simulateur de résiliation'}
          </p>
          {simulatedCancelIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSimulatedCancelIds([])}
              className="text-[11px] font-semibold text-violet-600 hover:underline dark:text-violet-400"
            >
              {isEn ? 'Reset' : 'Réinitialiser'}
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {summary.items.map(({ envelope, annualCost }) => {
            const isSelected = simulatedCancelIds.includes(envelope.id);
            return (
              <button
                key={envelope.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleSimulate(envelope.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 line-through dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span aria-hidden="true">{envelope.icon}</span>
                <span>{envelope.name}</span>
                <span className="tabular-nums opacity-75">
                  ({mask(formatCurrency(annualCost))}/{isEn ? 'yr' : 'an'})
                </span>
              </button>
            );
          })}
        </div>

        {simulatedAnnualSavings > 0 && (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
          >
            {isEn
              ? `Potential savings: +${mask(formatCurrency(simulatedMonthlySavings))} / mo · +${mask(formatCurrency(simulatedAnnualSavings))} / year`
              : `Économie potentielle : +${mask(formatCurrency(simulatedMonthlySavings))} / mois · +${mask(formatCurrency(simulatedAnnualSavings))} / an`}
          </div>
        )}
      </div>
    </Card>
  );
}
