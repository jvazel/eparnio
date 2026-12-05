import { ChevronLeft, Clock, Search, SlidersHorizontal, Trash2, X } from 'lucide-react';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  type GlobalSearchFilterType,
  type GlobalSearchItem,
  type SearchBudgetSummary,
  searchBudgetItems
} from '../../services/search.service';
import { formatCurrency } from '../../utils/format';

export interface SearchBudgetMember {
  userId: string;
  firstName?: string;
  displayName?: string;
  color: string;
}

function getMemberLabel(member?: SearchBudgetMember): string {
  return member?.displayName?.trim() || member?.firstName?.trim() || 'Membre';
}

export interface GlobalSearchModalProps {
  isOpen: boolean;
  budgetId: string;
  isSharedBudget?: boolean;
  members?: SearchBudgetMember[];
  onClose: () => void;
  onSelectResult: (item: GlobalSearchItem) => void;
}

const FILTER_OPTION_KEYS: { id: GlobalSearchFilterType; labelKey: string }[] = [
  { id: 'all', labelKey: 'searchFilterAll' },
  { id: 'variable_expense', labelKey: 'searchFilterVariable' },
  { id: 'fixed_charge', labelKey: 'searchFilterFixed' },
  { id: 'income', labelKey: 'searchFilterIncome' },
  { id: 'notes', labelKey: 'searchFilterNotes' }
];

const MONTH_NAME_KEYS = [
  'searchMonth1',
  'searchMonth2',
  'searchMonth3',
  'searchMonth4',
  'searchMonth5',
  'searchMonth6',
  'searchMonth7',
  'searchMonth8',
  'searchMonth9',
  'searchMonth10',
  'searchMonth11',
  'searchMonth12'
];

function getRecentStorageKey(budgetId: string): string {
  return `eparnio_recent_searches_${budgetId}`;
}

