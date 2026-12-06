import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarClock } from 'lucide-react';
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
import {
  fetchCashFlowForecast,
  formatDateKeyDDMMYYYY,
  type CashFlowPoint,
  type ForecastEventSummary,
  type ForecastHorizonMonths,
} from '../../services/calendar.service';

type ChartHorizon = 'cycle' | ForecastHorizonMonths;

interface CashFlowProjectionChartProps {
  budgetId?: string;
  curve: CashFlowPoint[];
  dailyVariablePace: number;
}

const HORIZON_OPTIONS: Array<{ key: ChartHorizon; label: string }> = [
  { key: 'cycle', label: 'Cycle' },
  { key: 3, label: '3 mois' },
  { key: 6, label: '6 mois' },
  { key: 12, label: '12 mois' },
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
  const [horizon, setHorizon] = useState<ChartHorizon>('cycle');
  const [includeVariablePace, setIncludeVariablePace] = useState(false);
  const [includeVariablesMultiMonth, setIncludeVariablesMultiMonth] = useState(true);
  const [selectedAccountId, setSelectedAccountId] = useState<string>('all');
  const [customIncome, setCustomIncome] = useState<number | undefined>(undefined);
  const [isEditingIncome, setIsEditingIncome] = useState(false);
  const [incomeDraft, setIncomeDraft] = useState('');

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

  const chartData = isMultiMonth ? multiMonthChartData : cycleChartData;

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
              ? `Projection de solde sur ${horizon} mois`
              : 'Trésorerie projetée sur le cycle'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isMultiMonth ? `Solde estimé à ${horizon} mois : ` : 'Solde fin de mois estimé : '}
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
            Creux &lt; 0 €
          </span>
        )}
      </div>

      {/* Sélecteur d'horizon (pilules) */}
      {budgetId && (
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Horizon de projection"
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
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Sélecteur de compte courant si plusieurs comptes en mode multi-mois */}
      {isMultiMonth && forecast && forecast.checkingAccounts.length > 1 && (
        <DropdownSelect
          label="Compte de départ"
          value={selectedAccountId}
          onChange={setSelectedAccountId}
          options={[
            { value: 'all', label: 'Tous les comptes courants' },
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
              Risque de découvert détecté : point bas à{' '}
              <span className="tabular-nums">{formatEuro(minBalance)}</span> le{' '}
              {formatDateKeyDDMMYYYY(minBalanceDate)}
            </p>
            {overdraftDaysCount > 0 && (
              <p className="text-[11px] text-red-600/90 dark:text-red-300/90">
                {overdraftDaysCount} jour{overdraftDaysCount > 1 ? 's' : ''} estimé
                {overdraftDaysCount > 1 ? 's' : ''} en négatif sur les {horizon} prochains mois.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Toggle variables (Cycle ou Multi-mois) */}
      {!isMultiMonth && dailyVariablePace > 0 && (
        <label className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 py-2 cursor-pointer">
          <span>
            Inclure le budget quotidien moyen ({dailyVariablePace.toFixed(2)} €/j)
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
            Inclure les enveloppes variables (
            <span className="tabular-nums font-semibold">
              {formatEuro(forecast.monthlyVariableBudget)}
            </span>
            /mois)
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
              <span>Revenus estimés : </span>
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatEuro(forecast.estimatedNonRecurringIncome)}/mois
              </span>
              {forecast.incomeEstimationSource === 'average_3m' && (
                <span className="text-[11px] text-slate-400 dark:text-slate-400 ml-1">
                  (moy. {forecast.incomeEstimationMonthsCount} mois)
                </span>
              )}
              {forecast.incomeEstimationSource === 'custom' && (
                <span className="text-[11px] text-violet-600 dark:text-violet-400 ml-1 font-medium">
                  (personnalisé)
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
                Modifier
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
                aria-label="Revenu mensuel estimé"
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
                Appliquer
              </button>
              {customIncome !== undefined && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomIncome(undefined);
                    setIsEditingIncome(false);
                  }}
                  className="px-2 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium"
                >
                  Réinitialiser
                </button>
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
          Impossible de charger la projection multi-mois.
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
                  name === 'realizedBalance' ? 'Réalisé' : 'Projeté',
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
            <span>Échéances majeures à venir</span>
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
                    {ev.kind === 'recurrence_end' ? `Fin : ${ev.label}` : ev.label}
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
