import { useQuery } from '@tanstack/react-query';
import { ArrowLeftRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getPeriodByMonth } from '../../services/period.service';
import type { EnvelopeItem } from '../../types/budget.types';
import { roundCurrency } from '../../utils/currency';
import { formatCurrency } from '../../utils/format';

export interface YearMonth {
  year: number;
  month: number; // 1..12
}

export interface MonthComparatorSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string;
  initialYear: number;
  initialMonth: number;
}

type EnvelopeDeltaFilter = 'all' | 'up' | 'down';

export function shiftYearMonth(ym: YearMonth, deltaMonths: number): YearMonth {
  const date = new Date(Date.UTC(ym.year, ym.month - 1 + deltaMonths, 1));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1
  };
}

function formatYearMonthLabel(ym: YearMonth, isEn: boolean): string {
  const date = new Date(Date.UTC(ym.year, ym.month - 1, 1));
  const raw = date.toLocaleDateString(isEn ? 'en-US' : 'fr-FR', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function formatDeltaPercent(current: number, reference: number): string | null {
  if (Math.abs(reference) < 0.01) {
    return Math.abs(current) < 0.01 ? '0 %' : null;
  }
  const pct = Math.round(((current - reference) / Math.abs(reference)) * 100);
  return `${pct > 0 ? '+' : ''}${pct} %`;
}

function getDeltaTone(delta: number, higherIsBetter: boolean): string {
  if (Math.abs(delta) < 0.01) return 'text-slate-500 dark:text-slate-400';
  const isGood = higherIsBetter ? delta > 0 : delta < 0;
  return isGood
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-rose-600 dark:text-rose-400';
}

interface EnvelopeComparisonRow {
  key: string;
  name: string;
  icon: string;
  color: string;
  amountA: number;
  amountB: number;
  delta: number;
  pct: string | null;
}

function buildEnvelopeRows(
  envelopesA: EnvelopeItem[],
  envelopesB: EnvelopeItem[]
): EnvelopeComparisonRow[] {
  const map = new Map<
    string,
    { name: string; icon: string; color: string; amountA: number; amountB: number }
  >();

  for (const env of envelopesA) {
    if (env.pillar !== 'variable_envelope') continue;
    const key = env.name.trim().toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.amountA += env.spentOrPaidAmount ?? 0;
    } else {
      map.set(key, {
        name: env.name,
        icon: env.icon || '🛍️',
        color: env.color || '#3B82F6',
        amountA: env.spentOrPaidAmount ?? 0,
        amountB: 0
      });
    }
  }

  for (const env of envelopesB) {
    if (env.pillar !== 'variable_envelope') continue;
    const key = env.name.trim().toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.amountB += env.spentOrPaidAmount ?? 0;
    } else {
      map.set(key, {
        name: env.name,
        icon: env.icon || '🛍️',
        color: env.color || '#3B82F6',
        amountA: 0,
        amountB: env.spentOrPaidAmount ?? 0
      });
    }
  }

  return Array.from(map.entries())
    .map(([key, item]) => {
      const amountA = roundCurrency(item.amountA);
      const amountB = roundCurrency(item.amountB);
      const delta = roundCurrency(amountA - amountB);
      return {
        key,
        name: item.name,
        icon: item.icon,
        color: item.color,
        amountA,
        amountB,
        delta,
        pct: formatDeltaPercent(amountA, amountB)
      };
    })
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}

