import { Check, Copy, Pencil, Plus, RotateCcw, StickyNote, Trash2, X } from 'lucide-react';
import { useRef, useState, type TouchEvent } from 'react';
import { Button } from '../../components/ui/Button';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { useGestureHint } from '../../hooks/useGestureHint';
import { useTranslation } from '../../i18n';
import type { BudgetMember, TransactionItem } from '../../types/budget.types';
import { formatCurrency, formatFullDate } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

export interface TransactionHistoryProps {
  transactions: TransactionItem[];
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isDeleting?: boolean;
  isDuplicating?: boolean;
  onAddTransaction?: () => void;
  onEditTransaction: (transaction: TransactionItem) => void;
  onDuplicateTransaction?: (transaction: TransactionItem) => Promise<void> | void;
  onDeleteTransaction: (transactionId: string) => Promise<void> | void;
}

/**
 * Liste chronologique des dépenses et remboursements enregistrés dans une enveloppe,
 * avec pastille membre en budget partagé, notes, tap pour éditer et suppression sécurisée.
 */
export function TransactionHistory({
  transactions,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isDeleting = false,
  isDuplicating = false,
  onAddTransaction,
  onEditTransaction,
  onDuplicateTransaction,
  onDeleteTransaction
}: TransactionHistoryProps) {
  const { t } = useTranslation('transactionsDomain');
  const shouldPeekSwipe = useGestureHint('swipe_transaction_left', transactions.length > 0);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [swipingId, setSwipingId] = useState<string | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const touchStartRef = useRef<{
    id: string;
    x: number;
    y: number;
    axis: 'x' | 'y' | null;
  } | null>(null);
  const didSwipeRef = useRef(false);

  const SWIPE_THRESHOLD = 48;
  const MAX_SWIPE = 104;

  const handleTouchStart = (txId: string) => (event: TouchEvent<HTMLLIElement>) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { id: txId, x: touch.clientX, y: touch.clientY, axis: null };
    didSwipeRef.current = false;
    setSwipingId(txId);
    setSwipeOffset(0);
  };

  const handleTouchMove = (txId: string) => (event: TouchEvent<HTMLLIElement>) => {
    const start = touchStartRef.current;
    if (!start || start.id !== txId || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (start.axis === null && Math.max(Math.abs(dx), Math.abs(dy)) > 8) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (start.axis === 'x') {
      if (dx < 0) {
        setSwipeOffset(Math.max(-MAX_SWIPE, dx));
      } else if (dx > 0 && selectedId === txId) {
        setSwipeOffset(Math.min(MAX_SWIPE / 2, dx));
      }
    }
  };

  const handleTouchEnd = (txId: string) => () => {
    const start = touchStartRef.current;
    if (start && start.id === txId) {
      if (swipeOffset <= -SWIPE_THRESHOLD) {
        didSwipeRef.current = true;
        triggerHaptic('light');
        setSelectedId(txId);
        setConfirmingId(null);
      } else if (swipeOffset >= SWIPE_THRESHOLD / 2 && selectedId === txId) {
        didSwipeRef.current = true;
        setSelectedId(null);
        setConfirmingId(null);
      }
    }
    touchStartRef.current = null;
    setSwipingId(null);
    setSwipeOffset(0);
  };

  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center dark:border-slate-700 dark:bg-slate-800/50">
        <EmptyStateIllustration variant="envelopes" className="mx-auto mb-3 h-20 w-24" />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {t('emptyTransactionsTitle')}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {t('emptyTransactionsHint')}
        </p>
        {onAddTransaction ? (
          <div className="mt-4 flex justify-center">
            <Button type="button" onClick={onAddTransaction} className="gap-1.5 px-4 py-2 text-xs">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Ajouter une dépense
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <ul className="space-y-2" aria-label={t('envelopeHistoryAria')}>
      {transactions.map((tx, index) => {
        const payerIndex = members.findIndex((member) => member.userId === tx.paidByUserId);
        const payerMember = payerIndex >= 0 ? members[payerIndex] : undefined;
        const payerLabel =
          tx.paidByUserId === currentUserId
            ? t('meLabel')
            : payerIndex >= 0
              ? t('memberNumber', { index: payerIndex + 1 })
              : null;
        const isConfirming = confirmingId === tx.id;
        const isSelected = selectedId === tx.id;
        const isRefund = tx.type === 'income';
        const isRowSwiping = swipingId === tx.id;
        const rowOffset = isRowSwiping ? swipeOffset : 0;
        const isPeeking = index === 0 && shouldPeekSwipe && rowOffset === 0;

        return (
          <li
            key={tx.id}
            onTouchStart={handleTouchStart(tx.id)}
            onTouchMove={handleTouchMove(tx.id)}
            onTouchEnd={handleTouchEnd(tx.id)}
            onTouchCancel={handleTouchEnd(tx.id)}
            className="relative overflow-hidden rounded-2xl"
          >
            {(rowOffset < 0 || isPeeking) && (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-end gap-2 bg-gradient-to-l from-rose-500 via-rose-500 to-violet-600 pr-4 text-white"
              >
                <Pencil className="h-4 w-4 opacity-90" />
                <Trash2 className="h-4 w-4" />
              </div>
            )}

            <div
              style={{
                transform: rowOffset !== 0 ? `translateX(${rowOffset}px)` : undefined
              }}
              className={`relative flex flex-col rounded-2xl border border-slate-100 bg-white px-3 py-2 shadow-card dark:border-slate-800 dark:bg-slate-900 ${
                isRowSwiping ? '' : 'transition-transform duration-200 ease-out'
              } ${isPeeking ? 'animate-eparnio-peek-left' : ''}`}
            >
            <button
              type="button"
              onClick={() => {
                if (didSwipeRef.current) {
                  didSwipeRef.current = false;
                  return;
                }
                setSelectedId(isSelected ? null : tx.id);
                setConfirmingId(null);
              }}
              aria-expanded={isSelected}
              className="flex min-h-11 w-full min-w-0 items-center justify-between gap-2 text-left"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {tx.label}
                  </p>
                  {isRefund ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      {t('refundOption')}
                    </span>
                  ) : null}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{formatFullDate(tx.date)}</span>
                  {isSharedBudget && payerLabel ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: payerMember?.color ?? '#7C3AED' }}
                        aria-hidden="true"
                      />
                      {payerLabel}
                    </span>
                  ) : null}
                </div>
                {tx.splitGroupId ? (
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                    {t('splitTicketBadge')}
                  </span>
                ) : null}
                {tx.reimbursementStatus === 'expected' || tx.reimbursementStatus === 'partial' ? (
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                    <span>⏳</span>
                    <span className="privacy-amount tabular-nums">
                      {formatCurrency(
                        Math.max(
                          0,
                          (tx.reimbursementExpectedAmount ?? tx.amount) - (tx.reimbursedAmount ?? 0)
                        )
                      )}
                    </span>
                    {tx.reimbursementFrom ? <span>· {tx.reimbursementFrom}</span> : null}
                  </span>
                ) : tx.reimbursementStatus === 'reimbursed' ? (
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    ✓ Remboursé
                  </span>
                ) : null}
                {tx.notes ? (
                  <p className="mt-1 flex items-start gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <StickyNote
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-2">{tx.notes}</span>
                  </p>
                ) : null}
              </div>

              <span
                className={`shrink-0 text-sm font-bold tabular-nums ${
                  isRefund
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-900 dark:text-slate-50'
                }`}
              >
                {isRefund ? `+${formatCurrency(tx.amount)}` : `-${formatCurrency(tx.amount)}`}
              </span>
            </button>

            {isSelected && !isConfirming && (
              <div
                data-testid={`tx-actions-${tx.id}`}
                className="mt-2 flex items-center justify-end gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800"
              >
                {onDuplicateTransaction ? (
                  <button
                    type="button"
                    disabled={isDuplicating}
                    onClick={async () => {
                      triggerHaptic('light');
                      await onDuplicateTransaction(tx);
                      setSelectedId(null);
                    }}
                    aria-label={t('duplicateItemAria', { label: tx.label })}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-violet-50 text-eparnio-violet hover:bg-violet-100 disabled:opacity-50 dark:bg-violet-950/50 dark:text-violet-300 dark:hover:bg-violet-900/60"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => onEditTransaction(tx)}
                  aria-label={t('editItemAria', { label: tx.label })}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingId(tx.id)}
                  aria-label={t('deleteItemAria', { label: tx.label })}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-900/50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {isConfirming && (
              <div className="mt-2 flex items-center justify-end gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={async () => {
                    await onDeleteTransaction(tx.id);
                    setConfirmingId(null);
                    setSelectedId(null);
                  }}
                  aria-label={t('confirmDeleteItemAria', { label: tx.label })}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-red-600 text-white hover:bg-red-700"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setConfirmingId(null)}
                  aria-label={t('cancelDeleteItemAria', { label: tx.label })}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
