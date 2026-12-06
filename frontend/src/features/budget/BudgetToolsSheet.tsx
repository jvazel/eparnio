import {
  ArrowLeftRight,
  CalendarCheck2,
  ChevronRight,
  Download,
  FileJson,
  FileSpreadsheet,
  FileText,
  Lock,
  Sparkles,
  TrendingUp,
  Upload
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
  const hasExports = Boolean(onExportCsv || onExportPdf || onExportAnnualPdf || onExportJson);
  const hasDataSection = Boolean(onOpenCsvImport || hasExports);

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

        {hasDataSection && (
          <section aria-label={t('budgetToolsSectionData')} className="space-y-2">
            <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('budgetToolsSectionData')}
            </h3>
            <div className="space-y-2">
              {onOpenCsvImport && (
                <ToolRow
                  icon={<Upload className="h-4 w-4" />}
                  iconClassName="bg-indigo-100 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300"
                  title={t('budgetToolsCsvImportTitle')}
                  description={t('budgetToolsCsvImportDesc')}
                  onClick={() => triggerAndClose(onOpenCsvImport)}
                />
              )}
              {hasExports && (
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  {onExportCsv && (
                    <button
                      type="button"
                      onClick={() => triggerAndClose(onExportCsv)}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>{t('budgetToolsExportCsv')}</span>
                    </button>
                  )}
                  {onExportPdf && (
                    <button
                      type="button"
                      onClick={() => triggerAndClose(onExportPdf)}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500"
                    >
                      <FileText className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                      <span>{t('budgetToolsExportPdf')}</span>
                    </button>
                  )}
                  {onExportAnnualPdf && (
                    <button
                      type="button"
                      onClick={() => triggerAndClose(onExportAnnualPdf)}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500"
                    >
                      <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      <span>{t('budgetToolsExportAnnualPdf')}</span>
                    </button>
                  )}
                  {onExportJson && (
                    <button
                      type="button"
                      onClick={() => triggerAndClose(onExportJson)}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500"
                    >
                      <FileJson className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                      <span>{t('budgetToolsExportJson')}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </BottomSheet>
  );
}