export function MonthComparatorSheet({
  isOpen,
  onClose,
  budgetId,
  initialYear,
  initialMonth
}: MonthComparatorSheetProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  const [monthA, setMonthA] = useState<YearMonth>({ year: initialYear, month: initialMonth });
  const [monthB, setMonthB] = useState<YearMonth>(() =>
    shiftYearMonth({ year: initialYear, month: initialMonth }, -1)
  );
  const [envFilter, setEnvFilter] = useState<EnvelopeDeltaFilter>('all');

  useEffect(() => {
    if (!isOpen) return;
    const base = { year: initialYear, month: initialMonth };
    setMonthA(base);
    setMonthB(shiftYearMonth(base, -1));
    setEnvFilter('all');
  }, [isOpen, initialYear, initialMonth]);

  const queryA = useQuery({
    queryKey: ['period-compare', budgetId, monthA.year, monthA.month],
    queryFn: () => getPeriodByMonth(budgetId, monthA.year, monthA.month),
    enabled: isOpen && Boolean(budgetId),
    staleTime: 60_000,
    retry: false
  });

  const queryB = useQuery({
    queryKey: ['period-compare', budgetId, monthB.year, monthB.month],
    queryFn: () => getPeriodByMonth(budgetId, monthB.year, monthB.month),
    enabled: isOpen && Boolean(budgetId),
    staleTime: 60_000,
    retry: false
  });

  const summaryRows = useMemo(() => {
    const sA = queryA.data?.period.summary;
    const sB = queryB.data?.period.summary;
    if (!sA || !sB) return [];
    const restA = Math.round(
      (sA.plannedIncome - sA.plannedFixedCharges - sA.spentVariables - sA.plannedSavings) * 100
    ) / 100;
    const restB = Math.round(
      (sB.plannedIncome - sB.plannedFixedCharges - sB.spentVariables - sB.plannedSavings) * 100
    ) / 100;

    return [
      {
        id: 'income',
        label: isEn ? 'Income' : 'Revenus',
        a: sA.plannedIncome,
        b: sB.plannedIncome,
        higherIsBetter: true
      },
      {
        id: 'fixed',
        label: isEn ? 'Fixed charges' : 'Dépenses fixes',
        a: sA.plannedFixedCharges,
        b: sB.plannedFixedCharges,
        higherIsBetter: false
      },
      {
        id: 'variable',
        label: isEn ? 'Variable expenses' : 'Variables',
        a: sA.spentVariables,
        b: sB.spentVariables,
        higherIsBetter: false
      },
      {
        id: 'savings',
        label: isEn ? 'Savings' : 'Épargne',
        a: sA.plannedSavings,
        b: sB.plannedSavings,
        higherIsBetter: true
      },
      {
        id: 'remaining',
        label: isEn ? 'Remaining' : 'Restant',
        a: restA,
        b: restB,
        higherIsBetter: true
      }
    ].map((row) => {
      const delta = roundCurrency(row.a - row.b);
      return {
        ...row,
        delta,
        pct: formatDeltaPercent(row.a, row.b)
      };
    });
  }, [queryA.data, queryB.data, isEn]);

  const envelopeRows = useMemo(() => {
    if (!queryA.data || !queryB.data) return [];
    const all = buildEnvelopeRows(queryA.data.envelopes, queryB.data.envelopes);
    if (envFilter === 'up') return all.filter((row) => row.delta > 0.01);
    if (envFilter === 'down') return all.filter((row) => row.delta < -0.01);
    return all;
  }, [queryA.data, queryB.data, envFilter]);

  const isLoading = queryA.isLoading || queryB.isLoading;
  const hasError = queryA.isError || queryB.isError;

  const labelA = formatYearMonthLabel(monthA, isEn);
  const labelB = formatYearMonthLabel(monthB, isEn);

  const getDeltaBadgeTone = (delta: number, higherIsBetter: boolean): string => {
    if (Math.abs(delta) < 0.01) {
      return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
    }
    const isGood = higherIsBetter ? delta > 0 : delta < 0;
    return isGood
      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300';
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEn ? 'Compare 2 months' : 'Comparer 2 mois'}
      size="full"
    >
      <div className="space-y-4 pb-2">
        {/* Sélecteurs Mois A vs Mois B + Inversion */}
        <div className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-3 dark:border-slate-700/80 dark:bg-slate-800/70">
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex flex-1 items-center justify-between rounded-xl bg-white px-1.5 py-1 shadow-sm dark:bg-slate-900">
              <button
                type="button"
                aria-label={isEn ? 'Previous Month A' : 'Mois A précédent'}
                onClick={() => setMonthA((prev) => shiftYearMonth(prev, -1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {labelA}
              </span>
              <button
                type="button"
                aria-label={isEn ? 'Next Month A' : 'Mois A suivant'}
                onClick={() => setMonthA((prev) => shiftYearMonth(prev, 1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              aria-label={isEn ? 'Swap months' : 'Inverser les deux mois'}
              onClick={() => {
                setMonthA(monthB);
                setMonthB(monthA);
              }}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-eparnio-violet transition-transform active:scale-95 dark:bg-violet-950/60 dark:text-violet-300"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <div className="flex flex-1 items-center justify-between rounded-xl bg-white px-1.5 py-1 shadow-sm dark:bg-slate-900">
              <button
                type="button"
                aria-label={isEn ? 'Previous Month B' : 'Mois B précédent'}
                onClick={() => setMonthB((prev) => shiftYearMonth(prev, -1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {labelB}
              </span>
              <button
                type="button"
                aria-label={isEn ? 'Next Month B' : 'Mois B suivant'}
                onClick={() => setMonthB((prev) => shiftYearMonth(prev, 1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setMonthB(shiftYearMonth(monthA, -1))}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-violet-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {isEn ? 'Last month' : 'Mois dernier'}
            </button>
            <button
              type="button"
              onClick={() => setMonthB(shiftYearMonth(monthA, -3))}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-violet-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {isEn ? '3 months ago' : 'Il y a 3 mois'}
            </button>
            <button
              type="button"
              onClick={() => setMonthB(shiftYearMonth(monthA, -12))}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-violet-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {isEn ? 'Last year' : 'An dernier'}
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2 py-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-10 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : hasError ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
            {isEn
              ? 'No data available for one of the selected months.'
              : 'Aucune donnée disponible pour l’un des deux mois sélectionnés.'}
          </div>
        ) : (
          <>
            {/* Synthèse globale */}
            <div className="space-y-1.5">
              <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                {isEn ? 'Overview' : 'Synthèse globale'}
              </p>
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                {summaryRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-2 px-3.5 py-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 dark:text-slate-100">
                        {row.label}
                      </p>
                      <p className="privacy-amount mt-0.5 text-[11px] tabular-nums text-slate-400">
                        {formatCurrency(row.a)} vs {formatCurrency(row.b)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right tabular-nums">
                      <span
                        className={`privacy-amount inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getDeltaBadgeTone(
                          row.delta,
                          row.higherIsBetter
                        )}`}
                      >
                        {row.delta > 0 ? '+' : ''}
                        {formatCurrency(row.delta)}
                      </span>
                      {row.pct ? (
                        <p className={`mt-0.5 text-[10px] font-semibold ${getDeltaTone(row.delta, row.higherIsBetter)}`}>
                          {row.pct}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Détail par enveloppe */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  {isEn ? 'By envelope' : 'Par enveloppe'}
                </p>
                <div
                  role="group"
                  aria-label={isEn ? 'Filter envelope deltas' : 'Filtrer les écarts'}
                  className="inline-flex items-center gap-1"
                >
                  {(
                    [
                      { id: 'all', label: isEn ? 'All' : 'Toutes' },
                      { id: 'up', label: isEn ? 'Increases' : 'Hausses' },
                      { id: 'down', label: isEn ? 'Decreases' : 'Baisses' }
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={envFilter === opt.id}
                      onClick={() => setEnvFilter(opt.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        envFilter === opt.id
                          ? 'bg-eparnio-violet text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {envelopeRows.length === 0 ? (
                <p className="rounded-2xl bg-slate-50 p-4 text-center text-xs text-slate-400 dark:bg-slate-800/50">
                  {isEn ? 'No envelopes match this filter.' : 'Aucune enveloppe pour ce filtre.'}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-end gap-3 px-3.5 py-2 text-[10px] font-semibold text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-eparnio-violet" aria-hidden="true" />
                      {labelA}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
                      {labelB}
                    </span>
                  </div>
                  {envelopeRows.map((row) => {
                    const maxVal = Math.max(row.amountA, row.amountB, 1);
                    const pctA = Math.round((row.amountA / maxVal) * 100);
                    const pctB = Math.round((row.amountB / maxVal) * 100);
                    return (
                      <div
                        key={row.key}
                        className="space-y-1.5 px-3.5 py-3 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm"
                              style={{ backgroundColor: `${row.color}1F` }}
                              aria-hidden="true"
                            >
                              {row.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-slate-800 dark:text-slate-100">
                                {row.name}
                              </p>
                              <p className="privacy-amount text-[11px] tabular-nums text-slate-400">
                                {formatCurrency(row.amountA)} vs {formatCurrency(row.amountB)}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 text-right tabular-nums">
                            <span
                              className={`privacy-amount inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getDeltaBadgeTone(
                                row.delta,
                                false
                              )}`}
                            >
                              {row.delta > 0 ? '+' : ''}
                              {formatCurrency(row.delta)}
                            </span>
                            {row.pct ? (
                              <p className={`mt-0.5 text-[10px] font-semibold ${getDeltaTone(row.delta, false)}`}>
                                {row.pct}
                              </p>
                            ) : null}
                          </div>
                        </div>
                        <div className="space-y-1 pl-10" aria-hidden="true">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className="h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none"
                              style={{ width: `${pctA}%`, backgroundColor: row.color }}
                            />
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className="h-full rounded-full bg-slate-300 transition-[width] duration-300 motion-reduce:transition-none dark:bg-slate-600"
                              style={{ width: `${pctB}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
