import { CalendarClock, CheckCheck, ListFilter, Repeat } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { CheckableListCard } from '../../components/ui/CheckableListCard';
import { ListFilterBar } from '../../components/ui/ListFilterBar';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { translate } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import { formatCurrency, toDateInputValue } from '../../utils/format';
import { FixedChargesBulkCheckSheet } from './fixed-charges/FixedChargesBulkCheckSheet';
import { FixedChargesEmptyState } from './fixed-charges/FixedChargesEmptyState';
import { FixedChargesScheduleView } from './fixed-charges/FixedChargesScheduleView';
import {
  type ChargeFilter,
  FixedChargesSummaryCard
} from './fixed-charges/FixedChargesSummaryCard';
import {
  buildReorderedIds,
  SectionManageHeader,
  sortEnvelopesByOrder
} from './SectionManageHeader';
import { SubscriptionsSummaryCard } from './SubscriptionsSummaryCard';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export interface FixedChargeQuickPreset {
  name: string;
  icon: string;
  color: string;
  isRecurring: boolean;
}

export interface FixedChargesListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  activeBalance?: number;
  onAddFixedCharge: () => void;
  onAddFixedChargePreset?: (preset: FixedChargeQuickPreset) => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onBulkTogglePaid?: (envelopeIds: string[], isPaid: boolean) => Promise<void> | void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteFixedCharge: (item: EnvelopeItem) => void;
  onSyncRecurring?: () => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Dépenses » (Dépenses fixes) :
 * Jauge circulaire « Reste à dépenser » = `remainingToLive`,
 * détail « Tout voir ▶ » et historique pointable en 1 tap.
 */
