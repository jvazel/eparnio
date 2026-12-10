import { ArrowDownLeft, Pencil, RefreshCw, StickyNote, Trash2 } from 'lucide-react';
import { translate } from '../../i18n';
import type {
  BudgetMember,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { formatCurrency, formatFullDate } from '../../utils/format';

export interface SavingsGoalMovementsListProps {
  accordionId: string;
  goal: SavingsGoalItem;
  contributions: EnvelopeItem[];
  withdrawals: SavingsWithdrawalItem[];
  memberMap: Map<string, { member: BudgetMember; index: number }>;
  currentUserId?: string;
  isSharedBudget: boolean;
  isBusy: boolean;
  confirmingContribId: string | null;
  onSetConfirmingContribId: (id: string | null) => void;
  onEditContribution: (goal: SavingsGoalItem, contribution: EnvelopeItem) => void;
  onConfirmDeleteContribution: (envelopeId: string) => void;
  confirmingWithdrawalId: string | null;
  onSetConfirmingWithdrawalId: (id: string | null) => void;
  onEditWithdrawal?: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onConfirmDeleteWithdrawal: (withdrawalId: string) => void;
  hasDeleteWithdrawal: boolean;
}

export function SavingsGoalMovementsList({
  accordionId,
  goal,
  contributions,
  withdrawals,
  memberMap,
  currentUserId,
  isSharedBudget,
  isBusy,
  confirmingContribId,
  onSetConfirmingContribId,
  onEditContribution,
  onConfirmDeleteContribution,
  confirmingWithdrawalId,
  onSetConfirmingWithdrawalId,
  onEditWithdrawal,
  onConfirmDeleteWithdrawal,
  hasDeleteWithdrawal
}: SavingsGoalMovementsListProps) {
  return (
    <div
      id={accordionId}
      className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800"
    >
      {contributions.length === 0 && withdrawals.length === 0 ? (
        <p className="py-1 text-center text-xs text-slate-400 dark:text-slate-500">
          Aucun versement pour cet objectif ce mois-ci.
        </p>
      ) : (
        <>
          {contributions.map((contribution) => {
            const memberMeta = contribution.memberId
              ? memberMap.get(contribution.memberId)
              : undefined;
            const payerLabel =
              contribution.memberId && contribution.memberId === currentUserId
                ? 'Moi'
                : memberMeta
                  ? `Membre ${memberMeta.index + 1}`
                  : undefined;

            return (
              <div
                key={contribution.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-slate-50/80 px-3 py-2 dark:bg-slate-800/70"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-50">
                      {contribution.name}
                    </p>
                    {contribution.isRecurring && (
                      <RefreshCw
                        className="h-3 w-3 shrink-0 text-violet-500"
                        aria-label={translate('common.a11y.recurringContribution')}
                      />
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{formatFullDate(contribution.date)}</span>
                    {isSharedBudget && memberMeta && payerLabel && (
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: memberMeta.member.color }}
                          aria-hidden="true"
                        />
                        <span>{payerLabel}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <span className="mr-1 text-xs font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    + {formatCurrency(contribution.allocatedAmount)}
                  </span>

                  {confirmingContribId === contribution.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onSetConfirmingContribId(null)}
                        className="min-h-11 rounded-lg px-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        Annuler
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onConfirmDeleteContribution(contribution.id)}
                        className="min-h-11 rounded-lg bg-red-600 px-2 text-[11px] font-semibold text-white hover:bg-red-700"
                      >
                        Confirmer
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onEditContribution(goal, contribution)}
                        aria-label={`Modifier le versement ${contribution.name}`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-500 hover:bg-white hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetConfirmingContribId(contribution.id)}
                        aria-label={`Supprimer le versement ${contribution.name}`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {withdrawals.map((withdrawal) => {
            const memberMeta = withdrawal.memberId
              ? memberMap.get(withdrawal.memberId)
              : undefined;
            const payerLabel =
              withdrawal.memberId && withdrawal.memberId === currentUserId
                ? 'Moi'
                : memberMeta
                  ? `Membre ${memberMeta.index + 1}`
                  : undefined;

            return (
              <div
                key={withdrawal.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-amber-50/70 px-3 py-2 dark:bg-amber-950/30"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-50">
                      {withdrawal.label}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                      <ArrowDownLeft className="h-3 w-3" aria-hidden="true" />
                      Retrait
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{formatFullDate(withdrawal.date)}</span>
                    {isSharedBudget && memberMeta && payerLabel && (
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: memberMeta.member.color }}
                          aria-hidden="true"
                        />
                        <span>{payerLabel}</span>
                      </span>
                    )}
                  </div>
                  {withdrawal.notes ? (
                    <p className="mt-1 flex items-start gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <StickyNote
                        className="mt-0.5 h-3 w-3 shrink-0 text-slate-400 dark:text-slate-500"
                        aria-hidden="true"
                      />
                      <span className="line-clamp-2">{withdrawal.notes}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <span className="mr-1 text-xs font-bold tabular-nums text-amber-700 dark:text-amber-300">
                    − {formatCurrency(withdrawal.amount)}
                  </span>

                  {confirmingWithdrawalId === withdrawal.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onSetConfirmingWithdrawalId(null)}
                        className="min-h-11 rounded-lg px-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        Annuler
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onConfirmDeleteWithdrawal(withdrawal.id)}
                        className="min-h-11 rounded-lg bg-red-600 px-2 text-[11px] font-semibold text-white hover:bg-red-700"
                      >
                        Confirmer
                      </button>
                    </div>
                  ) : (
                    <>
                      {onEditWithdrawal ? (
                        <button
                          type="button"
                          onClick={() => onEditWithdrawal(goal, withdrawal)}
                          aria-label={`Modifier le retrait ${withdrawal.label}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-500 hover:bg-white hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : null}
                      {hasDeleteWithdrawal ? (
                        <button
                          type="button"
                          onClick={() => onSetConfirmingWithdrawalId(withdrawal.id)}
                          aria-label={`Supprimer le retrait ${withdrawal.label}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
