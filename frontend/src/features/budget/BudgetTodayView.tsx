import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarClock, Check, Pin, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { AnimatedAmount } from '../../components/ui/AnimatedAmount';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { usePerfectZeroCelebration } from '../../hooks/usePerfectZeroCelebration';
import { getLanguage, useTranslation } from '../../i18n';
import { fetchCashFlowForecast, formatDateKeyDDMMYYYY } from '../../services/calendar.service';
import { getPeriodPredictions } from '../../services/period.service';
import type { EnvelopeItem, PeriodAnalytics, QuickTemplateItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import { getNextUpcomingFixedCharge, selectTopDailyEnvelopes } from '../../utils/todayView';

export interface BudgetTodayViewProps {
  dailyBudget: PeriodAnalytics['dailyBudget'];
  remainingToAllocate: number;
  variableEnvelopes: EnvelopeItem[];
  fixedCharges: EnvelopeItem[];
  pinnedEnvelopeNames?: string[];
  quickTemplates?: QuickTemplateItem[];
  onSavePinnedEnvelopes?: (names: string[]) => Promise<void> | void;
  onSelectEnvelopeForExpense?: (envelope: EnvelopeItem) => void;
  onToggleFixedChargePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onInstantQuickAdd?: (
    template: QuickTemplateItem,
    envelope: EnvelopeItem
  ) => Promise<{ transactionId?: string } | void> | void;
  onUndoInstantQuickAdd?: (transactionId: string) => Promise<void> | void;
  onOpenQuickAdd?: () => void;
  onGoToSynthese?: () => void;
  budgetId?: string;
  periodId?: string;
  plannedIncome?: number;
  isPeriodClosed?: boolean;
  onGoToCalendar?: () => void;
  onOpenPredictions?: () => void;
}

const PERFECT_ZERO_CONFETTI = [
  { x: '-18px', y: '-16px', color: '#34D399', delay: '0ms' },
  { x: '0px', y: '-22px', color: '#FDE047', delay: '40ms' },
  { x: '18px', y: '-16px', color: '#C4B5FD', delay: '80ms' },
  { x: '-22px', y: '8px', color: '#60A5FA', delay: '60ms' },
  { x: '22px', y: '8px', color: '#6EE7B7', delay: '100ms' },
  { x: '6px', y: '18px', color: '#FBBF24', delay: '120ms' }
] as const;

export function BudgetTodayView({
  dailyBudget,
  remainingToAllocate,
  variableEnvelopes,
  fixedCharges,
  pinnedEnvelopeNames = [],
  quickTemplates = [],
  onSavePinnedEnvelopes,
  onSelectEnvelopeForExpense,
  onToggleFixedChargePaid,
  onInstantQuickAdd,
  onUndoInstantQuickAdd,
  onGoToSynthese,
  budgetId,
  periodId,
  plannedIncome = 0,
  isPeriodClosed = false,
  onGoToCalendar,
  onOpenPredictions
}: BudgetTodayViewProps) {
  const { t } = useTranslation('budget');
  const { t: tCommon } = useTranslation('common');
  const { t: tTools } = useTranslation('budgetToolsDomain');
  const isEn = getLanguage() === 'en';
  const { isCelebrating: isPerfectZeroCelebrating, showConfetti: showPerfectZeroConfetti } =
    usePerfectZeroCelebration({
      periodId,
      remainingToAllocate,
      plannedIncome,
      isPeriodClosed
    });

  const { data: forecast3m } = useQuery({
    queryKey: ['cashflow-forecast', budgetId, 3, 'all', undefined],
    queryFn: () => fetchCashFlowForecast(budgetId!, 3),
    enabled: Boolean(budgetId),
    staleTime: 5 * 60_000,
  });

  const upcomingMajorEvent30d = useMemo(() => {
    if (!forecast3m?.majorEvents?.length) return null;
    const startMs = Date.parse(`${forecast3m.startDateKey}T00:00:00Z`);
    if (Number.isNaN(startMs)) return null;
    const limitMs = startMs + 30 * 86_400_000;
    return (
      forecast3m.majorEvents.find((ev) => {
        if (ev.kind !== 'periodic') return false;
        const evMs = Date.parse(`${ev.dateKey}T00:00:00Z`);
        return !Number.isNaN(evMs) && evMs >= startMs && evMs <= limitMs;
      }) ?? null
    );
  }, [forecast3m]);

  const hasOverdraftRisk = Boolean(forecast3m && forecast3m.minBalanceWithVariables < 0);
  const [isPinSheetOpen, setIsPinSheetOpen] = useState(false);
  const [draftPinned, setDraftPinned] = useState<string[]>(pinnedEnvelopeNames);
  const [isSavingPins, setIsSavingPins] = useState(false);
  const [busyTemplateId, setBusyTemplateId] = useState<string | null>(null);
  const [instantToast, setInstantToast] = useState<{
    label: string;
    amount: number;
    transactionId?: string;
  } | null>(null);

  useEffect(() => {
    if (!instantToast) return;
    const timer = window.setTimeout(() => setInstantToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [instantToast]);

  const instantFavorites = useMemo(() => {
    if (!onInstantQuickAdd || quickTemplates.length === 0) return [];
    const normalize = (v: string) =>
      v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    return quickTemplates
      .filter((tpl) => typeof tpl.defaultAmount === 'number' && tpl.defaultAmount > 0)
      .map((tpl) => {
        const matched = variableEnvelopes.find(
          (env) => normalize(env.name) === normalize(tpl.envelopeName)
        );
        return matched ? { template: tpl, envelope: matched } : null;
      })
      .filter(
        (entry): entry is { template: QuickTemplateItem; envelope: EnvelopeItem } => entry !== null
      )
      .slice(0, 4);
  }, [onInstantQuickAdd, quickTemplates, variableEnvelopes]);

  const handleInstantTap = async (template: QuickTemplateItem, envelope: EnvelopeItem) => {
    if (!onInstantQuickAdd || busyTemplateId) return;
    setBusyTemplateId(template.id);
    try {
      const result = await onInstantQuickAdd(template, envelope);
      triggerHaptic('success');
      setInstantToast({
        label: template.label,
        amount: template.defaultAmount ?? 0,
        transactionId: result?.transactionId
      });
    } finally {
      setBusyTemplateId(null);
    }
  };

  const handleUndoInstant = async () => {
    if (!instantToast?.transactionId || !onUndoInstantQuickAdd) {
      setInstantToast(null);
      return;
    }
    const txId = instantToast.transactionId;
    setInstantToast(null);
    await onUndoInstantQuickAdd(txId);
  };

  const topEnvelopes = useMemo(
    () => selectTopDailyEnvelopes(variableEnvelopes, pinnedEnvelopeNames, 3),
    [variableEnvelopes, pinnedEnvelopeNames]
  );

  const upcomingFixed = useMemo(
    () => getNextUpcomingFixedCharge(fixedCharges),
    [fixedCharges]
  );

  const { data: predictionsData } = useQuery({
    queryKey: ['period-predictions', budgetId, periodId],
    queryFn: () => getPeriodPredictions(budgetId!, periodId!),
    enabled: Boolean(budgetId && periodId && !isPeriodClosed && onOpenPredictions),
    staleTime: 60_000
  });
  const topAtRiskEnvelope = useMemo(() => {
    const preds = predictionsData?.predictions;
    if (!preds || !preds.hasEnoughHistory || preds.landing.atRiskEnvelopesCount === 0) return null;
    return preds.landing.envelopes.find((e) => e.willOverrun) ?? null;
  }, [predictionsData]);

  const isBalanced = Math.abs(remainingToAllocate) < 0.01;

  const openPinSheet = () => {
    setDraftPinned(pinnedEnvelopeNames);
    setIsPinSheetOpen(true);
  };

  const toggleDraftPin = (name: string) => {
    setDraftPinned((prev) => {
      if (prev.includes(name)) {
        return prev.filter((item) => item !== name);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, name];
    });
  };

  const handleSavePins = async () => {
    if (!onSavePinnedEnvelopes) return;
    setIsSavingPins(true);
    try {
      await onSavePinnedEnvelopes(draftPinned);
      setIsPinSheetOpen(false);
    } finally {
      setIsSavingPins(false);
    }
  };

  const topAlertKind: 'overdraft' | 'fixed_charge' | 'major_event' | null =
    forecast3m && hasOverdraftRisk
      ? 'overdraft'
      : upcomingFixed
        ? 'fixed_charge'
        : forecast3m && upcomingMajorEvent30d
          ? 'major_event'
          : null;

  return (
    <>
      <div className="space-y-3">
        {/* Bloc 1 — Reste du jour (Hero + CTA saisie rapide intégré) */}
        <Card className="bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white border-0 shadow-md space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-white/80">{t('today.dailyAvailable')}</p>
              <p
                className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums"
              >
                <AnimatedAmount value={dailyBudget.dailyAmount} />
                <span className="ml-1 text-sm font-semibold text-white/80">{t('today.perDay')}</span>
              </p>
              <p className="mt-1 text-xs text-white/80">
                {dailyBudget.daysRemaining > 0
                  ? t('today.daysRemaining', { days: dailyBudget.daysRemaining })
                  : t('today.lastDay')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onGoToSynthese?.();
              }}
              data-perfect-zero-celebrating={isPerfectZeroCelebrating ? 'true' : undefined}
              className={`relative min-h-11 shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
                isBalanced
                  ? `bg-emerald-400/25 text-emerald-100 hover:bg-emerald-400/35 ${
                      isPerfectZeroCelebrating
                        ? 'animate-eparnio-celebrate ring-2 ring-emerald-200/80'
                        : ''
                    }`
                  : 'bg-amber-400/25 text-amber-100 hover:bg-amber-400/35'
              }`}
            >
              {isPerfectZeroCelebrating ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                >
                  <span className="animate-eparnio-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
                </span>
              ) : null}
              {showPerfectZeroConfetti ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2"
                >
                  {PERFECT_ZERO_CONFETTI.map((dot, idx) => (
                    <span
                      key={idx}
                      className="animate-eparnio-confetti absolute h-1.5 w-1.5 rounded-full"
                      style={
                        {
                          backgroundColor: dot.color,
                          animationDelay: dot.delay,
                          '--confetti-x': dot.x,
                          '--confetti-y': dot.y
                        } as CSSProperties
                      }
                    />
                  ))}
                </span>
              ) : null}
              {isBalanced ? (
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {t('today.balanced')}
                </span>
              ) : (
                <span data-sensitive-amount="true">
                  {t('today.toAllocate', { amount: formatCurrency(Math.abs(remainingToAllocate)) })}
                </span>
              )}
            </button>
          </div>
        </Card>

        {/* Bandeau d'alerte unique prioritaire (placé sous la carte Hero pour éviter tout CLS) */}
        {!topAlertKind && topAtRiskEnvelope && onOpenPredictions ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onOpenPredictions();
            }}
            className="flex w-full items-center justify-between gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-3.5 py-2.5 text-left text-xs text-amber-900 transition-colors hover:bg-amber-100/80 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200"
          >
            <div className="flex min-w-0 items-center gap-2">
              <CalendarClock className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <p className="truncate font-semibold leading-snug">
                {getLanguage() === 'en'
                  ? `At this pace, ${topAtRiskEnvelope.name} may exceed by ${formatCurrency(Math.abs(topAtRiskEnvelope.projectedDelta))}`
                  : `À ce rythme, ${topAtRiskEnvelope.name} risque de dépasser de ${formatCurrency(Math.abs(topAtRiskEnvelope.projectedDelta))}`}
              </p>
            </div>
            <span className="shrink-0 font-bold text-amber-700 dark:text-amber-300">
              {getLanguage() === 'en' ? 'View' : 'Voir'}
            </span>
          </button>
        ) : null}
        {topAlertKind === 'overdraft' && forecast3m ? (
          <div
            role="alert"
            className="flex items-center justify-between gap-2.5 rounded-2xl border border-red-200/80 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <div className="flex min-w-0 items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
              <p className="font-semibold leading-snug">
                {tTools('todayForecastOverdraftTitle', {
                  amount: formatCurrency(forecast3m.minBalanceWithVariables),
                  date: formatDateKeyDDMMYYYY(forecast3m.minBalanceWithVariablesDate),
                })}
              </p>
            </div>
            {onGoToCalendar && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onGoToCalendar();
                }}
                className="shrink-0 rounded-xl bg-red-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-red-700"
              >
                {tTools('todayForecastViewCurveBtn')}
              </button>
            )}
          </div>
        ) : topAlertKind === 'fixed_charge' && upcomingFixed ? (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-2.5 dark:border-amber-900/60 dark:bg-amber-950/40"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-amber-900 dark:text-amber-100">
                {upcomingFixed.daysUntilDue < 0
                  ? `En retard (${Math.abs(upcomingFixed.daysUntilDue)} j) : `
                  : upcomingFixed.daysUntilDue === 0
                    ? "Aujourd'hui : "
                    : `Dans ${upcomingFixed.daysUntilDue} j : `}
                <span className="font-bold">{upcomingFixed.envelope.name}</span>
              </p>
              <p
                className="text-xs font-bold tabular-nums text-amber-700 dark:text-amber-300"
                data-sensitive-amount="true"
              >
                {formatCurrency(upcomingFixed.envelope.allocatedAmount)}
              </p>
            </div>
            {onToggleFixedChargePaid ? (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('success');
                  void onToggleFixedChargePaid(upcomingFixed.envelope);
                }}
                aria-label={`Pointer ${upcomingFixed.envelope.name} comme payée`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm transition-transform hover:bg-emerald-600 active:scale-95"
              >
                <Check className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : topAlertKind === 'major_event' && forecast3m && upcomingMajorEvent30d ? (
          <div
            role="alert"
            className="flex items-center justify-between gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <div className="flex min-w-0 items-start gap-2">
              <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <p className="font-semibold leading-snug">
                {tTools('todayForecastMajorEventTitle', {
                  label: `${upcomingMajorEvent30d.emoji} ${upcomingMajorEvent30d.label}`,
                  amount: formatCurrency(upcomingMajorEvent30d.amount),
                  date: formatDateKeyDDMMYYYY(upcomingMajorEvent30d.dateKey),
                })}
              </p>
            </div>
            {onGoToCalendar && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onGoToCalendar();
                }}
                className="shrink-0 rounded-xl bg-amber-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-amber-700"
              >
                {tTools('todayForecastViewCurveBtn')}
              </button>
            )}
          </div>
        ) : null}

        {instantToast && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            <span>
              {isEn
                ? `Added: ${instantToast.label} (${formatCurrency(instantToast.amount)})`
                : `Dépense ajoutée : ${instantToast.label} (${formatCurrency(instantToast.amount)})`}
            </span>
            {instantToast.transactionId && onUndoInstantQuickAdd && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  void handleUndoInstant();
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {isEn ? 'Undo' : 'Annuler'}
              </button>
            )}
          </div>
        )}

        {/* Bloc 2 — Favoris 1-tap & Top 3 enveloppes du quotidien */}
        <Card className="space-y-3">
          {instantFavorites.length > 0 && (
            <div className="space-y-1.5 border-b border-slate-100 pb-3 dark:border-slate-800">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <Zap className="h-3 w-3 text-amber-500" aria-hidden="true" />
                {isEn ? '1-Tap Favorites' : 'Favoris 1-Tap'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {instantFavorites.map(({ template, envelope }) => (
                  <button
                    key={template.id}
                    type="button"
                    disabled={busyTemplateId !== null}
                    onClick={() => void handleInstantTap(template, envelope)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/70 px-3.5 py-1 text-xs font-semibold text-slate-800 transition-colors hover:border-violet-300 hover:bg-violet-50/70 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-violet-600 dark:hover:bg-violet-950/50"
                  >
                    <span aria-hidden="true">{envelope.icon}</span>
                    <span>{template.label}</span>
                    <span className="tabular-nums text-violet-600 dark:text-violet-400" data-sensitive-amount="true">
                      {formatCurrency(template.defaultAmount ?? 0)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('today.dailyEnvelopesTitle')}
            </h2>
            {onSavePinnedEnvelopes && variableEnvelopes.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  openPinSheet();
                }}
                aria-label={t('today.pinSheetTitle')}
                className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-violet-600 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/40"
              >
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                {t('today.pinAction')}
              </button>
            ) : null}
          </div>

          {topEnvelopes.length === 0 ? (
            <p className="py-2 text-center text-xs text-slate-500 dark:text-slate-400">
              {t('today.emptyEnvelopes')}
            </p>
          ) : (
            <div className="space-y-2">
              {topEnvelopes.map((env) => {
                const available = env.allocatedAmount + (env.rolloverAmount ?? 0);
                const remaining = available - env.spentOrPaidAmount;
                const progressPct =
                  available > 0 ? Math.min(100, Math.max(0, (env.spentOrPaidAmount / available) * 100)) : 0;
                const isOver = remaining < 0;

                return (
                  <button
                    key={env.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic('light');
                      onSelectEnvelopeForExpense?.(env);
                    }}
                    className="flex min-h-[52px] w-full items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-violet-200 hover:bg-violet-50/40 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-violet-700"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-sm dark:bg-slate-900"
                      style={{ boxShadow: `0 0 0 2px ${env.color}` }}
                      aria-hidden="true"
                    >
                      {env.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                          {env.name}
                        </span>
                        <span
                          className={`shrink-0 text-xs font-bold tabular-nums ${
                            isOver
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                          data-sensitive-amount="true"
                        >
                          {formatCurrency(remaining)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${progressPct}%`,
                            backgroundColor: isOver ? '#EF4444' : env.color
                          }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
          </div>
        </Card>
      </div>

      <BottomSheet
        isOpen={isPinSheetOpen}
        onClose={() => setIsPinSheetOpen(false)}
        title={t('today.pinSheetTitle')}
      >
        <div className="space-y-4 pb-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('today.pinSheetDescription')}
          </p>
          <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
            {variableEnvelopes.map((env) => {
              const isPinned = draftPinned.includes(env.name);
              const isDisabled = !isPinned && draftPinned.length >= 3;
              return (
                <button
                  key={env.id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    triggerHaptic('light');
                    toggleDraftPin(env.name);
                  }}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-2xl border px-3 py-2 text-left text-xs font-semibold transition-colors disabled:opacity-40 ${
                    isPinned
                      ? 'border-violet-400 bg-violet-50 text-violet-900 dark:border-violet-600 dark:bg-violet-950/40 dark:text-violet-100'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span aria-hidden="true">{env.icon}</span>
                    <span className="truncate">{env.name}</span>
                  </span>
                  <Pin
                    className={`h-4 w-4 shrink-0 ${
                      isPinned ? 'text-violet-600 dark:text-violet-400' : 'text-slate-300 dark:text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <Button
            type="button"
            fullWidth
            onClick={() => {
              triggerHaptic('success');
              void handleSavePins();
            }}
            disabled={isSavingPins}
          >
            {isSavingPins ? tCommon('saving') : t('today.saveSelection')}
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
