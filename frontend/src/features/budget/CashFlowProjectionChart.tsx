import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarClock, ChevronDown, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { useTranslation } from '../../i18n';
import {
  fetchCashFlowForecast,
  formatDateKeyDDMMYYYY,
  type CashFlowPoint,
  type ForecastEventSummary,
  type ForecastHorizonMonths,
} from '../../services/calendar.service';
import {
  applyWhatIfToForecast,
  type WhatIfScenarioType,
} from './whatIfForecast';

type ChartHorizon = 'cycle' | ForecastHorizonMonths;

interface CashFlowProjectionChartProps {
  budgetId?: string;
  curve: CashFlowPoint[];
  dailyVariablePace: number;
}

const HORIZON_OPTIONS: Array<{ key: ChartHorizon }> = [
  { key: 'cycle' },
  { key: 3 },
  { key: 6 },
  { key: 12 },
];

function formatEuro(amount: number): string {
  return `${amount.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} €`;
}

export function CashFlowProjectionChart({
  budgetId,
  curve,
  dailyVariablePace,
}: CashFlowProjectionChartProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const [horizon, setHorizon] = useState<ChartHorizon>('cycle');
  const [includeVariablePace, setIncludeVariablePace] = useState(false);
  const [includeVariablesMultiMonth, setIncludeVariablesMultiMonth] = useState(true);
  const [selectedAccountId, setSelectedAccountId] = useState<string>('all');
  const [customIncome, setCustomIncome] = useState<number | undefined>(undefined);
  const [isEditingIncome, setIsEditingIncome] = useState(false);
  const [incomeDraft, setIncomeDraft] = useState('');
  const [isWhatIfOpen, setIsWhatIfOpen] = useState(false);
  const [whatIfType, setWhatIfType] = useState<WhatIfScenarioType>('recurring_expense');
  const [whatIfAmountInput, setWhatIfAmountInput] = useState('');

  const isMultiMonth = horizon !== 'cycle' && Boolean(budgetId);

  const {
    data: forecast,
    isLoading: isForecastLoading,
    isError: isForecastError,
  } = useQuery({
    queryKey: ['cashflow-forecast', budgetId, horizon, selectedAccountId, customIncome],
    queryFn: () =>
      fetchCashFlowForecast(
        budgetId!,
        horizon as ForecastHorizonMonths,
        selectedAccountId !== 'all' ? selectedAccountId : undefined,
        customIncome
      ),
    enabled: isMultiMonth,
  });

  if (curve.length === 0 && !isMultiMonth) return null;

  const cycleChartData = curve.map((pt) => ({
    dateKey: pt.dateKey,
    shortDate: formatDateKeyDDMMYYYY(pt.dateKey).slice(0, 5),
    fullDate: formatDateKeyDDMMYYYY(pt.dateKey),
    realizedBalance: pt.realizedBalance,
    projectedValue: includeVariablePace
      ? pt.projectedBalanceWithVariablePace
      : pt.projectedBalance,
    eventsSummary: [] as ForecastEventSummary[],
  }));

  const multiMonthChartData = (forecast?.points ?? []).map((pt) => ({
    dateKey: pt.dateKey,
    shortDate: formatDateKeyDDMMYYYY(pt.dateKey).slice(0, 5),
    fullDate: formatDateKeyDDMMYYYY(pt.dateKey),
    realizedBalance: null as number | null,
    projectedValue: includeVariablesMultiMonth
      ? pt.projectedBalanceWithVariables
      : pt.projectedBalance,
    eventsSummary: pt.eventsSummary,
  }));

  const parsedWhatIfAmount = Number(whatIfAmountInput.replace(',', '.'));
  const hasActiveWhatIf =
    isMultiMonth &&
    isWhatIfOpen &&
    Number.isFinite(parsedWhatIfAmount) &&
    parsedWhatIfAmount > 0;

  const whatIfResult = hasActiveWhatIf
    ? applyWhatIfToForecast(multiMonthChartData, {
        type: whatIfType,
        amount: parsedWhatIfAmount,
      })
    : null;

  const chartData = isMultiMonth
    ? multiMonthChartData.map((pt, idx) => ({
        ...pt,
        simulatedValue: whatIfResult ? whatIfResult.points[idx]?.simulatedValue : undefined,
      }))
    : cycleChartData.map((pt) => ({
        ...pt,
        simulatedValue: undefined as number | undefined,
      }));

  const finalBalance = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.endBalanceWithVariables ?? 0)
      : (forecast?.endBalance ?? 0)
    : (cycleChartData[cycleChartData.length - 1]?.projectedValue ?? 0);

  const minBalance = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.minBalanceWithVariables ?? 0)
      : (forecast?.minBalance ?? 0)
    : Math.min(...cycleChartData.map((pt) => pt.projectedValue), 0);

  const minBalanceDate = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.minBalanceWithVariablesDate ?? '')
      : (forecast?.minBalanceDate ?? '')
    : '';

  const overdraftDaysCount = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.overdraftDaysCountWithVariables ?? 0)
      : (forecast?.overdraftDaysCount ?? 0)
    : 0;

  const hasNegativeDip = isMultiMonth
    ? minBalance < 0
    : cycleChartData.some((pt) => pt.projectedValue < 0);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 space-y-3">
      {/* En-tête + badge creux */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {isMultiMonth
              ? t('forecastTitleMulti', { months: horizon })
              : t('forecastTitleCycle')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isMultiMonth
              ? t('forecastEndMultiLabel', { months: horizon })
              : t('forecastEndCycleLabel')}
            <span
              className={`font-bold tabular-nums ${
                finalBalance >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-500 dark:text-red-400'
              }`}
            >
              {formatEuro(finalBalance)}
            </span>
          </p>
        </div>

        {hasNegativeDip && !isForecastLoading && (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
            {t('forecastDipBadge')}
          </span>
        )}
      </div>

      {/* Sélecteur d'horizon (pilules) */}
      {budgetId && (
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label={t('forecastHorizonAria')}
        >
          {HORIZON_OPTIONS.map((opt) => {
            const active = horizon === opt.key;
            return (
              <button
                key={String(opt.key)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setHorizon(opt.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {opt.key === 'cycle'
                  ? t('forecastHorizonCycle')
                  : t('forecastHorizonMonths', { months: opt.key })}
              </button>
            );
          })}
        </div>
      )}

      {/* Sélecteur de compte courant si plusieurs comptes en mode multi-mois */}
      {isMultiMonth && forecast && forecast.checkingAccounts.length > 1 && (
        <DropdownSelect
          label={t('forecastAccountLabel')}
          value={selectedAccountId}
          onChange={setSelectedAccountId}
          options={[
            { value: 'all', label: t('forecastAllAccounts') },
            ...forecast.checkingAccounts.map((acc) => ({
              value: acc.id,
              label: `${acc.icon} ${acc.name}`,
              sublabel: formatEuro(acc.currentBalance),
            })),
          ]}
        />
      )}

      {/* Bandeau d'alerte découvert en mode multi-mois */}
      {isMultiMonth && forecast && minBalance < 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200/70 dark:border-red-900/60 px-3 py-2.5 text-xs text-red-700 dark:text-red-300"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
          <div className="space-y-0.5">
            <p className="font-bold">
              {t('forecastOverdraftTitle', {
                amount: formatEuro(minBalance),
                date: formatDateKeyDDMMYYYY(minBalanceDate),
              })}
            </p>
            {overdraftDaysCount > 0 && (
              <p className="text-[11px] text-red-600/90 dark:text-red-300/90">
                {t('forecastOverdraftDays', {
                  count: overdraftDaysCount,
                  months: horizon,
                })}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Toggle variables (Cycle ou Multi-mois) */}
      {!isMultiMonth && dailyVariablePace > 0 && (
        <label className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 py-2 cursor-pointer">
          <span>
            {t('forecastIncludeDailyPace', { pace: dailyVariablePace.toFixed(2) })}
          </span>
          <input
            type="checkbox"
            checked={includeVariablePace}
            onChange={(e) => setIncludeVariablePace(e.target.checked)}
            className="w-4 h-4 rounded accent-violet-600"
          />
        </label>
      )}

      {isMultiMonth && forecast && forecast.monthlyVariableBudget > 0 && (
        <label className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 py-2 cursor-pointer">
          <span>
            {t('forecastIncludeVariables', {
              amount: formatEuro(forecast.monthlyVariableBudget),
            })}
          </span>
          <input
            type="checkbox"
            checked={includeVariablesMultiMonth}
            onChange={(e) => setIncludeVariablesMultiMonth(e.target.checked)}
            className="w-4 h-4 rounded accent-violet-600"
          />
        </label>
      )}

      {/* Revenus non récurrents estimés (moyenne auto 3 mois + ajustement rapide) */}
      {isMultiMonth && forecast && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-700/50 px-3 py-2 text-xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-slate-600 dark:text-slate-300 min-w-0">
              <span>{t('forecastEstimatedIncomeLabel')}</span>
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatEuro(forecast.estimatedNonRecurringIncome)}/m
              </span>
              {forecast.incomeEstimationSource === 'average_3m' && (
                <span className="text-[11px] text-slate-400 dark:text-slate-400 ml-1">
                  {t('forecastEstimatedIncomeAvg', {
                    count: forecast.incomeEstimationMonthsCount,
                  })}
                </span>
              )}
              {forecast.incomeEstimationSource === 'custom' && (
                <span className="text-[11px] text-violet-600 dark:text-violet-400 ml-1 font-medium">
                  {t('forecastEstimatedIncomeCustom')}
                </span>
              )}
            </div>
            {!isEditingIncome && (
              <button
                type="button"
                onClick={() => {
                  setIncomeDraft(String(forecast.estimatedNonRecurringIncome));
                  setIsEditingIncome(true);
                }}
                className="text-violet-600 dark:text-violet-400 font-semibold shrink-0"
              >
                {t('forecastEditBtn')}
              </button>
            )}
          </div>

          {isEditingIncome && (
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="10"
                aria-label={t('forecastIncomeInputAria')}
                value={incomeDraft}
                onChange={(e) => setIncomeDraft(e.target.value)}
                className="w-28 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => {
                  const parsed = Number(incomeDraft.replace(',', '.'));
                  if (Number.isFinite(parsed) && parsed >= 0) {
                    setCustomIncome(Math.round(parsed * 100) / 100);
                  }
                  setIsEditingIncome(false);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-violet-600 text-white font-semibold"
              >
                {t('forecastApplyBtn')}
              </button>
              {customIncome !== undefined && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomIncome(undefined);
                    setIsEditingIncome(false);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium"
                >
                  {t('forecastResetBtn')}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Simulateur « Et si… ? » superposé sur la courbe multi-mois */}
      {isMultiMonth && forecast && (
        <div className="rounded-2xl border border-violet-200/70 dark:border-violet-800/50 bg-violet-50/40 dark:bg-violet-950/20 p-3 text-xs space-y-2.5">
          <button
            type="button"
            onClick={() => setIsWhatIfOpen((prev) => !prev)}
            aria-expanded={isWhatIfOpen}
            className="flex w-full items-center justify-between gap-2 font-semibold text-violet-700 dark:text-violet-300"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{t('forecastWhatIfToggle')}</span>
              {!isWhatIfOpen && Number.isFinite(parsedWhatIfAmount) && parsedWhatIfAmount > 0 ? (
                <span className="rounded-full bg-violet-600/15 px-2 py-0.5 text-[10px] font-bold tabular-nums text-violet-700 dark:bg-violet-400/20 dark:text-violet-200">
                  {whatIfType === 'recurring_income' ? '+' : '−'}
                  {formatEuro(parsedWhatIfAmount)}
                  {whatIfType !== 'one_off' ? '/m' : ''}
                </span>
              ) : null}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform ${isWhatIfOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {isWhatIfOpen && (
            <div className="space-y-2.5 pt-0.5">
              {/* Contrôle segmenté 3 colonnes égales */}
              <div
                role="group"
                aria-label={t('forecastWhatIfToggle')}
                className="grid grid-cols-3 gap-1 rounded-xl bg-white/80 p-1 shadow-xs dark:bg-slate-900/70"
              >
                {(
                  [
                    {
                      key: 'recurring_expense',
                      shortLabel: '− / mois',
                      ariaLabel: t('forecastWhatIfRecurringExpense'),
                    },
                    {
                      key: 'one_off',
                      shortLabel: '− 1 fois',
                      ariaLabel: t('forecastWhatIfOneOff'),
                    },
                    {
                      key: 'recurring_income',
                      shortLabel: '+ / mois',
                      ariaLabel: t('forecastWhatIfRecurringIncome'),
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-label={opt.ariaLabel}
                    aria-pressed={whatIfType === opt.key}
                    onClick={() => setWhatIfType(opt.key)}
                    className={`rounded-lg py-1.5 text-[11px] font-bold transition-colors ${
                      whatIfType === opt.key
                        ? 'bg-eparnio-violet text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>

              {/* Montant pleine largeur avec suffixe € + bouton effacer intégré */}
              <div className="space-y-1.5">
                <div className="relative flex items-center">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="10"
                    aria-label={t('forecastWhatIfAmountAria')}
                    placeholder={t('forecastWhatIfAmountPlaceholder')}
                    value={whatIfAmountInput}
                    onChange={(e) => setWhatIfAmountInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-3 pr-14 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100 focus:border-violet-500 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute right-8 text-xs font-bold text-slate-400">
                    €
                  </span>
                  {whatIfAmountInput.trim() !== '' && (
                    <button
                      type="button"
                      aria-label={t('forecastWhatIfClearBtn')}
                      onClick={() => setWhatIfAmountInput('')}
                      className="absolute right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Presets rapides en 1 tap */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[50, 100, 250, 500].map((preset) => {
                    const isSelected = parsedWhatIfAmount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setWhatIfAmountInput(String(preset))}
                        className={`rounded-lg py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200'
                            : 'bg-white/90 text-slate-600 hover:bg-white dark:bg-slate-900/60 dark:text-slate-300'
                        }`}
                      >
                        {preset} €
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Carte verdict Avant → Après */}
              {whatIfResult && (
                <div
                  role="status"
                  className={`rounded-xl border p-2.5 space-y-1.5 ${
                    whatIfResult.simulatedMinBalance < 0
                      ? 'border-red-200 bg-red-50/90 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200'
                      : 'border-emerald-200 bg-emerald-50/90 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <span className="block text-[10px] opacity-75">
                        {t('forecastEndBalanceLabel')}
                      </span>
                      <span className="font-bold tabular-nums">{formatEuro(finalBalance)}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] opacity-75">
                        {whatIfType === 'recurring_income' ? '+' : '−'}
                        {formatEuro(Math.abs(whatIfResult.simulatedEndBalance - finalBalance))}
                      </span>
                      <span className="font-extrabold tabular-nums">
                        {formatEuro(whatIfResult.simulatedEndBalance)}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold">
                    {whatIfResult.simulatedMinBalance < 0
                      ? t('forecastWhatIfOverdraftVerdict', {
                          amount: formatEuro(whatIfResult.simulatedMinBalance),
                          date: formatDateKeyDDMMYYYY(whatIfResult.simulatedMinBalanceDate),
                        })
                      : t('forecastWhatIfSafeVerdict', {
                          amount: formatEuro(whatIfResult.simulatedEndBalance),
                        })}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Corps du graphique */}
      {isMultiMonth && isForecastLoading ? (
        <div className="h-44 w-full rounded-xl bg-slate-100 dark:bg-slate-700/50 animate-pulse" />
      ) : isMultiMonth && isForecastError ? (
        <div className="h-32 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
          {t('forecastLoadError')}
        </div>
      ) : (
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
              <XAxis
                dataKey="shortDate"
                tick={{ fontSize: 10, fill: '#94A3B8' }}
                interval="preserveStartEnd"
                minTickGap={24}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#94A3B8' }}
                tickFormatter={(v: number) => `${Math.round(v)}€`}
              />
              <ReferenceLine y={0} stroke="#EF4444" strokeDasharray="4 4" strokeWidth={1.5} />
              <Tooltip
                formatter={(value: unknown, name: string) => [
                  formatEuro(Number(value)),
                  name === 'realizedBalance'
                    ? t('forecastRealizedSeries')
                    : name === 'simulatedValue'
                      ? t('forecastWhatIfSeries')
                      : t('forecastProjectedSeries'),
                ]}
                labelFormatter={(
                  _label: string,
                  payload?: Array<{
                    payload?: { fullDate?: string; eventsSummary?: ForecastEventSummary[] };
                  }>
                ) => {
                  const item = payload?.[0]?.payload;
                  if (!item?.fullDate) return '';
                  const evs = item.eventsSummary ?? [];
                  if (evs.length === 0) return item.fullDate;
                  const summary = evs
                    .slice(0, 2)
                    .map((e) => `${e.emoji} ${e.label}`)
                    .join(' · ');
                  return `${item.fullDate} — ${summary}`;
                }}
                contentStyle={{
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(15,23,42,0.12)',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="projectedValue"
                stroke={hasNegativeDip && isMultiMonth ? '#EF4444' : '#8B5CF6'}
                strokeWidth={2}
                strokeDasharray={isMultiMonth ? undefined : '5 5'}
                dot={false}
                activeDot={{ r: 4 }}
              />
              {hasActiveWhatIf && (
                <Line
                  type="monotone"
                  dataKey="simulatedValue"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              )}
              {!isMultiMonth && (
                <Line
                  type="monotone"
                  dataKey="realizedBalance"
                  stroke="#1D7DFA"
                  strokeWidth={2.5}
                  dot={false}
                  connectNulls={false}
                  activeDot={{ r: 5 }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Échéances majeures à venir en mode multi-mois */}
      {isMultiMonth && forecast && forecast.majorEvents.length > 0 && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/80 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <CalendarClock className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span>{t('forecastMajorEventsTitle')}</span>
          </div>
          <div className="space-y-1">
            {forecast.majorEvents.slice(0, 3).map((ev, idx) => (
              <div
                key={`${ev.dateKey}-${ev.label}-${idx}`}
                className="flex items-center justify-between gap-2 text-xs py-1"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span>{ev.emoji}</span>
                  <span className="truncate text-slate-700 dark:text-slate-300 font-medium">
                    {ev.kind === 'recurrence_end'
                      ? t('forecastRecurrenceEndPrefix', { label: ev.label })
                      : ev.label}
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                    ({formatDateKeyDDMMYYYY(ev.dateKey)})
                  </span>
                </div>
                <span
                  className={`font-bold tabular-nums shrink-0 ${
                    ev.kind === 'recurrence_end' || ev.amount >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {ev.kind === 'recurrence_end'
                    ? `+${formatEuro(Math.abs(ev.amount))}/m`
                    : formatEuro(ev.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
