import { useQuery } from '@tanstack/react-query';
import { CalendarClock, Clock, Sparkles } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { fetchBehavioralInsights } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

const DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export interface BehavioralInsightsCardProps {
  budgetId: string | null | undefined;
  periodId: string | null | undefined;
  showEmptyState?: boolean;
}

/**
 * Carte Just-in-Time « Habitudes & Timing » :
 * n'affiche rien en Cold Start sauf si `showEmptyState` est activé dans un onglet dédié.
 */
export function BehavioralInsightsCard({
  budgetId,
  periodId,
  showEmptyState = false
}: BehavioralInsightsCardProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';

  const { data } = useQuery({
    queryKey: ['behavioral-insights', budgetId, periodId],
    queryFn: () => fetchBehavioralInsights(budgetId!, periodId!),
    enabled: Boolean(budgetId && periodId),
    staleTime: 300_000,
    retry: false
  });

  if (!data) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        {isEn
          ? 'Not enough history yet to surface spending habits.'
          : 'Pas encore assez d’historique pour dégager des habitudes.'}
      </div>
    ) : null;
  }

  const { spendingRhythm, seasonality, reimbursementDelays } = data;
  const hasPeakDays = spendingRhythm.peakDays.length > 0;
  const hasFrontLoaded = spendingRhythm.frontLoadedEnvelopes.length > 0;
  const hasSeasonality = seasonality.hasEnoughHistory && seasonality.suggestedMonthlySinkingFund > 0;
  const hasDelays = reimbursementDelays.length > 0;

  if (!hasPeakDays && !hasFrontLoaded && !hasSeasonality && !hasDelays) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        {isEn
          ? 'No notable spending pattern yet — keep tracking your expenses.'
          : 'Pas encore de motif marquant détecté — continuez votre suivi.'}
      </div>
    ) : null;
  }

  return (
    <div className="space-y-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/60 p-3.5 dark:border-violet-800/60 dark:bg-violet-950/25">
      <p className="flex items-center gap-1.5 text-xs font-bold text-violet-800 dark:text-violet-300">
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span>{isEn ? 'Spending habits' : 'Habitudes & rythme'}</span>
      </p>

      {hasPeakDays && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90">
          <div className="flex min-w-0 items-center gap-2">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-eparnio-violet" />
            <p className="truncate text-slate-800 dark:text-slate-100">
              {isEn
                ? `${DAY_NAMES_EN[spendingRhythm.peakDays[0].dayOfWeek] ?? spendingRhythm.peakDays[0].dayName}: ${spendingRhythm.peakDays[0].ratioToAverage}× avg spend`
                : `${spendingRhythm.peakDays[0].dayName} : ${spendingRhythm.peakDays[0].ratioToAverage}× la moyenne`}
            </p>
          </div>
          <span className="privacy-amount shrink-0 font-semibold tabular-nums text-slate-600 dark:text-slate-300">
            {formatCurrency(spendingRhythm.peakDays[0].averageAmount)}
          </span>
        </div>
      )}

      {hasFrontLoaded && (
        <div className="rounded-xl bg-white/90 px-3 py-2 text-xs text-slate-800 dark:bg-slate-900/90 dark:text-slate-100">
          {isEn
            ? `${spendingRhythm.frontLoadedEnvelopes[0].envelopeName}: ${spendingRhythm.frontLoadedEnvelopes[0].earlySharePercent}% spent in first 10 days`
            : `${spendingRhythm.frontLoadedEnvelopes[0].envelopeName} : ${spendingRhythm.frontLoadedEnvelopes[0].earlySharePercent} % consommé dès J1–J10`}
        </div>
      )}

      {hasSeasonality && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90">
          <span className="text-slate-700 dark:text-slate-200">
            {isEn ? 'Suggested seasonal sinking fund' : 'Lissage saisonnier conseillé'}
          </span>
          <span className="privacy-amount shrink-0 font-bold tabular-nums text-eparnio-violet dark:text-violet-300">
            {formatCurrency(seasonality.suggestedMonthlySinkingFund)}/mois
          </span>
        </div>
      )}

      {hasDelays && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90">
          <span className="flex min-w-0 items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="truncate">{reimbursementDelays[0].sourceLabel}</span>
          </span>
          <span className="shrink-0 font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
            ~{reimbursementDelays[0].medianDays} j
          </span>
        </div>
      )}
    </div>
  );
}
