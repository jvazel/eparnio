import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Coffee, TrendingUp } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { fetchSilentDrifts } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

export interface SilentDriftsCardProps {
  budgetId: string | null | undefined;
  periodId: string | null | undefined;
  showEmptyState?: boolean;
}

/**
 * Carte Just-in-Time « Dérives silencieuses » :
 * n'affiche strictement rien lorsqu'aucune alerte n'est détectée
 * (Surface calme) sauf si `showEmptyState` est activé dans un onglet dédié.
 */
export function SilentDriftsCard({
  budgetId,
  periodId,
  showEmptyState = false
}: SilentDriftsCardProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';

  const { data } = useQuery({
    queryKey: ['silent-drifts', budgetId, periodId],
    queryFn: () => fetchSilentDrifts(budgetId!, periodId!),
    enabled: Boolean(budgetId && periodId),
    staleTime: 300_000,
    retry: false
  });

  if (!data) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        {isEn
          ? 'No drift data available right now.'
          : 'Aucune donnée de dérive disponible pour le moment.'}
      </div>
    ) : null;
  }

  const { latteClusters, priceDrifts, contextualOutliers } = data;
  const totalAlerts =
    latteClusters.length + priceDrifts.length + contextualOutliers.length;

  if (totalAlerts === 0) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-center text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
        {isEn
          ? 'No silent drift detected — everything looks under control.'
          : 'Aucune dérive silencieuse détectée — tout est sous contrôle.'}
      </div>
    ) : null;
  }

  return (
    <div className="space-y-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{isEn ? 'Silent drifts detected' : 'Dérives silencieuses'}</span>
        </p>
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
          {totalAlerts}
        </span>
      </div>

      {priceDrifts.length > 0 && (
        <div className="space-y-1.5">
          {priceDrifts.slice(0, 2).map((drift) => (
            <div
              key={drift.envelopeId}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90"
            >
              <div className="flex min-w-0 items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {drift.name}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn
                      ? `+${drift.deltaPercent}% vs baseline`
                      : `+${drift.deltaPercent} % vs habituel`}
                  </p>
                </div>
              </div>
              <span className="privacy-amount shrink-0 font-bold tabular-nums text-rose-600 dark:text-rose-400">
                +{formatCurrency(drift.delta)}
              </span>
            </div>
          ))}
        </div>
      )}

      {latteClusters.length > 0 && (
        <div className="space-y-1.5">
          {latteClusters.slice(0, 2).map((cluster) => (
            <div
              key={cluster.clusterKey}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90"
            >
              <div className="flex min-w-0 items-center gap-2">
                <Coffee className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {cluster.displayLabel}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn
                      ? `${cluster.count} small purchases`
                      : `${cluster.count} petites dépenses`}
                  </p>
                </div>
              </div>
              <span className="privacy-amount shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(cluster.totalAmount)}
              </span>
            </div>
          ))}
        </div>
      )}

      {contextualOutliers.length > 0 && (
        <div className="space-y-1.5">
          {contextualOutliers.slice(0, 2).map((outlier) => (
            <div
              key={outlier.transactionId}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                  {outlier.label} · {outlier.envelopeName}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {outlier.reason}
                </p>
              </div>
              <span className="privacy-amount shrink-0 font-bold tabular-nums text-amber-700 dark:text-amber-300">
                {formatCurrency(outlier.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
