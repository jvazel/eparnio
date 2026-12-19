import { ArrowLeft, Settings } from 'lucide-react';
import { lazy, Suspense, useMemo, useState } from 'react';
import { BottomNav, type TabId } from '../../components/layout/BottomNav';
import {
  QuickAddButton,
  type QuickAddRadialAction
} from '../../components/layout/QuickAddButton';
import type { NavBadgesMap } from '../../utils/navBadges';
import { Card } from '../../components/ui/Card';
import { ListFilterBar } from '../../components/ui/ListFilterBar';
import { RingGauge } from '../../components/ui/RingGauge';
import { useTranslation } from '../../i18n';
import type {
  EnvelopeHistoryResponse,
  EnvelopePaceComparisonResponse
} from '../../services/envelope.service';
import type { BudgetMember, EnvelopeItem, TransactionItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { EnvelopeSettingsSheet } from './EnvelopeSettingsSheet';
import { EnvelopeTrendCard } from './EnvelopeTrendCard';
import { TransactionHistory } from './TransactionHistory';

const CoverOverspendSheet = lazy(() =>
  import('../budget/CoverOverspendSheet').then((m) => ({ default: m.CoverOverspendSheet }))
);

export interface EnvelopeDetailPageProps {
  envelope: EnvelopeItem;
  allEnvelopes: EnvelopeItem[];
  transactions: TransactionItem[];
  paceComparison?: EnvelopePaceComparisonResponse | null;
  history?: EnvelopeHistoryResponse | null;
  historyMonths?: 6 | 12;
  onChangeHistoryMonths?: (months: 6 | 12) => void;
  members: BudgetMember[];
  currentUserId: string;
  isSharedBudget: boolean;
  isLoadingTransactions?: boolean;
  isRebalancing?: boolean;
  isDeletingEnvelope?: boolean;
  deletingTransactionId?: string | null;
  isDuplicatingTransaction?: boolean;
  onBack: () => void;
  onAddExpense: () => void;
  onEditExpense: (transaction: TransactionItem) => void;
  onDuplicateExpense?: (transaction: TransactionItem) => Promise<void> | void;
  onDeleteExpense: (transactionId: string) => Promise<void> | void;
  onEditEnvelope: (envelope: EnvelopeItem) => void;
  onRebalanceEnvelope: (
    sourceEnvelopeId: string,
    targetEnvelopeId: string,
    amount: number
  ) => Promise<void> | void;
  onCoverOverspend?: (
    transfers: Array<{ sourceEnvelopeId: string; amount: number }>
  ) => Promise<void>;
  onTransferToSavings?: (envelope: EnvelopeItem) => void;
  onCoverFromSavings?: (envelope: EnvelopeItem, deficit: number) => void;
  onDeleteEnvelope: (envelopeId: string) => Promise<void> | void;
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
  navBadges?: NavBadgesMap;
  fabRadialActions?: QuickAddRadialAction[];
}

/**
 * Page dédiée au détail d'une enveloppe variable (vue plein écran contrôlée par état).
 */
export function EnvelopeDetailPage({
  envelope,
  allEnvelopes,
  transactions,
  paceComparison = null,
  history = null,
  historyMonths = 6,
  onChangeHistoryMonths,
  members,
  currentUserId,
  isSharedBudget,
  isRebalancing = false,
  isDeletingEnvelope = false,
  deletingTransactionId = null,
  isDuplicatingTransaction = false,
  onBack,
  onAddExpense,
  onEditExpense,
  onDuplicateExpense,
  onDeleteExpense,
  onEditEnvelope,
  onRebalanceEnvelope,
  onCoverOverspend,
  onTransferToSavings,
  onCoverFromSavings,
  onDeleteEnvelope,
  activeTab = 'enveloppes',
  onTabChange,
  navBadges,
  fabRadialActions
}: EnvelopeDetailPageProps) {
  const { t } = useTranslation('transactionsDomain');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCoverSheetOpen, setIsCoverSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc'>(
    'date_desc'
  );
  const [memberFilter, setMemberFilter] = useState<string>('all');

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = transactions.filter((tx) => {
      if (isSharedBudget && memberFilter !== 'all' && tx.paidByUserId !== memberFilter) {
        return false;
      }
      if (
        query &&
        !tx.label.toLowerCase().includes(query) &&
        !(tx.notes ?? '').toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'date_asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'amount_desc') return b.amount - a.amount;
      if (sortBy === 'amount_asc') return a.amount - b.amount;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [isSharedBudget, memberFilter, searchQuery, sortBy, transactions]);

  const filteredTotal = useMemo(
    () =>
      Math.round(
        filteredTransactions.reduce(
          (acc, tx) =>
            tx.type === 'income'
              ? acc - tx.amount
              : acc + Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)),
          0
        ) * 100
      ) / 100,
    [filteredTransactions]
  );

  const allocated = envelope.allocatedAmount;
  const rollover = envelope.rolloverAmount ?? 0;
  const available = Number((allocated + rollover).toFixed(2));
  const spent = envelope.spentOrPaidAmount;
  const remaining = Number((available - spent).toFixed(2));
  const isOver = remaining < 0;
  const accentColor = isOver ? '#EF4444' : envelope.color;

  const otherEnvelopes = allEnvelopes.filter((item) => item.id !== envelope.id);

  return (
    <div className="animate-eparnio-page-push mx-auto flex min-h-dvh w-full max-w-md flex-col bg-eparnio-bg pb-24 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 bg-eparnio-bg/85 px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md dark:bg-slate-950/85">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('backToEnvelopesAria')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <h1
          className="flex min-w-0 items-center gap-2 truncate px-2 text-lg font-bold"
          style={{ color: accentColor }}
        >
          <span aria-hidden="true" className="text-xl">
            {envelope.icon}
          </span>
          <span className="truncate">{envelope.name}</span>
        </h1>

        <button
          type="button"
          onClick={() => setIsSettingsOpen(true)}
          aria-label={t('envelopeSettingsAria')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <Settings className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <main className="flex-1 space-y-5 px-4 pt-2">
        <Card className="p-5">
          <p className="text-center text-sm font-semibold text-slate-700 dark:text-slate-200">
            {t('remainingInEnvelopeHeading')}
          </p>

          <div className="mt-3 flex justify-center">
            <RingGauge
              value={spent}
              max={available > 0 ? available : 1}
              label={t('spentLabel')}
              size={172}
              strokeWidth={15}
              accentColor={spent < 0 ? '#10B981' : isOver ? '#EF4444' : undefined}
            />
          </div>

          {paceComparison?.hasComparison ? (
            <div className="mt-3 flex justify-center">
              <span
                data-testid="envelope-pace-badge"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  paceComparison.delta < 0
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : paceComparison.delta > 0
                      ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span aria-hidden="true">
                  {paceComparison.delta < 0 ? '📉' : paceComparison.delta > 0 ? '📈' : '⚖️'}
                </span>
                {paceComparison.delta === 0 ? (
                  <span>
                    {paceComparison.isFullPeriod
                      ? t('paceSameFullPeriod')
                      : t('paceSameAtDay', { day: paceComparison.dayOffset })}
                  </span>
                ) : (
                  <>
                    <span className="privacy-amount tabular-nums">
                      {paceComparison.delta > 0 ? '+' : '−'}
                      {formatCurrency(Math.abs(paceComparison.delta))}
                    </span>
                    <span>
                      {paceComparison.isFullPeriod
                        ? t('paceVsPreviousFullPeriod')
                        : t('paceVsPreviousAtDay', { day: paceComparison.dayOffset })}
                    </span>
                  </>
                )}
              </span>
            </div>
          ) : null}

          {isOver && onCoverOverspend && (
            <div className="mt-4 rounded-2xl border border-rose-200/80 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  {t('overspendAmount', { amount: formatCurrency(Math.abs(available - spent)) })}
                </p>
                <button
                  type="button"
                  onClick={() => setIsCoverSheetOpen(true)}
                  className="shrink-0 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition active:scale-95"
                >
                  {t('coverOverspendButton')}
                </button>
              </div>
            </div>
          )}

          <div className="mt-4">
            <p className="text-center text-sm font-semibold text-slate-700 dark:text-slate-200">
              {t('detailHeading')}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3 text-center">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('goalLabel')}
                </p>
                <p
                  className="mt-0.5 text-sm font-bold tabular-nums"
                  style={{ color: accentColor }}
                >
                  {formatCurrency(allocated)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('remainingLabel')}
                </p>
                <p
                  className="mt-0.5 text-sm font-bold tabular-nums"
                  style={{ color: accentColor }}
                >
                  {formatCurrency(remaining)}
                </p>
              </div>
            </div>
            {rollover !== 0 ? (
              <p className="mt-2.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
                {t('rolloverBreakdown', {
                  allocated: formatCurrency(allocated),
                  rolloverSigned:
                    rollover > 0
                      ? `+ ${formatCurrency(rollover)}`
                      : `− ${formatCurrency(Math.abs(rollover))}`,
                  spent: formatCurrency(spent)
                })}
              </p>
            ) : null}
          </div>
        </Card>

        <EnvelopeTrendCard
          history={history}
          months={historyMonths}
          onChangeMonths={onChangeHistoryMonths}
          accentColor={accentColor}
        />

        <section className="space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            {t('expenseHistoryHeading')}
          </h2>
          {transactions.length > 0 ? (
            <ListFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder={t('searchExpensePlaceholder')}
              sortOptions={[
                { value: 'date_desc', label: t('sortNewest') },
                { value: 'date_asc', label: t('sortOldest') },
                { value: 'amount_desc', label: t('sortAmountDesc') },
                { value: 'amount_asc', label: t('sortAmountAsc') }
              ]}
              sortBy={sortBy}
              onSortChange={(val) =>
                setSortBy(val as 'date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc')
              }
              filterPills={
                isSharedBudget
                  ? [
                      { value: 'all', label: t('filterAll') },
                      ...members.map((m) => ({
                        value: m.userId,
                        label: `${m.avatarEmoji} ${m.displayName}`
                      }))
                    ]
                  : undefined
              }
              filterValue={memberFilter}
              onFilterChange={setMemberFilter}
              isFilterActive={Boolean(
                searchQuery.trim() || memberFilter !== 'all' || sortBy !== 'date_desc'
              )}
              resultCount={filteredTransactions.length}
              resultTotalFormatted={formatCurrency(filteredTotal)}
              onReset={() => {
                setSearchQuery('');
                setMemberFilter('all');
                setSortBy('date_desc');
              }}
            />
          ) : null}
          <TransactionHistory
            transactions={filteredTransactions}
            members={members}
            currentUserId={currentUserId}
            isSharedBudget={isSharedBudget}
            isDeleting={Boolean(deletingTransactionId)}
            isDuplicating={isDuplicatingTransaction}
            onAddTransaction={transactions.length === 0 ? onAddExpense : undefined}
            onEditTransaction={onEditExpense}
            onDuplicateTransaction={onDuplicateExpense}
            onDeleteTransaction={onDeleteExpense}
          />
        </section>
      </main>

      {onTabChange ? (
        <BottomNav
          activeTab={activeTab}
          onChange={onTabChange}
          badges={navBadges}
          actionSlot={
            <QuickAddButton
              variant="docked"
              onClick={onAddExpense}
              ariaLabel={t('addExpenseInEnvelopeAria', { name: envelope.name })}
              radialActions={fabRadialActions}
            />
          }
        />
      ) : (
        <div className="fixed bottom-6 right-5 z-30">
          <QuickAddButton
            onClick={onAddExpense}
            ariaLabel={t('addExpenseInEnvelopeAria', { name: envelope.name })}
          />
        </div>
      )}

      <EnvelopeSettingsSheet
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        envelope={envelope}
        otherEnvelopes={otherEnvelopes}
        allocated={allocated}
        remaining={remaining}
        isRebalancing={isRebalancing}
        isDeletingEnvelope={isDeletingEnvelope}
        onEditEnvelope={onEditEnvelope}
        onRebalanceEnvelope={onRebalanceEnvelope}
        onTransferToSavings={onTransferToSavings}
        onDeleteEnvelope={onDeleteEnvelope}
      />

      {onCoverOverspend && isCoverSheetOpen && (
        <Suspense fallback={null}>
          <CoverOverspendSheet
            isOpen={isCoverSheetOpen}
            onClose={() => setIsCoverSheetOpen(false)}
            targetEnvelope={envelope}
            allEnvelopes={allEnvelopes}
            onConfirmTransfer={onCoverOverspend}
            onCoverFromSavings={
              onCoverFromSavings
                ? (env, deficit) => {
                    setIsCoverSheetOpen(false);
                    onCoverFromSavings(env, deficit);
                  }
                : undefined
            }
          />
        </Suspense>
      )}
    </div>
  );
}