export function FixedChargesList({
  items,
  summary,
  activeBalance,
  onAddFixedCharge,
  onAddFixedChargePreset,
  onEditFixedCharge,
  onTogglePaid,
  onBulkTogglePaid,
  onReorder,
  onDeleteFixedCharge,
  onSyncRecurring,
  zeroBasedActions
}: FixedChargesListProps) {
  const [isManageMode, setIsManageMode] = useState(false);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [filter, setFilter] = useState<ChargeFilter>('all');
  const [viewMode, setViewMode] = useState<'list' | 'schedule' | 'subscriptions'>('list');
  const [includePaidInSchedule, setIncludePaidInSchedule] = useState(false);
  const [isBulkSheetOpen, setIsBulkSheetOpen] = useState(false);
  const [selectedBulkIds, setSelectedBulkIds] = useState<string[]>([]);
  const [isBulkSubmitting, setIsBulkSubmitting] = useState(false);
  const [lastBulkUndoIds, setLastBulkUndoIds] = useState<string[] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'order' | 'amount_desc' | 'amount_asc'>('order');

  useEffect(() => {
    if (!lastBulkUndoIds) return;
    const timer = window.setTimeout(() => setLastBulkUndoIds(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lastBulkUndoIds]);

  const sortedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);

  const dueUnpaidItems = useMemo(() => {
    const todayStr = toDateInputValue(new Date().toISOString());
    return sortedItems.filter((item) => !item.isPaid && toDateInputValue(item.date) <= todayStr);
  }, [sortedItems]);

  const dueUnpaidTotal = useMemo(
    () => dueUnpaidItems.reduce((sum, item) => sum + item.allocatedAmount, 0),
    [dueUnpaidItems]
  );

  const selectedBulkTotal = useMemo(() => {
    const idSet = new Set(selectedBulkIds);
    return dueUnpaidItems
      .filter((item) => idSet.has(item.id))
      .reduce((sum, item) => sum + item.allocatedAmount, 0);
  }, [dueUnpaidItems, selectedBulkIds]);

  const openBulkSheet = () => {
    setSelectedBulkIds(dueUnpaidItems.map((item) => item.id));
    setIsBulkSheetOpen(true);
  };

  const handleToggleBulkSelect = (id: string) => {
    setSelectedBulkIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleConfirmBulkPaid = async () => {
    if (!onBulkTogglePaid || selectedBulkIds.length === 0) return;
    setIsBulkSubmitting(true);
    try {
      const idsToMark = [...selectedBulkIds];
      await onBulkTogglePaid(idsToMark, true);
      setIsBulkSheetOpen(false);
      setLastBulkUndoIds(idsToMark);
    } finally {
      setIsBulkSubmitting(false);
    }
  };

  const handleUndoBulkPaid = async () => {
    if (!onBulkTogglePaid || !lastBulkUndoIds?.length) return;
    const idsToRevert = [...lastBulkUndoIds];
    setLastBulkUndoIds(null);
    await onBulkTogglePaid(idsToRevert, false);
  };

  const paidTotal = useMemo(
    () =>
      sortedItems
        .filter((item) => item.isPaid)
        .reduce((acc, item) => acc + item.allocatedAmount, 0),
    [sortedItems]
  );

  const upcomingTotal = useMemo(
    () =>
      sortedItems
        .filter((item) => !item.isPaid)
        .reduce((acc, item) => acc + item.allocatedAmount, 0),
    [sortedItems]
  );

  const visibleItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = sortedItems.filter((item) => {
      if (viewMode === 'subscriptions' && !item.isSubscription) return false;
      if (filter === 'upcoming' && item.isPaid) return false;
      if (filter === 'paid' && !item.isPaid) return false;
      if (query && !item.name.toLowerCase().includes(query)) return false;
      return true;
    });
    if (sortBy === 'amount_desc') {
      return [...filtered].sort((a, b) => b.allocatedAmount - a.allocatedAmount);
    }
    if (sortBy === 'amount_asc') {
      return [...filtered].sort((a, b) => a.allocatedAmount - b.allocatedAmount);
    }
    return filtered;
  }, [filter, searchQuery, sortBy, sortedItems, viewMode]);

  const filteredTotal = useMemo(
    () => visibleItems.reduce((acc, item) => acc + item.allocatedAmount, 0),
    [visibleItems]
  );

  const paidCount = useMemo(() => sortedItems.filter((item) => item.isPaid).length, [sortedItems]);
  const subscriptionsCount = useMemo(
    () => sortedItems.filter((item) => Boolean(item.isSubscription)).length,
    [sortedItems]
  );

  const sortedIds = useMemo(() => sortedItems.map((item) => item.id), [sortedItems]);
  const canDragReorder = isManageMode && filter === 'all' && sortedItems.length >= 2;
  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sortedIds,
    onReorder,
    disabled: !canDragReorder,
    axis: 'y'
  });

  const handleMove = (index: number, direction: -1 | 1) => {
    const orderedIds = buildReorderedIds(sortedItems, index, direction);
    if (orderedIds) {
      onReorder(orderedIds);
    }
  };

  return (
    <div className="space-y-4">
      <FixedChargesSummaryCard
        summary={summary}
        activeBalance={activeBalance}
        paidTotal={paidTotal}
        upcomingTotal={upcomingTotal}
        isBreakdownOpen={isBreakdownOpen}
        onToggleBreakdown={() => setIsBreakdownOpen((previous) => !previous)}
        filter={filter}
        onFilterChange={setFilter}
      />

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={translate('common.a11y.fixedChargesHistory')} className="space-y-2.5">
        {onSyncRecurring && (sortedItems.length === 0 || isManageMode) ? (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => void onSyncRecurring()}
              className="min-h-11 rounded-full bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/60"
            >
              Reconduire le mois précédent
            </button>
          </div>
        ) : null}
        <SectionManageHeader
          title="Historique des dépenses fixes"
          count={sortedItems.length}
          isManageMode={isManageMode}
          manageButtonLabel="Gérer l’ordre et supprimer des dépenses fixes"
          onToggleManageMode={() => setIsManageMode((previous) => !previous)}
        />

        {onBulkTogglePaid && dueUnpaidItems.length >= 2 && (
          <button
            type="button"
            onClick={openBulkSheet}
            className="flex w-full min-h-11 items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
          >
            <CheckCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Pointer {dueUnpaidItems.length} charges échues ({formatCurrency(dueUnpaidTotal)})
            </span>
          </button>
        )}

        {lastBulkUndoIds && lastBulkUndoIds.length > 0 && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <span>{lastBulkUndoIds.length} charges pointées comme payées.</span>
            <button
              type="button"
              onClick={() => void handleUndoBulkPaid()}
              className="rounded-lg bg-white/15 px-2.5 py-1 font-semibold text-white hover:bg-white/25"
            >
              Annuler
            </button>
          </div>
        )}

        {sortedItems.length > 0 && (
          <div
            role="tablist"
            aria-label={translate('common.a11y.fixedChargesViewMode')}
            className="flex items-center gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/90"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'list'}
              onClick={() => setViewMode('list')}
              className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-900 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Liste</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'schedule'}
              onClick={() => setViewMode('schedule')}
              className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                viewMode === 'schedule'
                  ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-900 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Échéancier</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'subscriptions'}
              onClick={() => setViewMode('subscriptions')}
              className={`inline-flex min-h-11 flex-[1.35] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                viewMode === 'subscriptions'
                  ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-900 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <Repeat className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Abonnements</span>
              {subscriptionsCount > 0 ? (
                <span className="rounded-full bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                  {subscriptionsCount}
                </span>
              ) : null}
            </button>
          </div>
        )}

        {sortedItems.length > 0 && viewMode === 'subscriptions' ? (
          <SubscriptionsSummaryCard
            fixedCharges={sortedItems}
            plannedIncome={summary.plannedIncome}
          />
        ) : null}

        {sortedItems.length > 0 && viewMode === 'list' ? (
          <ListFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Rechercher une dépense fixe…"
            sortOptions={[
              { value: 'order', label: 'Ordre' },
              { value: 'amount_desc', label: 'Montant ↓' },
              { value: 'amount_asc', label: 'Montant ↑' }
            ]}
            sortBy={sortBy}
            onSortChange={(val) => setSortBy(val as 'order' | 'amount_desc' | 'amount_asc')}
            isFilterActive={Boolean(searchQuery.trim() || filter !== 'all' || sortBy !== 'order')}
            resultCount={visibleItems.length}
            resultTotalFormatted={formatCurrency(filteredTotal)}
            onReset={() => {
              setSearchQuery('');
              setFilter('all');
              setSortBy('order');
            }}
          />
        ) : null}

        {sortedItems.length === 0 ? (
          <FixedChargesEmptyState
            onAddFixedCharge={onAddFixedCharge}
            onAddFixedChargePreset={onAddFixedChargePreset}
          />
        ) : viewMode === 'schedule' ? (
          <FixedChargesScheduleView
            sortedItems={sortedItems}
            searchQuery={searchQuery}
            paidCount={paidCount}
            includePaidInSchedule={includePaidInSchedule}
            onToggleIncludePaid={() => setIncludePaidInSchedule((prev) => !prev)}
            onShowPaid={() => setIncludePaidInSchedule(true)}
            onEditFixedCharge={onEditFixedCharge}
            onTogglePaid={onTogglePaid}
          />
        ) : visibleItems.length === 0 ? (
          <Card className="text-center">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Aucune dépense fixe dans ce filtre.
            </p>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {visibleItems.map((item) => {
              const sortedIndex = sortedItems.findIndex((candidate) => candidate.id === item.id);
              return (
                <CheckableListCard
                  key={item.id}
                  item={item}
                  isManageMode={isManageMode && filter === 'all'}
                  canMoveUp={sortedIndex > 0}
                  canMoveDown={sortedIndex < sortedItems.length - 1}
                  onEdit={onEditFixedCharge}
                  onTogglePaid={onTogglePaid}
                  onMoveUp={() => handleMove(sortedIndex, -1)}
                  onMoveDown={() => handleMove(sortedIndex, 1)}
                  onDelete={onDeleteFixedCharge}
                  dragHandleProps={canDragReorder ? getHandleProps(item.id) : undefined}
                  itemRef={registerItemRef(item.id)}
                  isDragging={draggingId === item.id}
                  isDropTarget={overId === item.id && draggingId !== null && draggingId !== item.id}
                  dragOffsetY={draggingId === item.id ? dragOffset.y : 0}
                />
              );
            })}
          </div>
        )}
      </section>

      <FixedChargesBulkCheckSheet
        isOpen={isBulkSheetOpen}
        onClose={() => setIsBulkSheetOpen(false)}
        dueUnpaidItems={dueUnpaidItems}
        selectedBulkIds={selectedBulkIds}
        selectedBulkTotal={selectedBulkTotal}
        activeBalance={activeBalance}
        isBulkSubmitting={isBulkSubmitting}
        onToggleSelectId={handleToggleBulkSelect}
        onConfirm={() => void handleConfirmBulkPaid()}
      />
    </div>
  );
}
