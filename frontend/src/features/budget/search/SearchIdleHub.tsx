import { Clock, Trash2 } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { QuickActionsSection } from './QuickActionsSection';
import type { QuickPaletteAction } from './quickActions';
import { getMemberLabel, type SearchBudgetMember } from './searchUtils';

export interface SearchIdleHubProps {
  isEn: boolean;
  idleQuickActions: QuickPaletteAction[];
  highlightedActionIndex: number;
  onSelectQuickAction: (action: QuickPaletteAction) => void;
  onApplyPeriodPreset: (preset: 'month' | '3months' | 'year') => void;
  onSetMinAmount: (val: string) => void;
  isSharedBudget: boolean;
  members: SearchBudgetMember[];
  onSelectMemberId: (memberId: string) => void;
  recentSearches: string[];
  onClearRecentSearches: () => void;
  onSelectRecentSearch: (term: string) => void;
}

export function SearchIdleHub({
  isEn,
  idleQuickActions,
  highlightedActionIndex,
  onSelectQuickAction,
  onApplyPeriodPreset,
  onSetMinAmount,
  isSharedBudget,
  members,
  onSelectMemberId,
  recentSearches,
  onClearRecentSearches,
  onSelectRecentSearch
}: SearchIdleHubProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-5">
      {idleQuickActions.length > 0 ? (
        <QuickActionsSection
          heading={t('searchQuickActionsHeading')}
          actions={idleQuickActions}
          activeIndex={highlightedActionIndex}
          compact
          onSelectAction={onSelectQuickAction}
        />
      ) : null}

      <div>
        <p className="mb-2.5 px-1 text-xs font-bold uppercase tracking-wide text-slate-400">
          {isEn ? 'Quick explore' : 'Explorer en 1 tap'}
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onApplyPeriodPreset('month')}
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
            onClick={() => onSetMinAmount('50')}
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
            onClick={() => onSetMinAmount('100')}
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
            onClick={() => onApplyPeriodPreset('3months')}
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
                onClick={() => onSelectMemberId(member.userId)}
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
              onClick={onClearRecentSearches}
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
                onClick={() => onSelectRecentSearch(term)}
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
  );
}
