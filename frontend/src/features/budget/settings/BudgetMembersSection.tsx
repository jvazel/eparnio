import { ChevronRight, Scale } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { BudgetMemberRole, BudgetSpace } from '../../../types/budget.types';
import { MembersList } from '../../shared-budget/MembersList';

export interface BudgetMembersSectionProps {
  budget: BudgetSpace;
  currentUserId?: string;
  isMemberBusy: boolean;
  onChangeMemberRole: (
    targetUserId: string,
    role: Extract<BudgetMemberRole, 'editor' | 'viewer'>
  ) => void;
  onRemoveMember: (targetUserId: string) => void;
  onRegenerateInvite: () => void;
  onOpenCalculator?: () => void;
}

export function BudgetMembersSection({
  budget,
  currentUserId,
  isMemberBusy,
  onChangeMemberRole,
  onRemoveMember,
  onRegenerateInvite,
  onOpenCalculator
}: BudgetMembersSectionProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-4">
      <MembersList
        members={budget.members}
        ownerId={budget.ownerId}
        currentUserId={currentUserId}
        inviteCode={budget.inviteCode}
        isBusy={isMemberBusy}
        onChangeMemberRole={onChangeMemberRole}
        onRemoveMember={onRemoveMember}
        onRegenerateInvite={onRegenerateInvite}
      />

      {onOpenCalculator ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={onOpenCalculator}
            className="flex min-h-14 w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300">
              <Scale className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-900 dark:text-slate-50">
                {t('settingsCalculatorTitle')}
              </span>
              <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                {t('settingsCalculatorSubtitle')}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
