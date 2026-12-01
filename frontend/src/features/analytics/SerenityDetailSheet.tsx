import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { SerenityScoreAnalytics } from '../../types/budget.types';

export interface SerenityDetailSheetProps {
  isOpen: boolean;
  onClose: () => void;
  serenityScore: SerenityScoreAnalytics;
  onEditAllocationTarget?: () => void;
}

/**
 * Tiroir détaillé de l'Indice de Sérénité :
 * - 5 piliers transparents (X/20)
 * - historique des 6 derniers mois
 * - comparaison Réel vs Ma Cible (avec accès à AllocationTargetSheet)
 * - 1 à 2 prochaines étapes actionnables
 */
export function SerenityDetailSheet({
  isOpen,
  onClose,
  serenityScore,
  onEditAllocationTarget
}: SerenityDetailSheetProps) {
  const { t } = useTranslation('analyticsDomain');
  const isReady = serenityScore.status === 'ready' && serenityScore.score !== null;
  const { target, actual } = serenityScore.allocationComparison;

  const comparisonRows = [
    {
      key: 'fixed',
      label: t('serenityFixed'),
      actualPct: actual.fixedPct,
      targetPct: target.fixedPct,
      barCls: 'bg-violet-500'
    },
    {
      key: 'variable',
      label: t('serenityVariable'),
      actualPct: actual.variablePct,
      targetPct: target.variablePct,
      barCls: 'bg-blue-500'
    },
    {
      key: 'savings',
      label: t('serenitySavings'),
      actualPct: actual.savingsPct,
      targetPct: target.savingsPct,
      barCls: 'bg-emerald-500'
    }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('serenityTitle')}>
      <div className="space-y-5 pb-6">
        {/* En-tête récapitulatif */}
        <div className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-800/70">
          <div className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {isReady ? `${serenityScore.score} / 100` : '— / 100'}
          </div>
          <p className="mt-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
            {serenityScore.levelLabel}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {serenityScore.levelDescription}
          </p>
        </div>

        {/* Détail des 5 piliers */}
        {isReady && serenityScore.pillars.length > 0 ? (
          <section className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityPillarsTitle')}
            </h4>
            <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              {serenityScore.pillars.map((pillar) => {
                const pct =
                  pillar.maxScore > 0
                    ? Math.min(100, Math.round((pillar.score / pillar.maxScore) * 100))
                    : 0;
                return (
                  <div key={pillar.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {pillar.label}
                      </span>
                      <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                        {pillar.score}/{pillar.maxScore}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-violet-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* Comparaison Réel vs Ma Cible */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityActualVsTarget', {
                fixed: target.fixedPct,
                variable: target.variablePct,
                savings: target.savingsPct
              })}
            </h4>
            {onEditAllocationTarget ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditAllocationTarget();
                }}
                className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/50 dark:text-violet-300"
              >
                <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                {t('serenityCustomize')}
              </button>
            ) : null}
          </div>

          <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            {comparisonRows.map((row) => (
              <div key={row.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {row.label}
                  </span>
                  <span className="tabular-nums">
                    <strong className="text-slate-900 dark:text-slate-50">
                      {row.actualPct.toFixed(1)} %
                    </strong>{' '}
                    <span className="text-[11px] text-slate-400">
                      {t('serenityTargetPct', { pct: row.targetPct })}
                    </span>
                  </span>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${row.barCls}`}
                    style={{ width: `${Math.min(100, row.actualPct)}%` }}
                  />
                </div>
              </div>
            ))}
            <p className="text-[11px] text-slate-400">
              {t('serenityToleranceNote')}
            </p>
          </div>
        </section>

        {/* Historique 6 mois */}
        {serenityScore.history.length >= 2 ? (
          <section className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityHistoryTitle', { count: serenityScore.history.length })}
            </h4>
            <div className="flex items-end justify-between gap-2 rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              {serenityScore.history.map((point) => (
                <div key={point.periodId} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[10px] font-bold tabular-nums text-slate-700 dark:text-slate-200">
                    {point.score}
                  </span>
                  <div className="flex h-16 w-full max-w-[28px] items-end rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                    <div
                      className="w-full rounded-md bg-violet-500"
                      style={{ height: `${Math.max(8, point.score)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400">{point.label}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Prochaines étapes */}
        {serenityScore.tips.length > 0 ? (
          <section className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityNextStepsTitle')}
            </h4>
            <ul className="space-y-2">
              {serenityScore.tips.map((tip, idx) => (
                <li
                  key={`${tip.pillarKey}-${idx}`}
                  className="flex items-start gap-2 rounded-2xl bg-violet-50/70 p-3 text-xs font-medium text-violet-900 dark:bg-violet-950/40 dark:text-violet-200"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                  <span>{tip.message}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </BottomSheet>
  );
}
