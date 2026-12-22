import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Calendar,
  Check,
  Search,
  SlidersHorizontal,
  Trash2,
  X
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from '../../../i18n';
import type { AssetAccountDTO, AssetOperationDTO } from '../../../services/netWorth.service';
import { formatCurrency } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';

type OperationFilter = 'all' | 'in' | 'out' | 'transfer';
type DateRangePreset = 'all' | 'this_month' | '3_months' | 'this_year' | 'custom';

function getDateBounds(
  preset: DateRangePreset,
  customFrom: string,
  customTo: string
): { startMs: number | null; endMs: number | null } {
  const now = new Date();
  if (preset === 'all') return { startMs: null, endMs: null };
  if (preset === 'this_month') {
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
    return { startMs: start.getTime(), endMs: end.getTime() };
  }
  if (preset === '3_months') {
    const start = new Date(now.getFullYear(), now.getMonth() - 2, 1, 0, 0, 0, 0);
    return { startMs: start.getTime(), endMs: null };
  }
  if (preset === 'this_year') {
    const start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
    const end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
    return { startMs: start.getTime(), endMs: end.getTime() };
  }
  const startMs = customFrom ? new Date(`${customFrom}T00:00:00`).getTime() : null;
  const endMs = customTo ? new Date(`${customTo}T23:59:59.999`).getTime() : null;
  return {
    startMs: startMs !== null && !Number.isNaN(startMs) ? startMs : null,
    endMs: endMs !== null && !Number.isNaN(endMs) ? endMs : null
  };
}

export interface AssetHistoryViewProps {
  account: AssetAccountDTO;
  isDeleting?: boolean;
  onBack: () => void;
  onDeleteOperation: (assetId: string, operationId: string) => void;
}

function isIncomingOp(type: AssetOperationDTO['type']): boolean {
  return type === 'add' || type === 'transfer_in';
}

function isTransferOp(type: AssetOperationDTO['type']): boolean {
  return type === 'transfer_in' || type === 'transfer_out';
}

function getOpVisuals(type: AssetOperationDTO['type']) {
  switch (type) {
    case 'add':
      return {
        Icon: ArrowDownLeft,
        badgeClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
        amountClass: 'text-emerald-600 dark:text-emerald-400',
        prefix: '+'
      };
    case 'withdraw':
      return {
        Icon: ArrowUpRight,
        badgeClass: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400',
        amountClass: 'text-rose-600 dark:text-rose-400',
        prefix: '−'
      };
    case 'transfer_in':
      return {
        Icon: ArrowLeftRight,
        badgeClass: 'bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400',
        amountClass: 'text-emerald-600 dark:text-emerald-400',
        prefix: '+'
      };
    case 'transfer_out':
      return {
        Icon: ArrowLeftRight,
        badgeClass: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400',
        amountClass: 'text-rose-600 dark:text-rose-400',
        prefix: '−'
      };
    case 'set':
    default:
      return {
        Icon: SlidersHorizontal,
        badgeClass: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
        amountClass: 'text-amber-600 dark:text-amber-400',
        prefix: '='
      };
  }
}

/**
 * Mini courbe sparkline SVG de l'évolution du solde sur les opérations récentes.
 */
