import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  Repeat,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getPeriodPredictions } from '../../services/period.service';
import type {
  HiddenRecurringCandidate,
  NextMonthCalibrationItem
} from '../../types/prediction.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import { BehavioralInsightsCard } from '../analytics/BehavioralInsightsCard';
import { ResilienceCard } from '../analytics/ResilienceCard';
import { SilentDriftsCard } from '../analytics/SilentDriftsCard';

type PredictionTab = 'landing' | 'calibration' | 'income' | 'drifts' | 'habits';

export interface PredictionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  periodId: string | null;
  isPeriodClosed?: boolean;
  onApplyCalibration?: (items: Array<{ envelopeId: string; suggestedAllocated: number }>) => Promise<void> | void;
  onMarkRecurring?: (candidate: HiddenRecurringCandidate) => Promise<void> | void;
  onCoverOverspend?: (envelopeId: string) => void;
}

export function PredictionsSheet({
  isOpen,
  onClose,
  budgetId,
  periodId,
  isPeriodClosed = false,
  onApplyCalibration,
  onMarkRecurring,
  onCoverOverspend
}: PredictionsSheetProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const [activeTab, setActiveTab] = useState<PredictionTab>('landing');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [isApplying, setIsApplying] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [markingKey, setMarkingKey] = useState<string | null>(null);
  const [markedKeys, setMarkedKeys] = useState<Record<string, boolean>>({});

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['period-predictions', budgetId, periodId],
    queryFn: () => getPeriodPredictions(budgetId!, periodId!),
    enabled: isOpen && Boolean(budgetId && periodId),
    staleTime: 60_000
  });

  const predictions = data?.predictions ?? null;

  useEffect(() => {
    if (!isOpen) {
      setAppliedSuccess(false);
      return;
    }
    if (predictions?.nextMonthCalibration) {
      const defaults: Record<string, boolean> = {};
      for (const item of predictions.nextMonthCalibration) {
        if (item.reasonCode !== 'insufficient_history' && Math.abs(item.delta) >= 5) {
          defaults[item.envelopeId] = true;
        }
      }
      setSelectedIds(defaults);
    }
  }, [isOpen, predictions?.periodId]);

  const selectedCalibrationItems = useMemo(() => {
    if (!predictions) return [];
    return predictions.nextMonthCalibration.filter((item) => selectedIds[item.envelopeId]);
  }, [predictions, selectedIds]);

  const toggleCalibrationItem = (envelopeId: string) => {
    triggerHaptic('light');
    setSelectedIds((prev) => ({ ...prev, [envelopeId]: !prev[envelopeId] }));
    setAppliedSuccess(false);
  };

  const handleApplyCalibration = async () => {
    if (!onApplyCalibration || selectedCalibrationItems.length === 0 || isApplying) return;
    setIsApplying(true);
    try {
      await onApplyCalibration(
        selectedCalibrationItems.map((item) => ({
          envelopeId: item.envelopeId,
          suggestedAllocated: item.suggestedAllocated
        }))
      );
      triggerHaptic('success');
      setAppliedSuccess(true);
    } finally {
      setIsApplying(false);
    }
  };

  const handleMarkRecurring = async (candidate: HiddenRecurringCandidate) => {
    if (!onMarkRecurring || markingKey) return;
    setMarkingKey(candidate.key);
    try {
      await onMarkRecurring(candidate);
      triggerHaptic('success');
      setMarkedKeys((prev) => ({ ...prev, [candidate.key]: true }));
    } finally {
      setMarkingKey(null);
    }
  };

  const formatReason = (item: NextMonthCalibrationItem): string => {
    if (item.reasonCode === 'seasonal_match') {
      return isEn
        ? `Seasonal match · ${item.monthsUsed} mo.`
        : `Saisonnalité · ${item.monthsUsed} mois`;
    }
    if (item.reasonCode === 'weighted_median') {
      return isEn
        ? `Weighted median · ${item.monthsUsed} mo.`
        : `Médiane pondérée · ${item.monthsUsed} mois`;
    }
    return isEn ? 'Not enough history yet' : 'Historique insuffisant';
  };

  const formatShortDate = (isoDate: string): string => {
    const parsed = new Date(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString(isEn ? 'en-US' : 'fr-FR', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC'
    });
  };

  const footer =
    activeTab === 'calibration' &&
    predictions?.hasEnoughHistory &&
    !isPeriodClosed &&
    onApplyCalibration ? (
      <div className="space-y-2">
        {appliedSuccess && (
          <p className="text-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {isEn
              ? 'Suggested ceilings applied to your envelopes.'
              : 'Plafonds suggérés appliqués à vos enveloppes.'}
          </p>
        )}
        <button
          type="button"
          disabled={selectedCalibrationItems.length === 0 || isApplying}
          onClick={handleApplyCalibration}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-eparnio-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition-opacity disabled:opacity-50"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isApplying
            ? isEn
              ? 'Applying…'
              : 'Application…'
            : isEn
              ? `Apply to this period (${selectedCalibrationItems.length})`
              : `Appliquer à cette période (${selectedCalibrationItems.length})`}
        </button>
      </div>
    ) : undefined;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEn ? 'Predictions & Calibration' : 'Prédictions & Calibrage'}
      footer={footer}
    >
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {isEn
            ? 'Deterministic projections based on your real history'
            : 'Projections statistiques 100 % locales basées sur votre historique'}
        </p>
        {/* Sélecteur d'onglets en pilules */}
        <div
          role="tablist"
          aria-label={isEn ? 'Prediction sections' : 'Sections de prédictions'}
          className="flex gap-1.5 overflow-x-auto rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80"
        >
          {(
            [
              {
                id: 'landing',
                label: isEn ? 'Landing' : 'Atterrissage',
                icon: TrendingUp
              },
              {
                id: 'calibration',
                label: isEn ? 'Calibrate' : 'Calibrage',
                icon: Sliders
              },
              {
                id: 'income',
                label: isEn ? 'Income' : 'Revenus',
                icon: ShieldCheck
              },
              {
                id: 'drifts',
                label: isEn ? 'Drifts' : 'Dérives',
                icon: AlertTriangle
              },
              {
                id: 'habits',
                label: isEn ? 'Habits' : 'Habitudes',
                icon: Sparkles
              }
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  triggerHaptic('light');
                  setActiveTab(tab.id);
                }}
                className={`flex min-h-10 shrink-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {isLoading && (
          <div className="space-y-2.5 py-4" aria-busy="true">
            <div className="h-20 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
          </div>
        )}

        {isError && (
          <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 text-center dark:border-red-900/50 dark:bg-red-950/30">
            <p className="text-xs font-semibold text-red-700 dark:text-red-300">
              {isEn
                ? 'Unable to compute predictions right now.'
                : 'Impossible de calculer les prédictions pour le moment.'}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-2 min-h-10 rounded-xl bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              {isEn ? 'Retry' : 'Réessayer'}
            </button>
          </div>
        )}

        {!isLoading && !isError && predictions && (
          <>
            {/* Bandeau Cold Start si < 2 mois complets */}
            {!predictions.hasEnoughHistory && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3.5 dark:border-violet-800/50 dark:bg-violet-950/30">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                  aria-hidden="true"
                />
                <div className="min-w-0 text-xs text-slate-700 dark:text-slate-200">
                  <p className="font-bold text-violet-800 dark:text-violet-300">
                    {isEn
                      ? `Learning your habits (${predictions.completedMonthsCount}/2 completed months)`
                      : `Apprentissage en cours (${predictions.completedMonthsCount}/2 mois complets)`}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {isEn
                      ? 'Calibration and income range unlock automatically after 2 completed periods. End-of-month landing already uses your current pace.'
                      : 'Le calibrage et la fourchette de revenus s’activent automatiquement dès 2 mois complets. L’atterrissage utilise déjà votre rythme actuel.'}
                  </p>
                </div>
              </div>
            )}

            {/* ONGLET 1 : ATTERRISSAGE FIN DE MOIS */}
            {activeTab === 'landing' && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isEn ? 'Projected end-of-month balance' : 'Reste à vivre projeté (fin de mois)'}
                    </span>
                    <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {isEn
                        ? `${predictions.landing.daysRemaining}d left`
                        : `${predictions.landing.daysRemaining} j restants`}
                    </span>
                  </div>
                  <p
                    className={`privacy-amount mt-1 text-2xl font-bold tabular-nums ${
                      predictions.landing.projectedRemainingToLive < 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {formatCurrency(predictions.landing.projectedRemainingToLive)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>
                      {isEn ? 'Current:' : 'Actuel :'}{' '}
                      <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                        {formatCurrency(predictions.landing.currentRemainingToLive)}
                      </strong>
                    </span>
                    <span>
                      {isEn ? 'Unpaid fixed:' : 'Fixes non pointés :'}{' '}
                      <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                        {formatCurrency(predictions.landing.unpaidFixedChargesRemaining)}
                      </strong>
                    </span>
                  </div>
                </div>

                {predictions.landing.envelopes.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'No variable envelopes in this period.' : 'Aucune enveloppe variable sur cette période.'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {predictions.landing.envelopes.map((env) => (
                      <div
                        key={env.envelopeId}
                        className={`rounded-2xl border p-3 ${
                          env.willOverrun
                            ? 'border-amber-200 bg-amber-50/60 dark:border-amber-800/50 dark:bg-amber-950/20'
                            : 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="text-base" aria-hidden="true">
                              {env.icon}
                            </span>
                            <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                              {env.name}
                            </span>
                          </div>
                          <span
                            className={`privacy-amount shrink-0 text-xs font-bold tabular-nums ${
                              env.willOverrun
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {env.projectedDelta >= 0 ? '+' : ''}
                            {formatCurrency(env.projectedDelta)}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span>
                            {isEn ? 'Projected:' : 'Projeté :'}{' '}
                            <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                              {formatCurrency(env.projectedSpent)}
                            </strong>{' '}
                            / <span className="privacy-amount tabular-nums">{formatCurrency(env.effectiveBudget)}</span>
                          </span>
                          {env.willOverrun && env.estimatedOverrunDate && (
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                              <CalendarClock className="h-3 w-3" aria-hidden="true" />
                              {isEn ? 'Around' : 'Vers le'} {formatShortDate(env.estimatedOverrunDate)}
                            </span>
                          )}
                        </div>
                        {env.willOverrun && !isPeriodClosed && onCoverOverspend && (
                          <div className="mt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic('light');
                                onClose();
                                onCoverOverspend(env.envelopeId);
                              }}
                              className="min-h-9 rounded-xl bg-amber-600 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-amber-700"
                            >
                              {isEn ? 'Cover overrun' : 'Combler'}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ONGLET 2 : CALIBRAGE BASE ZÉRO */}
            {activeTab === 'calibration' && (
              <div className="space-y-2.5">
                {predictions.nextMonthCalibration.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'No envelopes to calibrate.' : 'Aucune enveloppe à calibrer.'}
                  </p>
                ) : (
                  predictions.nextMonthCalibration.map((item) => {
                    const checked = Boolean(selectedIds[item.envelopeId]);
                    const canSelect = item.reasonCode !== 'insufficient_history' && !isPeriodClosed;
                    return (
                      <button
                        key={item.envelopeId}
                        type="button"
                        disabled={!canSelect}
                        onClick={() => toggleCalibrationItem(item.envelopeId)}
                        className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-colors disabled:opacity-60 ${
                          checked
                            ? 'border-violet-300 bg-violet-50/60 dark:border-violet-700 dark:bg-violet-950/30'
                            : 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-violet-600 bg-violet-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800'
                            }`}
                            aria-hidden="true"
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                              <span className="mr-1.5">{item.icon}</span>
                              {item.name}
                            </p>
                            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                              {formatReason(item)}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="privacy-amount text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                            {formatCurrency(item.suggestedAllocated)}
                          </p>
                          <p
                            className={`privacy-amount text-[11px] font-semibold tabular-nums ${
                              item.delta > 0
                                ? 'text-amber-600 dark:text-amber-400'
                                : item.delta < 0
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-400'
                            }`}
                          >
                            {item.delta > 0 ? '+' : ''}
                            {formatCurrency(item.delta)}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}

            {/* ONGLET 3 : REVENUS VARIABLES & RÉCURRENCES CACHÉES */}
            {activeTab === 'income' && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {isEn ? 'Estimated income range' : 'Fourchette de revenus estimée'}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        predictions.incomeRange.coversFixedCharges
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {predictions.incomeRange.coversFixedCharges ? (
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      )}
                      {predictions.incomeRange.coversFixedCharges
                        ? isEn
                          ? 'Fixed charges covered'
                          : 'Fixes couverts'
                        : isEn
                          ? 'Tight safety margin'
                          : 'Marge serrée'}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-white p-2.5 text-center dark:bg-slate-900/70">
                      <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {isEn ? 'Conservative' : 'Prudent'}
                      </p>
                      <p className="privacy-amount mt-0.5 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(predictions.incomeRange.conservative)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-2.5 text-center dark:border-violet-800 dark:bg-violet-950/40">
                      <p className="text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                        {isEn ? 'Median' : 'Médian'}
                      </p>
                      <p className="privacy-amount mt-0.5 text-xs font-bold tabular-nums text-violet-900 dark:text-violet-100">
                        {formatCurrency(predictions.incomeRange.median)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 text-center dark:bg-slate-900/70">
                      <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {isEn ? 'Optimistic' : 'Optimiste'}
                      </p>
                      <p className="privacy-amount mt-0.5 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(predictions.incomeRange.optimistic)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn ? 'Planned fixed charges:' : 'Charges fixes prévues :'}{' '}
                    <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                      {formatCurrency(predictions.incomeRange.plannedFixedCharges)}
                    </strong>
                  </p>
                </div>

                {/* Récurrences cachées */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Repeat className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {isEn ? 'Detected recurring expenses' : 'Récurrences détectées'}
                    </h4>
                  </div>

                  {predictions.hiddenRecurring.length === 0 ? (
                    <p className="rounded-2xl border border-slate-100 bg-white p-3.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                      {isEn
                        ? 'No unmarked recurring expenses detected over recent months.'
                        : 'Aucune dépense récurrente non déclarée détectée sur les derniers mois.'}
                    </p>
                  ) : (
                    predictions.hiddenRecurring.map((candidate) => {
                      const isDone = Boolean(markedKeys[candidate.key]);
                      return (
                        <div
                          key={candidate.key}
                          className="flex items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/60"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                              {candidate.label}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                                {formatCurrency(candidate.averageAmount)}
                              </span>{' '}
                              ·{' '}
                              {isEn
                                ? `${candidate.occurrences}× · around day ${candidate.estimatedDayOfMonth}`
                                : `${candidate.occurrences}× · vers le ${candidate.estimatedDayOfMonth}`}
                            </p>
                          </div>
                          {onMarkRecurring && !isPeriodClosed && (
                            <button
                              type="button"
                              disabled={isDone || markingKey === candidate.key}
                              onClick={() => handleMarkRecurring(candidate)}
                              className={`min-h-10 shrink-0 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                                isDone
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50'
                              }`}
                            >
                              {isDone
                                ? isEn
                                  ? 'Recurring ✓'
                                  : 'Récurrent ✓'
                                : isEn
                                  ? 'Mark recurring'
                                  : 'Marquer récurrent'}
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {activeTab === 'drifts' && (
              <div className="space-y-3">
                <SilentDriftsCard budgetId={budgetId} periodId={periodId} showEmptyState />
              </div>
            )}

            {activeTab === 'habits' && (
              <div className="space-y-3">
                <ResilienceCard budgetId={budgetId} periodId={periodId} />
                <BehavioralInsightsCard budgetId={budgetId} periodId={periodId} showEmptyState />
              </div>
            )}
          </>
        )}
      </div>
    </BottomSheet>
  );
}
