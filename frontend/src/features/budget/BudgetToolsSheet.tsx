import {
  ArrowLeftRight,
  CalendarCheck2,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Landmark,
  Layers,
  Lock,
  SlidersHorizontal,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import type { ReactNode } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { BudgetViewMode } from '../../types/budget.types';
import { triggerHaptic } from '../../utils/haptics';

export interface BudgetToolsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  isPeriodClosed?: boolean;
  daysRemaining?: number;
  isWrappedSeason?: boolean;
  hasWeeklyDigest?: boolean;
  budgetViewMode?: BudgetViewMode;
  isSwitchingViewMode?: boolean;
  isCustomLayout?: boolean;
  onSwitchViewMode?: (nextMode: BudgetViewMode) => Promise<void> | void;
  onOpenCustomize?: () => void;
  onOpenWhatIf?: () => void;
  onOpenMonthComparator?: () => void;
  onOpenReconcileBalance?: () => void;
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
  badge?: { label: string; className: string };
  onClick: () => void;
}

function ToolRow({ icon, iconClassName, title, description, badge, onClick }: ToolRowProps) {
  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic('light');
        onClick();
      }}
      className="flex min-h-[52px] w-full items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 text-left transition-colors hover:border-violet-200 hover:bg-violet-50/50 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-violet-700 dark:hover:bg-violet-950/30"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
            {title}
          </span>
          {badge ? (
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold leading-none ${badge.className}`}
            >
              {badge.label}
            </span>
          ) : null}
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
  daysRemaining,
  isWrappedSeason = false,
  hasWeeklyDigest = false,
  budgetViewMode = 'essential',
  isSwitchingViewMode = false,
  isCustomLayout = false,
  onSwitchViewMode,
  onOpenCustomize,
  onOpenWhatIf,
  onOpenMonthComparator,
  onOpenReconcileBalance,
  onOpenWeeklyDigest,
  onOpenWrapped,
  onOpenMonthClosing,
  onOpenCsvImport,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  onExportJson
}: BudgetToolsSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const { t: tAnalytics } = useTranslation('analytics');
  const isEn = language === 'en';
  const isEssential = budgetViewMode === 'essential';
  const isClosingRecommended =
    !isPeriodClosed && typeof daysRemaining === 'number' && daysRemaining <= 5;

  const triggerAndClose = (action?: () => void) => {
    if (!action) return;
    onClose();
    action();
  };

  const hasDisplaySection = Boolean(onSwitchViewMode || onOpenCustomize);
  const hasSimulateSection = Boolean(
    onOpenWhatIf || onOpenMonthComparator || onOpenReconcileBalance
  );
  const hasReportsSection = Boolean(
    (hasWeeklyDigest && onOpenWeeklyDigest) || onOpenWrapped || onOpenMonthClosing
  );
  const hasExportsSection = Boolean(onExportPdf || onExportAnnualPdf || onExportCsv);
  // La sauvegarde complète JSON et l'import CSV/OFX restent centralisés dans BudgetSettingsSheet (onglet Données)
  void onOpenCsvImport;
  void onExportJson;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('budgetToolsTitle')}>
      <div className="space-y-4 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('budgetToolsSubtitle')}</p>

        {hasDisplaySection && (
          <section
            aria-label={isEn ? 'Display' : 'Affichage'}
            className="space-y-2"
          >
            <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {isEn ? 'Display' : 'Affichage'}
            </h3>
            <div className="space-y-2">
              {onSwitchViewMode && (
                <div
                  role="group"
                  aria-label={isEn ? 'Display mode' : "Mode d'affichage"}
                  className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80"
                >
                  <button
                    type="button"
                    disabled={isSwitchingViewMode}
                    aria-pressed={isEssential}
                    onClick={() => {
                      if (!isEssential) {
                        triggerHaptic('light');
                        void onSwitchViewMode('essential');
                      }
                    }}
                    className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
                      isEssential
                        ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isEn ? 'Essential' : 'Essentiel'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isSwitchingViewMode}
                    aria-pressed={!isEssential}
                    onClick={() => {
                      if (isEssential) {
                        triggerHaptic('light');
                        void onSwitchViewMode('advanced');
                      }
                    }}
                    className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
                      !isEssential
                        ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isEn ? 'Detailed' : 'Détaillé'}</span>
                  </button>
                </div>
              )}

              {onOpenCustomize && (
                <ToolRow
                  icon={
                    <span className="relative flex items-center justify-center">
                      <SlidersHorizontal className="h-4 w-4" />
                      {isCustomLayout ? (
                        <span
                          aria-hidden="true"
                          className="absolute -right-1.5 -top-1.5 h-2 w-2 rounded-full bg-[#7C3AED] ring-2 ring-violet-100 dark:ring-violet-950"
                        />
                      ) : null}
                    </span>
                  }
                  iconClassName="bg-violet-100 text-violet-600 dark:bg-violet-950/70 dark:text-violet-300"
                  title={tAnalytics('customizeDashboard')}
                  description={
                    isEn
                      ? 'Choose visible widgets and sub-views'
                      : 'Choisir les widgets et sous-vues visibles'
                  }
                  onClick={() => triggerAndClose(onOpenCustomize)}
                />
              )}
            </div>
          </section>
        )}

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
              {onOpenReconcileBalance && (
                <ToolRow
                  icon={<Landmark className="h-4 w-4" />}
                  iconClassName="bg-sky-100 text-sky-600 dark:bg-sky-950/70 dark:text-sky-300"
                  title={t('budgetToolsReconcileTitle')}
                  description={t('budgetToolsReconcileDesc')}
                  onClick={() => triggerAndClose(onOpenReconcileBalance)}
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
                  badge={{
                    label: isEn ? 'New' : 'Nouveau',
                    className:
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                  }}
                  onClick={() => triggerAndClose(onOpenWeeklyDigest)}
                />
              )}
              {onOpenWrapped && (
                <ToolRow
                  icon={<Sparkles className="h-4 w-4" />}
                  iconClassName="bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950/70 dark:text-fuchsia-300"
                  title={t('budgetToolsWrappedTitle')}
                  description={t('budgetToolsWrappedDesc')}
                  badge={
                    isWrappedSeason
                      ? {
                          label: isEn ? 'Annual' : 'Annuel',
                          className:
                            'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950/70 dark:text-fuchsia-300'
                        }
                      : undefined
                  }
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
                  badge={
                    isClosingRecommended
                      ? {
                          label: isEn ? 'Recommended' : 'Recommandé',
                          className:
                            'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                        }
                      : undefined
                  }
                  onClick={() => triggerAndClose(onOpenMonthClosing)}
                />
              )}
            </div>
          </section>
        )}

        {hasExportsSection && (
          <section
            aria-label={isEn ? 'Exports & Reports' : 'Exporter & Rapports'}
            className="space-y-2"
          >
            <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {isEn ? 'Exports & Reports' : 'Exporter & Rapports'}
            </h3>
            <div className="space-y-2">
              {onExportPdf && (
                <ToolRow
                  icon={<FileText className="h-4 w-4" />}
                  iconClassName="bg-violet-100 text-violet-600 dark:bg-violet-950/70 dark:text-violet-300"
                  title={isEn ? 'Monthly PDF report' : 'Bilan PDF du mois'}
                  description={
                    isEn
                      ? 'Complete summary, envelopes, fixed charges and expenses'
                      : 'Synthèse complète, enveloppes, charges fixes et dépenses'
                  }
                  badge={{
                    label: 'PDF',
                    className:
                      'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300'
                  }}
                  onClick={() => triggerAndClose(onExportPdf)}
                />
              )}
              {onExportAnnualPdf && (
                <ToolRow
                  icon={<FileText className="h-4 w-4" />}
                  iconClassName="bg-indigo-100 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300"
                  title={isEn ? 'Annual PDF report' : 'Bilan PDF annuel'}
                  description={
                    isEn
                      ? '12-month overview, chart, top envelopes and net worth'
                      : 'Synthèse sur l’année, graphique, top enveloppes et patrimoine'
                  }
                  badge={{
                    label: isEn ? 'Annual' : 'Annuel',
                    className:
                      'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                  }}
                  onClick={() => triggerAndClose(onExportAnnualPdf)}
                />
              )}
              {onExportCsv && (
                <ToolRow
                  icon={<FileSpreadsheet className="h-4 w-4" />}
                  iconClassName="bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300"
                  title={isEn ? 'Export CSV (Excel)' : 'Export CSV (Excel)'}
                  description={
                    isEn
                      ? 'Spreadsheet of transactions for the active period'
                      : 'Tableur des opérations de la période active'
                  }
                  badge={{
                    label: 'CSV',
                    className:
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                  }}
                  onClick={() => triggerAndClose(onExportCsv)}
                />
              )}
            </div>
          </section>
        )}

        <p className="px-1 text-[11px] text-slate-400 dark:text-slate-500">
          {isEn
            ? 'Full JSON backup and CSV/OFX imports remain available in Budget Settings (Data tab).'
            : 'La sauvegarde complète JSON et les imports CSV/OFX restent accessibles dans les paramètres de l’espace budget (onglet Données).'}
        </p>
      </div>
    </BottomSheet>
  );
}
