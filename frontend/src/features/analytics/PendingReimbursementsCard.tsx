import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Clock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import {
  listPendingReimbursements,
  reimburseTransaction
} from '../../services/transaction.service';
import type { PendingReimbursementItem } from '../../types/budget.types';
import { formatCurrency, formatFullDate } from '../../utils/format';

export interface PendingReimbursementsCardProps {
  budgetId: string;
}

/**
 * Carte de suivi des remboursements en attente (tous mois confondus),
 * compatible mode discret (`privacy-amount`) et encaissement en 1 tap.
 */
export function PendingReimbursementsCard({ budgetId }: PendingReimbursementsCardProps) {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['reimbursements', budgetId],
    queryFn: () => listPendingReimbursements(budgetId),
    enabled: Boolean(budgetId)
  });

  const reimburseMutation = useMutation({
    mutationFn: (item: PendingReimbursementItem) =>
      reimburseTransaction(item.budgetPeriodId, item.id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['reimbursements', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['transactions'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const items = data?.items ?? [];
  const totalPending = data?.totalPending ?? 0;

  if (isLoading || items.length === 0) {
    return null;
  }

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Remboursements en attente
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {items.length} dépense(s) avancée(s)
            </p>
          </div>
        </div>
        <span className="privacy-amount rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold tabular-nums text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          {formatCurrency(totalPending)}
        </span>
      </div>

      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm dark:bg-slate-800"
                aria-hidden="true"
              >
                {item.envelopeIcon}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {item.label}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {item.reimbursementFrom ? `${item.reimbursementFrom} · ` : ''}
                  {formatFullDate(item.date)}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="privacy-amount text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(item.remainingAmount)}
              </span>
              <button
                type="button"
                disabled={reimburseMutation.isPending}
                onClick={() => reimburseMutation.mutate(item)}
                className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <Check className="h-3 w-3" aria-hidden="true" />
                <span>Reçu</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
