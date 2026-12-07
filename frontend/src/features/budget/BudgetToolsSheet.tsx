import {
  ArrowLeftRight,
  CalendarCheck2,
  ChevronRight,
  Lock,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import type { ReactNode } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';

export interface BudgetToolsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  isPeriodClosed?: boolean;
  hasWeeklyDigest?: boolean;
  onOpenWhatIf?: () => void;
  onOpenMonthComparator?: () => void;
  onOpenWeeklyDigest?: () => void;
  onOpenWrapped?: () => void;
  onOpenMonthClosing?: () => void;
  onOpenCsvImport?: () => void;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
  onExportAnnualPdf?: () => void;
  onExportJson?: () => void;
}

interface ToolRowProps {
  icon: ReactNode;
  iconClassName: string;
  title: string;
  description: string;
  onClick: () => void;
}

function ToolRow({ icon, iconClassName, title, description, onClick }: ToolRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[52px] w-full items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 text-left transition-colors hover:border-violet-200 hover:bg-violet-50/50 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-violet-700 dark:hover:bg-violet-950/30"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-100">
          {title}
        </span>
        <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
          {description}
        </span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
    </button>
  );
}

/**
 * Tiroir unifié « Outils & Bilans » regroupant les outils avancés de l'onglet Budget :
 * Simulateur What-If, Comparateur de mois, Bilans (Hebdo / Wrapped), Clôture et Import/Export.
 */
export function BudgetToolsSheet({
  isOpen,
  onClose,
  isPeriodClosed = false,
  hasWeeklyDigest = false,
  onOpenWhatIf,
  onOpenMonthComparator,
  onOpenWeeklyDigest,
  onOpenWrapped,
  onOpenMonthClosing,
  onOpenCsvImport,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  onExportJson
}: BudgetToolsSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');

  const triggerAndClose = (action?: () => void) => {
    if (!action) return;
    onClose();
    action();
  };

  const hasSimulateSection = Boolean(onOpenWhatIf || onOpenMonthComparator);
  const hasReportsSection = Boolean(
    (hasWeeklyDigest && onOpenWeeklyDigest) || onOpenWrapped || onOpenMonthClosing
  );
  // Les exports & imports sont centralisés dans BudgetSettingsSheet (onglet Données)
  void onOpenCsvImport;
  void onExportCsv;
  void onExportPdf;
  void onExportAnnualPdf;
  void onExportJson;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('budgetToolsTitle')}>
      <div className="space-y-4 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('budgetToolsSubtitle')}</p>

        {hasSimulateSection && (
          <section aria-label={t('budgetToolsSectionSimulate')} className="space-y-2">
            <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('budgetToolsSectionSimulate')}
            </h3>
            <div className="space-y-2">
              {onOpenWhatIf && (
                <ToolRow
                  icon={<Sparkles className="h-4 w-4" />}
                  iconClassName="bg-violet-100 text-violet-600 dark:bg-violet-950/70 dark:text-violet-300"
                  title={t('budgetToolsWhatIfTitle')}
                  description={t('budgetToolsWhatIfDesc')}
                  onClick={() => triggerAndClose(onOpenWhatIf)}
                />
              )}
              {onOpenMonthComparator && (
                <ToolRow
                  icon={<ArrowLeftRight className="h-4 w-4" />}
                  iconClassName="bg-blue-100 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300"
                  title={t('budgetToolsComparatorTitle')}
                  description={t('budgetToolsComparatorDesc')}
                  onClick={() => triggerAndClose(onOpenMonthComparator)}
                />
              )}
            </div>
          </section>
        )}

        {hasReportsSection && (
          <section aria-label={t('budgetToolsSectionReports')} className="space-y-2">
            <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('budgetToolsSectionReports')}
            </h3>
            <div className="space-y-2">
              {hasWeeklyDigest && onOpenWeeklyDigest && (
                <ToolRow
                  icon={<TrendingUp className="h-4 w-4" />}
                  iconClassName="bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300"
                  title={t('budgetToolsWeeklyTitle')}
                  description={t('budgetToolsWeeklyDesc')}
                  onClick={() => triggerAndClose(onOpenWeeklyDigest)}
                />
              )}
              {onOpenWrapped && (
                <ToolRow
                  icon={<Sparkles className="h-4 w-4" />}
                  iconClassName="bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950/70 dark:text-fuchsia-300"
                  title={t('budgetToolsWrappedTitle')}
                  description={t('budgetToolsWrappedDesc')}
                  onClick={() => triggerAndClose(onOpenWrapped)}
                />
              )}
              {onOpenMonthClosing && (
                <ToolRow
                  icon={
                    isPeriodClosed ? (
                      <Lock className="h-4 w-4" />
                    ) : (
                      <CalendarCheck2 className="h-4 w-4" />
                    )
                  }
                  iconClassName={
                    isPeriodClosed
                      ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                      : 'bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300'
                  }
                  title={t('budgetToolsClosingTitle')}
                  description={
                    isPeriodClosed
                      ? t('budgetToolsClosingClosedDesc')
                      : t('budgetToolsClosingDesc')
                  }
                  onClick={() => triggerAndClose(onOpenMonthClosing)}
                />
              )}
            </div>
          </section>
        )}

        <p className="px-1 text-[11px] text-slate-400 dark:text-slate-500">
          Les exports (CSV, PDF, JSON) et imports sont centralisés dans les paramètres de votre espace budget (onglet Données).
        </p>
      </div>
    </BottomSheet>
  );
}
