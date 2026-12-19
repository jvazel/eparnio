import { ArrowLeft } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { IncomeList } from '../budget/IncomeList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface RevenuesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddIncome: () => void;
  onEditIncome: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteIncome: (item: EnvelopeItem) => Promise<void> | void;
  onBackToBudget?: () => void;
  zeroBasedActions?: ZeroBasedQuickActions;
  isPeriodClosed?: boolean;
}

export function RevenuesTab({
  onBackToBudget,
  isPeriodClosed = false,
  ...incomeProps
}: RevenuesTabProps) {
  const { t } = useTranslation('common');

  return (
    <div className="space-y-3">
      {onBackToBudget ? (
        <div className="flex items-center">
          <button
            type="button"
            onClick={onBackToBudget}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-card transition-all hover:border-violet-200 hover:text-eparnio-violet active:scale-[0.98] dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-800 dark:hover:text-violet-300"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('nav.backToBudget')}</span>
          </button>
        </div>
      ) : null}
      <div
        aria-disabled={isPeriodClosed || undefined}
        className={isPeriodClosed ? 'pointer-events-none select-none opacity-75' : undefined}
      >
        <IncomeList {...incomeProps} />
      </div>
    </div>
  );
}
