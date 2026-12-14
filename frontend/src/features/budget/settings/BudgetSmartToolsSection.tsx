import { ChevronRight, LayoutTemplate, Smartphone, Zap } from 'lucide-react';
import { useTranslation } from '../../../i18n';

export interface BudgetSmartToolsSectionProps {
  onOpenTemplates: () => void;
  onOpenPayeeRules: () => void;
  onOpenApplePayGuide: () => void;
}

export function BudgetSmartToolsSection({
  onOpenTemplates,
  onOpenPayeeRules,
  onOpenApplePayGuide
}: BudgetSmartToolsSectionProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-1.5">
      <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {t('settingsSmartToolsHeading')}
      </p>
      <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onOpenTemplates}
          className="flex min-h-14 w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
            <LayoutTemplate className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-50">
              {t('settingsTemplatesTitle')}
            </span>
            <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
              {t('settingsTemplatesSubtitle')}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenPayeeRules}
          className="flex min-h-14 w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300">
            <Zap className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-50">
              {t('settingsPayeeRulesTitle')}
            </span>
            <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
              {t('settingsPayeeRulesSubtitle')}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenApplePayGuide}
          className="flex min-h-14 w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-50">
              {t('settingsApplePayTitle')}
            </span>
            <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
              {t('settingsApplePaySubtitle')}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