function readRecentSearches(budgetId: string): string[] {
  try {
    const raw = localStorage.getItem(getRecentStorageKey(budgetId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string').slice(0, 5)
      : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(budgetId: string, term: string): string[] {
  const trimmed = term.trim();
  if (!trimmed) return readRecentSearches(budgetId);
  const existing = readRecentSearches(budgetId).filter(
    (item) => item.toLowerCase() !== trimmed.toLowerCase()
  );
  const next = [trimmed, ...existing].slice(0, 5);
  try {
    localStorage.setItem(getRecentStorageKey(budgetId), JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

function clearRecentSearches(budgetId: string): void {
  try {
    localStorage.removeItem(getRecentStorageKey(budgetId));
  } catch {
    // Ignore storage errors
  }
}

function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  const lowerQuery = trimmed.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === lowerQuery ? (
      <mark
        key={idx}
        className="rounded bg-violet-100 px-0.5 text-violet-900 dark:bg-violet-900/70 dark:text-violet-100"
      >
        {part}
      </mark>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export function GlobalSearchModal({
  isOpen,
  budgetId,
  isSharedBudget = false,
  members = [],
  onClose,
  onSelectResult
}: GlobalSearchModalProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<GlobalSearchFilterType>('all');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState<string>('');
  const [sortBy, setSortBy] = useState<'recent' | 'amount_desc' | 'amount_asc'>('recent');
  const [results, setResults] = useState<GlobalSearchItem[]>([]);
  const [summary, setSummary] = useState<SearchBudgetSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeFilterCount =
    (dateFrom || dateTo ? 1 : 0) +
    (minAmount.trim() ? 1 : 0) +
    (maxAmount.trim() ? 1 : 0) +
    (tagFilter.trim() ? 1 : 0) +
    (selectedMemberId ? 1 : 0);

  const hasAdvancedFilter = activeFilterCount > 0;

  const resetAdvancedFilters = () => {
    setDateFrom('');
    setDateTo('');
    setMinAmount('');
    setMaxAmount('');
    setTagFilter('');
    setSelectedMemberId('');
  };

  const applyPeriodPreset = (preset: 'month' | '3months' | 'year') => {
    const now = new Date();
    const to = now.toISOString().slice(0, 10);
    if (preset === 'month') {
      const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))
        .toISOString()
        .slice(0, 10);
      setDateFrom(from);
      setDateTo(to);
    } else if (preset === '3months') {
      const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 2, 1))
        .toISOString()
        .slice(0, 10);
      setDateFrom(from);
      setDateTo(to);
    } else {
      const from = `${now.getUTCFullYear()}-01-01`;
      setDateFrom(from);
      setDateTo(to);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setRecentSearches(readRecentSearches(budgetId));
    setErrorMessage(null);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [isOpen, budgetId]);

  useEffect(() => {
    setQuery('');
    setResults([]);
    setActiveFilter('all');
    setSelectedMemberId('');
    setSortBy('recent');
  }, [budgetId]);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();

    if (!trimmed && !hasAdvancedFilter && activeFilter !== 'notes') {
      setResults([]);
      setSummary(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setErrorMessage(null);

    const parsedMin = minAmount.trim() ? Number.parseFloat(minAmount.replace(',', '.')) : undefined;
    const parsedMax = maxAmount.trim() ? Number.parseFloat(maxAmount.replace(',', '.')) : undefined;

    const debounceId = window.setTimeout(async () => {
      try {
        const response = await searchBudgetItems(budgetId, {
          q: trimmed,
          ...(tagFilter.trim() ? { tag: tagFilter.trim() } : {}),
          ...(dateFrom ? { dateFrom } : {}),
          ...(dateTo ? { dateTo } : {}),
          ...(parsedMin !== undefined && Number.isFinite(parsedMin) ? { minAmount: parsedMin } : {}),
          ...(parsedMax !== undefined && Number.isFinite(parsedMax) ? { maxAmount: parsedMax } : {}),
          type: activeFilter,
          limit: 50
        });
        if (!cancelled) {
          setResults(response.items);
          setSummary(response.summary ?? null);
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            error instanceof Error ? error.message : t('searchErrorFallback')
          );
          setResults([]);
          setSummary(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(debounceId);
    };
  }, [
    isOpen,
    budgetId,
    query,
    activeFilter,
    dateFrom,
    dateTo,
    minAmount,
    maxAmount,
    tagFilter,
    hasAdvancedFilter,
    t
  ]);

  const memberMap = useMemo(() => {
    return new Map(members.map((m) => [m.userId, m]));
  }, [members]);

  const filteredAndSortedResults = useMemo(() => {
    const filtered = selectedMemberId
      ? results.filter((item) => item.memberId === selectedMemberId)
      : results;
    if (sortBy === 'recent') return filtered;
    return [...filtered].sort((a, b) =>
      sortBy === 'amount_desc' ? b.amount - a.amount : a.amount - b.amount
    );
  }, [results, selectedMemberId, sortBy]);

  const effectiveSummary = useMemo<SearchBudgetSummary | null>(() => {
    if (filteredAndSortedResults.length === 0) return null;
    if (!selectedMemberId && summary && summary.count === filteredAndSortedResults.length) {
      return summary;
    }
    let expensesTotal = 0;
    let incomesTotal = 0;
    for (const item of filteredAndSortedResults) {
      if (item.kind === 'income') {
        incomesTotal += item.amount;
      } else {
        expensesTotal += item.amount;
      }
    }
    return {
      count: filteredAndSortedResults.length,
      totalAmount: Math.round((expensesTotal + incomesTotal) * 100) / 100,
      expensesTotal: Math.round(expensesTotal * 100) / 100,
      incomesTotal: Math.round(incomesTotal * 100) / 100
    };
  }, [filteredAndSortedResults, selectedMemberId, summary]);

  const groupedResults = useMemo(() => {
    const groups = new Map<string, { label: string; items: GlobalSearchItem[] }>();
    for (const item of filteredAndSortedResults) {
      const key = `${item.year}-${String(item.month).padStart(2, '0')}`;
      const monthKey = MONTH_NAME_KEYS[item.month - 1];
      const monthName = monthKey ? t(monthKey) : t('searchMonthFallback', { month: item.month });
      const label = `${monthName} ${item.year}`;
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.set(key, { label, items: [item] });
      }
    }
    return Array.from(groups.values());
  }, [filteredAndSortedResults, t]);

  if (!isOpen) return null;

  const handleSelectItem = (item: GlobalSearchItem) => {
    if (query.trim()) {
      setRecentSearches(saveRecentSearch(budgetId, query));
    }
    onSelectResult(item);
    onClose();
  };

  const isIdle = !query.trim() && !hasAdvancedFilter && activeFilter !== 'notes';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('searchDialogAria')}
      className="fixed inset-0 z-50 flex flex-col bg-[#F6F7FB] dark:bg-slate-950"
    >
      {/* En-tête épuré à 2 lignes max */}
      <div className="border-b border-slate-200/80 bg-white/95 px-4 pb-3 pt-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label={t('searchCloseAria')}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-transform active:scale-95 dark:bg-slate-800 dark:text-slate-200"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchInputPlaceholder')}
              aria-label={t('searchInputAria')}
              className="w-full rounded-2xl border border-slate-200/90 bg-slate-100/80 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-900"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('searchClearAria')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setShowAdvancedFilters((prev) => !prev)}
            aria-label={t('searchFiltersButton')}
            aria-expanded={showAdvancedFilters}
            className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
              showAdvancedFilters || hasAdvancedFilter
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            {activeFilterCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>

        {/* Ligne 2 : Onglets de type */}
        <div className="mx-auto mt-2.5 flex max-w-md gap-1.5 overflow-x-auto pb-0.5">
          {FILTER_OPTION_KEYS.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {t(option.labelKey)}
              </button>
            );
          })}
        </div>

        {/* Pilules amovibles uniquement si un filtre est actif */}
        {hasAdvancedFilter ? (
          <div className="mx-auto mt-2 flex max-w-md flex-wrap items-center gap-1.5">
            {dateFrom || dateTo ? (
              <button
                type="button"
                onClick={() => {
                  setDateFrom('');
                  setDateTo('');
                }}
                aria-label={isEn ? 'Remove date filter' : 'Retirer le filtre de date'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>
                  {dateFrom || '…'} → {dateTo || '…'}
                </span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {minAmount.trim() ? (
              <button
                type="button"
                onClick={() => setMinAmount('')}
                aria-label={isEn ? 'Remove min amount filter' : 'Retirer le montant minimum'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>≥ {minAmount} €</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {maxAmount.trim() ? (
              <button
                type="button"
                onClick={() => setMaxAmount('')}
                aria-label={isEn ? 'Remove max amount filter' : 'Retirer le montant maximum'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>≤ {maxAmount} €</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {tagFilter.trim() ? (
              <button
                type="button"
                onClick={() => setTagFilter('')}
                aria-label={isEn ? 'Remove tag filter' : 'Retirer le filtre tag'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>#{tagFilter.replace(/^#/, '')}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {selectedMemberId ? (
              <button
                type="button"
                onClick={() => setSelectedMemberId('')}
                aria-label={isEn ? 'Remove member filter' : 'Retirer le filtre membre'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>{getMemberLabel(memberMap.get(selectedMemberId))}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={resetAdvancedFilters}
              className="ml-auto text-[11px] font-semibold text-slate-500 hover:text-violet-600 dark:text-slate-400"
            >
              {isEn ? 'Clear all' : 'Tout effacer'}
            </button>
          </div>
        ) : null}

        {/* Panneau de filtres avancés structuré */}
        {showAdvancedFilters && (
          <div className="mx-auto mt-3 max-w-md space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {isEn ? 'Period' : 'Période'}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => applyPeriodPreset('month')}
                    className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
                  >
                    {t('searchPresetMonth')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPeriodPreset('3months')}
                    className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
                  >
                    {t('searchPreset3Months')}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPeriodPreset('year')}
                    className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
                  >
                    {t('searchPresetYear')}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  aria-label={t('searchDateFromAria')}
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <input
                  type="date"
                  aria-label={t('searchDateToAria')}
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {isEn ? 'Amount & Tag' : 'Montant (€) & Tag'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={t('searchMinAmountPlaceholder')}
                  aria-label={t('searchMinAmountAria')}
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={t('searchMaxAmountPlaceholder')}
                  aria-label={t('searchMaxAmountAria')}
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <input
                  type="text"
                  placeholder={t('searchTagPlaceholder')}
                  aria-label={t('searchTagAria')}
                  value={tagFilter}
                  onChange={(e) => setTagFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              {hasAdvancedFilter ? (
                <button
                  type="button"
                  onClick={resetAdvancedFilters}
                  className="text-xs font-semibold text-slate-500 hover:text-violet-600 dark:text-slate-400"
                >
                  {t('searchResetFilters')}
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => setShowAdvancedFilters(false)}
                className="rounded-xl bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
              >
                {isEn ? 'Show results' : 'Voir les résultats'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Corps principal */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto max-w-md space-y-4">
          {errorMessage ? (
            <div className="rounded-2xl bg-red-50 p-4 text-center text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
              {errorMessage}
            </div>
          ) : isLoading ? (
            <div className="space-y-2.5" aria-label={t('searchLoading')}>
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="flex animate-pulse items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card dark:bg-slate-900"
                >
                  <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-2.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/70" />
                  </div>
                  <div className="h-4 w-14 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ))}
            </div>
          ) : isIdle ? (
            /* Hub d'exploration initial */
            <div className="space-y-5">
              <div>
                <p className="mb-2.5 px-1 text-xs font-bold uppercase tracking-wide text-slate-400">
                  {isEn ? 'Quick explore' : 'Explorer en 1 tap'}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => applyPeriodPreset('month')}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-card transition-transform active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-base dark:bg-violet-950/50">
                      📅
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {t('searchPresetMonth')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMinAmount('50')}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-card transition-transform active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-base dark:bg-blue-950/50">
                      💸
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      &gt; 50 €
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMinAmount('100')}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-card transition-transform active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-base dark:bg-amber-950/50">
                      💎
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      &gt; 100 €
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPeriodPreset('3months')}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-card transition-transform active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-base dark:bg-emerald-950/50">
                      📆
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {t('searchPreset3Months')}
                    </span>
                  </button>
                </div>
              </div>

              {isSharedBudget && members.length > 0 ? (
                <div>
                  <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-slate-400">
                    {isEn ? 'By member' : 'Par membre'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {members.map((member) => (
                      <button
                        key={member.userId}
                        type="button"
                        onClick={() => setSelectedMemberId(member.userId)}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-transform active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: member.color }}
                          aria-hidden="true"
                        />
                        <span>{getMemberLabel(member)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {recentSearches.length > 0 ? (
                <div>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                      {t('searchRecentHeading')}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        clearRecentSearches(budgetId);
                        setRecentSearches([]);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>{isEn ? 'Clear' : 'Effacer'}</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : groupedResults.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center shadow-card dark:bg-slate-900">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t('searchNoResultsTitle')}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t('searchNoResultsDesc')}
              </p>
            </div>
          ) : (
            <>
              {/* Carte synthèse + tri + filtre membre */}
              {effectiveSummary && effectiveSummary.count > 0 && (
                <div className="space-y-2.5 rounded-2xl border border-violet-200/80 bg-white p-3.5 shadow-card dark:border-violet-800/50 dark:bg-slate-900">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {effectiveSummary.count > 1
                        ? t('searchResultPlural', { count: effectiveSummary.count })
                        : t('searchResultSingular', { count: effectiveSummary.count })}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#7C3AED] dark:text-violet-300">
                      {t('searchTotalLabel', { amount: formatCurrency(effectiveSummary.totalAmount) })}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {filteredAndSortedResults.length > 1 ? (
                      <div
                        role="group"
                        aria-label={isEn ? 'Sort results' : 'Trier les résultats'}
                        className="flex items-center gap-1"
                      >
                        {(
                          [
                            { id: 'recent', label: isEn ? 'Most recent' : 'Plus récent' },
                            { id: 'amount_desc', label: isEn ? 'Amount ↓' : 'Montant ↓' },
                            { id: 'amount_asc', label: isEn ? 'Amount ↑' : 'Montant ↑' }
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={sortBy === opt.id}
                            onClick={() => setSortBy(opt.id)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              sortBy === opt.id
                                ? 'bg-[#7C3AED] text-white'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    ) : null}

                    {isSharedBudget && members.length > 0 ? (
                      <div
                        role="group"
                        aria-label={isEn ? 'Filter by member' : 'Filtrer par membre'}
                        className="flex items-center gap-1"
                      >
                        {members.map((member) => {
                          const isSelected = selectedMemberId === member.userId;
                          return (
                            <button
                              key={member.userId}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                setSelectedMemberId((prev) =>
                                  prev === member.userId ? '' : member.userId
                                )
                              }
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                                isSelected
                                  ? 'bg-violet-600 text-white'
                                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: member.color }}
                                aria-hidden="true"
                              />
                              <span>{getMemberLabel(member)}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              )}

              {groupedResults.map((group) => (
                <section key={group.label} className="space-y-1.5">
                  <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    {group.label}
                  </h3>
                  <div className="space-y-1.5">
                    {group.items.map((item) => {
                      const member = item.memberId ? memberMap.get(item.memberId) : undefined;
                      const formattedDate = new Date(item.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      });
                      return (
                        <button
                          key={`${item.kind}-${item.id}`}
                          type="button"
                          onClick={() => handleSelectItem(item)}
                          className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-card transition-transform active:scale-[0.99] dark:border-slate-800 dark:bg-slate-900"
                        >
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                            style={{ borderColor: item.envelopeColor }}
                            aria-hidden="true"
                          >
                            {item.envelopeIcon}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                                {highlightMatch(item.title, query)}
                              </p>
                              {isSharedBudget && member ? (
                                <span
                                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                                  style={{ backgroundColor: member.color }}
                                  title={getMemberLabel(member)}
                                >
                                  {getMemberLabel(member).charAt(0).toUpperCase()}
                                </span>
                              ) : null}
                            </div>
                            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                              {item.envelopeName} · {formattedDate}
                            </p>
                            {item.notes ? (
                              <p className="mt-0.5 truncate text-[11px] italic text-slate-400 dark:text-slate-500">
                                « {highlightMatch(item.notes, query)} »
                              </p>
                            ) : null}
                            {item.tags && item.tags.length > 0 ? (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="inline-flex items-center rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>
                          <span
                            className={`shrink-0 text-sm font-bold tabular-nums ${
                              item.kind === 'income'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {item.kind === 'income' ? '+' : ''}
                            {formatCurrency(item.amount)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