function BalanceSparkline({
  operations,
  color
}: {
  operations: AssetOperationDTO[];
  color: string;
}) {
  const points = useMemo(() => {
    if (operations.length < 2) return null;
    const chronological = [...operations]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-24);

    const values = chronological.map((op) => op.balanceAfter);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const width = 260;
    const height = 44;
    const padY = 5;

    const coords = values.map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const y = height - padY - ((val - min) / range) * (height - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const linePath = `M ${coords.join(' L ')}`;
    const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;
    return { linePath, areaPath, width, height };
  }, [operations]);

  if (!points) return null;

  const gradientId = `spark-${color.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <div className="mt-3 overflow-hidden rounded-xl bg-slate-50/70 px-2 pt-2 dark:bg-slate-800/40">
      <svg
        viewBox={`0 0 ${points.width} ${points.height}`}
        className="h-11 w-full overflow-visible"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>
        <path d={points.areaPath} fill={`url(#${gradientId})`} />
        <path
          d={points.linePath}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Vue plein écran redesignée de l'historique d'un compte patrimoine.
 */
export function AssetHistoryView({
  account,
  isDeleting = false,
  onBack,
  onDeleteOperation
}: AssetHistoryViewProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const locale = isEn ? 'en-US' : 'fr-FR';

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<OperationFilter>('all');
  const [datePreset, setDatePreset] = useState<DateRangePreset>('all');
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const operations = useMemo(() => account.operations ?? [], [account.operations]);

  const dateFilteredOperations = useMemo(() => {
    const { startMs, endMs } = getDateBounds(datePreset, customFrom, customTo);
    if (startMs === null && endMs === null) return operations;
    return operations.filter((op) => {
      const ts = new Date(op.date).getTime();
      if (startMs !== null && ts < startMs) return false;
      if (endMs !== null && ts > endMs) return false;
      return true;
    });
  }, [operations, datePreset, customFrom, customTo]);

  const counts = useMemo(() => {
    let incoming = 0;
    let outgoing = 0;
    let transfers = 0;
    for (const op of dateFilteredOperations) {
      if (isIncomingOp(op.type)) incoming += 1;
      else if (op.type === 'withdraw' || op.type === 'transfer_out') outgoing += 1;
      if (isTransferOp(op.type)) transfers += 1;
    }
    return { all: dateFilteredOperations.length, in: incoming, out: outgoing, transfer: transfers };
  }, [dateFilteredOperations]);

  const filteredOperations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dateFilteredOperations.filter((op) => {
      if (filter === 'in' && !isIncomingOp(op.type)) return false;
      if (filter === 'out' && op.type !== 'withdraw' && op.type !== 'transfer_out') return false;
      if (filter === 'transfer' && !isTransferOp(op.type)) return false;
      if (q) {
        const matchLabel = op.label.toLowerCase().includes(q);
        const matchCounterparty = (op.counterpartyName ?? '').toLowerCase().includes(q);
        if (!matchLabel && !matchCounterparty) return false;
      }
      return true;
    });
  }, [dateFilteredOperations, filter, search]);

  const totals = useMemo(() => {
    let totalIn = 0;
    let totalOut = 0;
    for (const op of filteredOperations) {
      if (isIncomingOp(op.type)) totalIn += op.amount;
      else if (op.type === 'withdraw' || op.type === 'transfer_out') totalOut += op.amount;
    }
    return {
      totalIn: Math.round(totalIn * 100) / 100,
      totalOut: Math.round(totalOut * 100) / 100
    };
  }, [filteredOperations]);

  const groupedByMonth = useMemo(() => {
    const groups: Array<{ key: string; label: string; items: AssetOperationDTO[] }> = [];
    const map = new Map<string, AssetOperationDTO[]>();

    for (const op of filteredOperations) {
      const date = new Date(op.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const existing = map.get(key);
      if (existing) {
        existing.push(op);
      } else {
        const list = [op];
        map.set(key, list);
        const rawLabel = date.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
        const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
        groups.push({ key, label, items: list });
      }
    }
    return groups;
  }, [filteredOperations, locale]);

  const filterPills: Array<{ key: OperationFilter; label: string; count: number }> = [
    { key: 'all', label: isEn ? 'All' : 'Tout', count: counts.all },
    { key: 'in', label: isEn ? 'Inflows' : 'Entrées', count: counts.in },
    { key: 'out', label: isEn ? 'Outflows' : 'Sorties', count: counts.out },
    { key: 'transfer', label: isEn ? 'Transfers' : 'Virements', count: counts.transfer }
  ];

  const datePresets: Array<{ key: DateRangePreset; label: string }> = [
    { key: 'all', label: isEn ? 'All dates' : 'Toutes dates' },
    { key: 'this_month', label: isEn ? 'This month' : 'Ce mois' },
    { key: '3_months', label: isEn ? '3 months' : '3 mois' },
    { key: 'this_year', label: isEn ? 'This year' : 'Cette année' },
    { key: 'custom', label: isEn ? 'Custom' : 'Plage' }
  ];

  const accentColor = account.color || '#7C3AED';
  const hasActiveFilters =
    search.trim().length > 0 || filter !== 'all' || datePreset !== 'all';

  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col bg-eparnio-bg text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      {/* Header fixe */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 bg-eparnio-bg/85 px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md dark:bg-slate-950/85">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onBack();
          }}
          aria-label={t('patrimoineBackAria')}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <h1 className="flex min-w-0 items-center gap-2 truncate px-2 text-base font-bold text-slate-900 dark:text-slate-50">
          <span aria-hidden="true" className="text-lg">
            {account.icon}
          </span>
          <span className="truncate">{account.name}</span>
        </h1>

        <div className="h-11 w-11 shrink-0" aria-hidden="true" />
      </header>

      {/* Contenu scrollable */}
      <div className="flex-1 overflow-y-auto px-4 pb-8 pt-2">
        {/* Carte Hero Solde + Sparkline + Entrées/Sorties */}
        <section className="rounded-3xl border border-slate-100/80 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {isEn ? 'Current balance' : 'Solde actuel'}
              </p>
              <p className="privacy-amount mt-0.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(account.currentBalance)}
              </p>
            </div>
            <span
              className="inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums"
              style={{
                backgroundColor: `${accentColor}1A`,
                color: accentColor
              }}
            >
              {operations.length}{' '}
              {isEn
                ? operations.length <= 1
                  ? 'operation'
                  : 'operations'
                : operations.length <= 1
                  ? 'opération'
                  : 'opérations'}
            </span>
          </div>

          <BalanceSparkline operations={dateFilteredOperations} color={accentColor} />

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl bg-emerald-50/70 px-3 py-2 dark:bg-emerald-950/30">
              <p className="text-[11px] font-medium text-emerald-700/80 dark:text-emerald-300/80">
                {isEn ? 'Inflows' : 'Entrées'}
              </p>
              <p className="privacy-amount mt-0.5 text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                +{formatCurrency(totals.totalIn)}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/70 px-3 py-2 dark:bg-rose-950/30">
              <p className="text-[11px] font-medium text-rose-700/80 dark:text-rose-300/80">
                {isEn ? 'Outflows' : 'Sorties'}
              </p>
              <p className="privacy-amount mt-0.5 text-sm font-bold tabular-nums text-rose-700 dark:text-rose-300">
                −{formatCurrency(totals.totalOut)}
              </p>
            </div>
          </div>
        </section>

        {/* Recherche + Pilules de filtre */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('patrimoineHistorySearchPlaceholder')}
              className="w-full bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={isEn ? 'Clear search' : 'Effacer la recherche'}
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Filtre par plage de dates */}
          <div className="space-y-2">
            <div
              role="group"
              aria-label={isEn ? 'Date range' : 'Plage de dates'}
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
            >
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              {datePresets.map((preset) => {
                const isActive = datePreset === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      triggerHaptic('light');
                      setDatePreset(preset.key);
                    }}
                    className={`inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-eparnio-violet text-white shadow-sm dark:bg-violet-500 dark:text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {datePreset === 'custom' ? (
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-100 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <label className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    {isEn ? 'From' : 'Du'}
                  </span>
                  <input
                    type="date"
                    value={customFrom}
                    max={customTo || undefined}
                    onChange={(e) => setCustomFrom(e.target.value)}
                    className="min-h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-900 outline-none focus:border-[#7C3AED] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    {isEn ? 'To' : 'Au'}
                  </span>
                  <input
                    type="date"
                    value={customTo}
                    min={customFrom || undefined}
                    onChange={(e) => setCustomTo(e.target.value)}
                    className="min-h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-900 outline-none focus:border-[#7C3AED] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </label>
              </div>
            ) : null}
          </div>

          <div
            role="group"
            aria-label={isEn ? 'Filter operations' : 'Filtrer les opérations'}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {filterPills.map((pill) => {
              const isActive = filter === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    triggerHaptic('light');
                    setFilter(pill.key);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-eparnio-violet text-white shadow-sm'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                  }`}
                >
                  <span>{pill.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Liste groupée par mois */}
        <div className="mt-4 space-y-4">
          {groupedByMonth.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-5 py-8 text-center dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {hasActiveFilters
                  ? isEn
                    ? 'No matching operations'
                    : 'Aucune opération correspondante'
                  : isEn
                    ? 'No operations recorded yet'
                    : 'Aucune opération enregistrée'}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {hasActiveFilters
                  ? isEn
                    ? 'Try adjusting your search or filter.'
                    : 'Essaie de modifier ta recherche ou ton filtre.'
                  : isEn
                    ? 'Deposits, withdrawals and transfers will appear here.'
                    : 'Tes dépôts, retraits et virements apparaîtront ici.'}
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setFilter('all');
                    setDatePreset('all');
                    setCustomFrom('');
                    setCustomTo('');
                  }}
                  className="mt-3 inline-flex items-center rounded-full bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-eparnio-violet transition-colors hover:bg-violet-100 dark:bg-violet-950/50 dark:text-violet-300"
                >
                  {isEn ? 'Reset filters' : 'Réinitialiser les filtres'}
                </button>
              ) : null}
            </div>
          ) : (
            groupedByMonth.map((group) => (
              <section key={group.key} className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {group.label}
                  </h2>
                  <span className="text-[11px] font-semibold tabular-nums text-slate-400">
                    {group.items.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {group.items.map((op) => {
                    const { Icon, badgeClass, amountClass, prefix } = getOpVisuals(op.type);
                    const isConfirming = Boolean(op.id) && confirmDeleteId === op.id;

                    return (
                      <div
                        key={op.id || op.date}
                        className="flex items-center gap-3 rounded-2xl border border-slate-100/70 bg-white p-3.5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900"
                      >
                        <div
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${badgeClass}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {op.label}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                            <span>
                              {new Date(op.date).toLocaleDateString(locale, {
                                day: 'numeric',
                                month: 'short'
                              })}
                            </span>
                            {op.counterpartyName ? (
                              <span className="max-w-[140px] truncate rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {op.counterpartyName}
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <div className="text-right">
                            <p
                              className={`privacy-amount text-sm font-bold tabular-nums ${amountClass}`}
                            >
                              {prefix}
                              {formatCurrency(op.amount)}
                            </p>
                            <p className="privacy-amount text-[11px] tabular-nums text-slate-400">
                              {t('patrimoineBalanceDisplay', {
                                amount: op.balanceAfter.toFixed(2)
                              })}
                            </p>
                          </div>

                          {op.id ? (
                            isConfirming ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={isDeleting}
                                  aria-label={t('patrimoineDeleteOpAria', { label: op.label })}
                                  onClick={() => {
                                    triggerHaptic('warning');
                                    setConfirmDeleteId(null);
                                    onDeleteOperation(account.id, op.id);
                                  }}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm transition-transform active:scale-95 disabled:opacity-50"
                                >
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  aria-label={isEn ? 'Cancel' : 'Annuler'}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                                >
                                  <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={isDeleting}
                                aria-label={t('patrimoineDeleteOpAria', { label: op.label })}
                                onClick={() => {
                                  triggerHaptic('light');
                                  setConfirmDeleteId(op.id);
                                }}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            )
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
