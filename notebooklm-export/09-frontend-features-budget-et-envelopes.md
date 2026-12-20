# Eparnio — Frontend : Features Budget & Enveloppes

> Export généré automatiquement pour NotebookLM — **84 fichiers**.

## Table des matières

- `frontend/src/features/budget/ApplePayShortcutGuideSheet.tsx`
- `frontend/src/features/budget/AutoBalanceSheet.tsx`
- `frontend/src/features/budget/BudgetOverlaysHost.tsx`
- `frontend/src/features/budget/BudgetSettingsSheet.tsx`
- `frontend/src/features/budget/BudgetSubViewSwitcher.tsx`
- `frontend/src/features/budget/BudgetSynthesisSection.tsx`
- `frontend/src/features/budget/BudgetTodayView.tsx`
- `frontend/src/features/budget/BudgetToolsSheet.tsx`
- `frontend/src/features/budget/CashFlowProjectionChart.tsx`
- `frontend/src/features/budget/CheckingAccountCard.tsx`
- `frontend/src/features/budget/CoverOverspendSheet.tsx`
- `frontend/src/features/budget/CreationFormModal.tsx`
- `frontend/src/features/budget/EnvelopeFormSheet.tsx`
- `frontend/src/features/budget/EnvelopeRolloverFields.tsx`
- `frontend/src/features/budget/EnvelopeSavingsTransferSheet.tsx`
- `frontend/src/features/budget/EnvelopesList.tsx`
- `frontend/src/features/budget/FixedChargesList.tsx`
- `frontend/src/features/budget/FixedChargesVarianceCard.tsx`
- `frontend/src/features/budget/GlobalSearchModal.tsx`
- `frontend/src/features/budget/IncomeList.tsx`
- `frontend/src/features/budget/MonthClosingWizard.tsx`
- `frontend/src/features/budget/PredictionsSheet.tsx`
- `frontend/src/features/budget/QuickPresetChips.tsx`
- `frontend/src/features/budget/ReconcileBalanceSheet.tsx`
- `frontend/src/features/budget/RecurrenceAdvancedFields.tsx`
- `frontend/src/features/budget/SectionManageHeader.tsx`
- `frontend/src/features/budget/SharedFormFields.tsx`
- `frontend/src/features/budget/SubscriptionsSummaryCard.tsx`
- `frontend/src/features/budget/WhatIfSimulatorSheet.tsx`
- `frontend/src/features/budget/WrappedModal.tsx`
- `frontend/src/features/budget/ZeroBasedBanner.tsx`
- `frontend/src/features/budget/calendar/BudgetCalendarView.tsx`
- `frontend/src/features/budget/calendar/CalendarDaySheet.tsx`
- `frontend/src/features/budget/calendar/CalendarGrid.tsx`
- `frontend/src/features/budget/closing/MonthClosingNextMonthStep.tsx`
- `frontend/src/features/budget/closing/MonthClosingSummaryStep.tsx`
- `frontend/src/features/budget/closing/MonthClosingSurplusStep.tsx`
- `frontend/src/features/budget/closing/closingUtils.ts`
- `frontend/src/features/budget/creation/CreationFormFooter.tsx`
- `frontend/src/features/budget/creation/creationFormConfig.ts`
- `frontend/src/features/budget/export/ExportActionsCard.tsx`
- `frontend/src/features/budget/export/JsonImportSheet.tsx`
- `frontend/src/features/budget/fixed-charges/FixedChargesBulkCheckSheet.tsx`
- `frontend/src/features/budget/fixed-charges/FixedChargesEmptyState.tsx`
- `frontend/src/features/budget/fixed-charges/FixedChargesScheduleView.tsx`
- `frontend/src/features/budget/fixed-charges/FixedChargesSummaryCard.tsx`
- `frontend/src/features/budget/patrimoine/AssetHistoryView.tsx`
- `frontend/src/features/budget/patrimoine/BudgetPatrimoineView.tsx`
- `frontend/src/features/budget/recurrence.ts`
- `frontend/src/features/budget/rules/PayeeRuleCard.tsx`
- `frontend/src/features/budget/rules/PayeeRulesSheet.tsx`
- `frontend/src/features/budget/search/QuickActionsSection.tsx`
- `frontend/src/features/budget/search/SearchIdleHub.tsx`
- `frontend/src/features/budget/search/SearchResultsList.tsx`
- `frontend/src/features/budget/search/quickActions.ts`
- `frontend/src/features/budget/search/searchUtils.tsx`
- `frontend/src/features/budget/settings/BudgetDangerZone.tsx`
- `frontend/src/features/budget/settings/BudgetDataSection.tsx`
- `frontend/src/features/budget/settings/BudgetGeneralForm.tsx`
- `frontend/src/features/budget/settings/BudgetMembersSection.tsx`
- `frontend/src/features/budget/settings/BudgetSmartToolsSection.tsx`
- `frontend/src/features/budget/templates/BudgetTemplatesSheet.tsx`
- `frontend/src/features/budget/templates/TemplateEnvelopeCombobox.tsx`
- `frontend/src/features/budget/templates/TemplatePreviewSection.tsx`
- `frontend/src/features/budget/templates/TemplateSnapshotForm.tsx`
- `frontend/src/features/budget/whatIfForecast.ts`
- `frontend/src/features/budget/whatIfScenarios.ts`
- `frontend/src/features/budget/whatIfSimulator.ts`
- `frontend/src/features/transactions/AddExpenseSheet.tsx`
- `frontend/src/features/transactions/CsvImportSheet.tsx`
- `frontend/src/features/transactions/EnvelopeDetailPage.tsx`
- `frontend/src/features/transactions/EnvelopeSettingsSheet.tsx`
- `frontend/src/features/transactions/EnvelopeTrendCard.tsx`
- `frontend/src/features/transactions/QuickDateChips.tsx`
- `frontend/src/features/transactions/ReceiptScanButton.tsx`
- `frontend/src/features/transactions/TransactionHistory.tsx`
- `frontend/src/features/transactions/add-expense/EnvelopeChipsSelector.tsx`
- `frontend/src/features/transactions/add-expense/ExpenseAdvancedOptions.tsx`
- `frontend/src/features/transactions/add-expense/ExpenseAmountHeader.tsx`
- `frontend/src/features/transactions/add-expense/ExpenseLabelSection.tsx`
- `frontend/src/features/transactions/add-expense/ExpenseSheetFooter.tsx`
- `frontend/src/features/transactions/add-expense/ExpressInputSection.tsx`
- `frontend/src/features/transactions/add-expense/SplitExpenseSection.tsx`
- `frontend/src/features/transactions/add-expense/useAddExpenseForm.ts`

---

## `frontend/src/features/budget/ApplePayShortcutGuideSheet.tsx`

```tsx
import { Check, Copy, ExternalLink, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';

export interface ApplePayShortcutGuideSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onTestShortcut?: () => void;
}

/**
 * Guide intégré Mobile-First pour automatiser la saisie rapide avec Apple Pay (Raccourcis iOS),
 * le partage système Android (Web Share Target) et le raccourci d'icône PWA.
 */
export function ApplePayShortcutGuideSheet({
  isOpen,
  onClose,
  onTestShortcut
}: ApplePayShortcutGuideSheetProps) {
  const { t } = useTranslation('common');
  const [copied, setCopied] = useState(false);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://eparnio.app';
  const templateUrl = `${origin}/quick-add?amount=&label=`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(templateUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback silencieux si clipboard indisponible
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('applePayGuide.title')}
    >
      <div className="space-y-4 pb-2">
        <div className="rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3.5 dark:border-violet-900/60 dark:bg-violet-950/40">
          <div className="flex items-center gap-2">
            <Smartphone
              className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300"
              aria-hidden="true"
            />
            <p className="text-xs font-bold text-violet-900 dark:text-violet-100">
              {t('applePayGuide.heroTitle')}
            </p>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-violet-800/90 dark:text-violet-200/90">
            {t('applePayGuide.heroDesc')}
          </p>
        </div>

        <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {t('applePayGuide.linkHeading')}
          </p>
          <p className="break-all rounded-xl bg-white px-3 py-2 font-mono text-[11px] text-slate-800 dark:bg-slate-900 dark:text-slate-100">
            {templateUrl}
          </p>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="primary"
              className="flex-1"
              onClick={() => {
                void handleCopy();
              }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {t('applePayGuide.copied')}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {t('applePayGuide.copyLink')}
                </>
              )}
            </Button>
            {onTestShortcut ? (
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  onClose();
                  onTestShortcut();
                }}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t('applePayGuide.testButton')}
              </Button>
            ) : null}
          </div>
        </div>

        <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-50">
            {t('applePayGuide.iosHeading')}
          </p>
          <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <li>{t('applePayGuide.step1')}</li>
            <li>{t('applePayGuide.step2')}</li>
            <li>{t('applePayGuide.step3')}</li>
            <li>{t('applePayGuide.step4')}</li>
          </ol>
        </div>

        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {t('applePayGuide.androidNote')}
        </p>
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/AutoBalanceSheet.tsx`

```tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Scale, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  applyAutoBalance,
  fetchAutoBalanceSuggestion,
  type AutoBalanceTarget,
} from '../../services/autoBalance.service';

interface AutoBalanceSheetProps {
  isOpen: boolean;
  onClose: () => void;
  periodId: string;
}

export function AutoBalanceSheet({
  isOpen,
  onClose,
  periodId,
}: AutoBalanceSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);

  const { data: suggestion, isLoading } = useQuery({
    queryKey: ['auto-balance-suggestion', periodId],
    queryFn: () => fetchAutoBalanceSuggestion(periodId),
    enabled: isOpen && Boolean(periodId),
  });

  const applyMutation = useMutation({
    mutationFn: (target: AutoBalanceTarget) =>
      applyAutoBalance(periodId, target.envelopeId, target.suggestedDelta),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['auto-balance-suggestion', periodId] }),
      ]);
      onClose();
    },
  });

  if (!isOpen) return null;

  const allTargets: AutoBalanceTarget[] = suggestion
    ? [
        ...(suggestion.recommended ? [suggestion.recommended] : []),
        ...suggestion.alternatives,
      ]
    : [];

  const activeTarget =
    allTargets.find((t) => t.envelopeId === selectedTargetId) ??
    suggestion?.recommended ??
    null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t('autoBalanceTitle')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('autoBalanceCloseAria')}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isLoading ? (
          <p className="text-sm text-center text-slate-500 py-4">
            {t('autoBalanceCalculating')}
          </p>
        ) : !suggestion || suggestion.isBalanced || !activeTarget ? (
          <p className="text-sm text-center text-emerald-600 dark:text-emerald-400 py-4 font-semibold">
            {t('autoBalanceAlreadyBalanced')}
          </p>
        ) : (
          <>
            <div className="p-3.5 rounded-2xl bg-violet-50 dark:bg-violet-900/30 space-y-1">
              <p className="text-xs text-violet-700 dark:text-violet-300">
                {t('autoBalanceCurrentGap')}{' '}
                <strong className="tabular-nums">
                  {suggestion.remainingToAllocate.toFixed(2)} €
                </strong>
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {activeTarget.suggestedDelta > 0
                  ? t('autoBalanceAddDelta', {
                      amount: activeTarget.suggestedDelta.toFixed(2),
                      icon: activeTarget.icon,
                      name: activeTarget.name,
                    })
                  : t('autoBalanceReduceDelta', {
                      icon: activeTarget.icon,
                      name: activeTarget.name,
                      amount: Math.abs(activeTarget.suggestedDelta).toFixed(2),
                    })}
              </p>
            </div>

            {allTargets.length > 1 && (
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('autoBalanceChooseOtherTarget')}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {allTargets.map((target) => (
                    <button
                      key={target.envelopeId}
                      type="button"
                      onClick={() => setSelectedTargetId(target.envelopeId)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        target.envelopeId === activeTarget.envelopeId
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {target.icon} {target.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={applyMutation.isPending}
              onClick={() => applyMutation.mutate(activeTarget)}
              className="w-full py-3.5 rounded-2xl bg-[#1D7DFA] disabled:opacity-50 text-white font-semibold text-sm shadow-sm"
            >
              {applyMutation.isPending ? t('autoBalanceApplying') : t('autoBalanceConfirmButton')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/BudgetOverlaysHost.tsx`

```tsx
import { lazy, Suspense, useEffect } from 'react';
import type {
  BudgetPeriod,
  BudgetPeriodSummary,
  DashboardLayout,
  EnvelopeItem
} from '../../types/budget.types';
import { scheduleIdlePreload } from '../../utils/idlePreload';
import { DASHBOARD_PRESETS } from '../analytics/dashboardWidgets';

const loadBudgetDashboardConfigSheet = () => import('../analytics/BudgetDashboardConfigSheet');
const loadBudgetToolsSheet = () => import('./BudgetToolsSheet');
const loadWhatIfSimulatorSheet = () => import('./WhatIfSimulatorSheet');
const loadWrappedModal = () => import('./WrappedModal');
const loadMonthComparatorSheet = () => import('../analytics/MonthComparatorSheet');
const loadReconcileBalanceSheet = () => import('./ReconcileBalanceSheet');
const loadPredictionsSheet = () => import('./PredictionsSheet');

const OVERLAY_PRELOADERS = [
  loadBudgetToolsSheet,
  loadBudgetDashboardConfigSheet,
  loadWhatIfSimulatorSheet,
  loadMonthComparatorSheet,
  loadReconcileBalanceSheet,
  loadPredictionsSheet,
  loadWrappedModal
];

const BudgetDashboardConfigSheet = lazy(() =>
  loadBudgetDashboardConfigSheet().then((m) => ({
    default: m.BudgetDashboardConfigSheet
  }))
);
const BudgetToolsSheet = lazy(() =>
  loadBudgetToolsSheet().then((m) => ({ default: m.BudgetToolsSheet }))
);
const WhatIfSimulatorSheet = lazy(() =>
  loadWhatIfSimulatorSheet().then((m) => ({ default: m.WhatIfSimulatorSheet }))
);
const WrappedModal = lazy(() => loadWrappedModal().then((m) => ({ default: m.WrappedModal })));
const MonthComparatorSheet = lazy(() =>
  loadMonthComparatorSheet().then((m) => ({ default: m.MonthComparatorSheet }))
);
const ReconcileBalanceSheet = lazy(() =>
  loadReconcileBalanceSheet().then((m) => ({ default: m.ReconcileBalanceSheet }))
);
const PredictionsSheet = lazy(() =>
  loadPredictionsSheet().then((m) => ({ default: m.PredictionsSheet }))
);

export interface BudgetOverlaysHostProps {
  activeBudgetId: string | null;
  activePeriod: BudgetPeriod | null;
  summary: BudgetPeriodSummary;
  daysRemaining: number;
  envelopes?: EnvelopeItem[];
  activeBalance?: number;
  variableEnvelopes: EnvelopeItem[];
  isSharedBudget: boolean;
  hasWeeklyDigest: boolean;
  budgetViewMode: 'essential' | 'advanced';
  dashboardLayout?: DashboardLayout;
  isCustomLayout: boolean;
  isSavingLayout: boolean;
  isWhatIfOpen: boolean;
  isWrappedOpen: boolean;
  isMonthComparatorOpen: boolean;
  isReconcileBalanceOpen?: boolean;
  isPredictionsOpen?: boolean;
  isToolsSheetOpen: boolean;
  isDashboardConfigOpen: boolean;
  onOpenWhatIf: () => void;
  onCloseWhatIf: () => void;
  onOpenWrapped: () => void;
  onCloseWrapped: () => void;
  onOpenMonthComparator: () => void;
  onCloseMonthComparator: () => void;
  onOpenReconcileBalance?: () => void;
  onCloseReconcileBalance?: () => void;
  onOpenPredictions?: () => void;
  onClosePredictions?: () => void;
  onApplyCalibration?: (items: Array<{ envelopeId: string; suggestedAllocated: number }>) => Promise<void> | void;
  onMarkRecurring?: (candidate: { envelopeId: string | null; key: string; label: string; averageAmount: number }) => Promise<void> | void;
  onCoverOverspend?: (envelopeId: string) => void;
  onToggleEnvelopePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onQuickAddExpenseFromReconcile?: (amount: number) => void;
  onCloseToolsSheet: () => void;
  onOpenDashboardConfig: () => void;
  onCloseDashboardConfig: () => void;
  onOpenWeeklyDigest: () => void;
  onOpenMonthClosing?: () => void;
  onOpenCsvImport?: () => void;
  onExportCsv?: () => Promise<string | void> | string | void;
  onExportPdf?: () => Promise<string | void> | string | void;
  onExportAnnualPdf?: () => Promise<string | void> | string | void;
  onExportJson?: () => Promise<string | void> | string | void;
  onSaveDashboardLayout: (input: {
    layout: DashboardLayout | null;
    budgetViewMode?: 'essential' | 'advanced';
  }) => Promise<void>;
}

/**
 * Regroupe les tiroirs et modales rattachés à l'onglet Budget (outils, configuration dashboard,
 * simulateur Et si, comparateur 2 mois et Wrapped annuel).
 */
export function BudgetOverlaysHost({
  activeBudgetId,
  activePeriod,
  summary,
  daysRemaining,
  envelopes = [],
  activeBalance = 0,
  variableEnvelopes,
  isSharedBudget,
  hasWeeklyDigest,
  budgetViewMode,
  dashboardLayout,
  isCustomLayout,
  isSavingLayout,
  isWhatIfOpen,
  isWrappedOpen,
  isMonthComparatorOpen,
  isReconcileBalanceOpen = false,
  isPredictionsOpen = false,
  isToolsSheetOpen,
  isDashboardConfigOpen,
  onOpenWhatIf,
  onCloseWhatIf,
  onOpenWrapped,
  onCloseWrapped,
  onOpenMonthComparator,
  onCloseMonthComparator,
  onOpenReconcileBalance,
  onCloseReconcileBalance,
  onOpenPredictions,
  onClosePredictions,
  onApplyCalibration,
  onMarkRecurring,
  onCoverOverspend,
  onToggleEnvelopePaid,
  onQuickAddExpenseFromReconcile,
  onCloseToolsSheet,
  onOpenDashboardConfig,
  onCloseDashboardConfig,
  onOpenWeeklyDigest,
  onOpenMonthClosing,
  onOpenCsvImport,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  onExportJson,
  onSaveDashboardLayout
}: BudgetOverlaysHostProps) {
  useEffect(() => scheduleIdlePreload(OVERLAY_PRELOADERS, 2500), []);

  return (
    <>
      {activePeriod && (
        <Suspense fallback={null}>
          <WhatIfSimulatorSheet
            isOpen={isWhatIfOpen}
            onClose={onCloseWhatIf}
            periodId={activePeriod.id}
            remainingToLive={summary.remainingToLive}
            remainingToAllocate={summary.remainingToAllocate}
            daysRemaining={daysRemaining}
            totalIncome={summary.plannedIncome}
            variableEnvelopes={variableEnvelopes}
          />
        </Suspense>
      )}

      {activeBudgetId && (
        <Suspense fallback={null}>
          <WrappedModal isOpen={isWrappedOpen} onClose={onCloseWrapped} budgetId={activeBudgetId} />
        </Suspense>
      )}

      {activeBudgetId && activePeriod && (
        <Suspense fallback={null}>
          <MonthComparatorSheet
            isOpen={isMonthComparatorOpen}
            onClose={onCloseMonthComparator}
            budgetId={activeBudgetId}
            initialYear={activePeriod.year}
            initialMonth={activePeriod.month}
          />
        </Suspense>
      )}

      {isToolsSheetOpen && (
        <Suspense fallback={null}>
          <BudgetToolsSheet
            isOpen={isToolsSheetOpen}
            onClose={onCloseToolsSheet}
            isPeriodClosed={Boolean(activePeriod?.closedAt)}
            daysRemaining={daysRemaining}
            isWrappedSeason={activePeriod ? activePeriod.month === 12 || activePeriod.month === 1 : false}
            hasWeeklyDigest={hasWeeklyDigest}
            budgetViewMode={budgetViewMode}
            isSwitchingViewMode={isSavingLayout}
            isCustomLayout={isCustomLayout}
            onSwitchViewMode={async (nextMode) => {
              await onSaveDashboardLayout({
                layout:
                  nextMode === 'advanced'
                    ? DASHBOARD_PRESETS.pilotage.layout
                    : DASHBOARD_PRESETS.essential.layout,
                budgetViewMode: nextMode
              });
            }}
            onOpenCustomize={onOpenDashboardConfig}
            onOpenWhatIf={activePeriod ? onOpenWhatIf : undefined}
            onOpenMonthComparator={activeBudgetId && activePeriod ? onOpenMonthComparator : undefined}
            onOpenReconcileBalance={activePeriod ? onOpenReconcileBalance : undefined}
            onOpenPredictions={activeBudgetId && activePeriod ? onOpenPredictions : undefined}
            onOpenWeeklyDigest={onOpenWeeklyDigest}
            onOpenWrapped={activeBudgetId ? onOpenWrapped : undefined}
            onOpenMonthClosing={onOpenMonthClosing}
            onOpenCsvImport={onOpenCsvImport}
            onExportCsv={onExportCsv}
            onExportPdf={onExportPdf}
            onExportAnnualPdf={onExportAnnualPdf}
            onExportJson={onExportJson}
          />
        </Suspense>
      )}

      {activePeriod && isReconcileBalanceOpen && onCloseReconcileBalance && (
        <Suspense fallback={null}>
          <ReconcileBalanceSheet
            isOpen={isReconcileBalanceOpen}
            onClose={onCloseReconcileBalance}
            budgetId={activeBudgetId ?? undefined}
            periodId={activePeriod.id}
            estimatedBalance={activeBalance}
            envelopes={envelopes}
            isPeriodClosed={Boolean(activePeriod.closedAt)}
            onToggleEnvelopePaid={onToggleEnvelopePaid}
            onQuickAddExpense={onQuickAddExpenseFromReconcile}
          />
        </Suspense>
      )}

      {activeBudgetId && activePeriod && isPredictionsOpen && onClosePredictions && (
        <Suspense fallback={null}>
          <PredictionsSheet
            isOpen={isPredictionsOpen}
            onClose={onClosePredictions}
            budgetId={activeBudgetId}
            periodId={activePeriod.id}
            isPeriodClosed={Boolean(activePeriod.closedAt)}
            onApplyCalibration={onApplyCalibration}
            onMarkRecurring={onMarkRecurring}
            onCoverOverspend={onCoverOverspend}
          />
        </Suspense>
      )}

      {isDashboardConfigOpen && (
        <Suspense fallback={null}>
          <BudgetDashboardConfigSheet
            isOpen={isDashboardConfigOpen}
            onClose={onCloseDashboardConfig}
            dashboardLayout={dashboardLayout}
            budgetViewMode={budgetViewMode}
            isSharedBudget={isSharedBudget}
            isSaving={isSavingLayout}
            onSave={async (layout, nextViewMode) => {
              await onSaveDashboardLayout({
                layout,
                budgetViewMode: nextViewMode
              });
            }}
          />
        </Suspense>
      )}
    </>
  );
}
```

---

## `frontend/src/features/budget/BudgetSettingsSheet.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { Calendar, Database, Settings, Users } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import {
  createBudget,
  deleteBudget,
  generateBudgetInvite,
  removeBudgetMember,
  updateBudget,
  updateContributionSplit
} from '../../services/budget.service';
import type {
  BudgetMemberRole,
  BudgetPeriod,
  BudgetSpace,
  BudgetType,
  BudgetViewMode,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../../types/budget.types';
import { ApplePayShortcutGuideSheet } from './ApplePayShortcutGuideSheet';
import { BudgetTemplatesSheet } from './templates/BudgetTemplatesSheet';
import { JsonImportSheet } from './export/JsonImportSheet';
import { PayeeRulesSheet } from './rules/PayeeRulesSheet';
import { BudgetDangerZone } from './settings/BudgetDangerZone';
import { BudgetDataSection } from './settings/BudgetDataSection';
import { BudgetGeneralForm } from './settings/BudgetGeneralForm';
import { BudgetMembersSection } from './settings/BudgetMembersSection';
import { BudgetSmartToolsSection } from './settings/BudgetSmartToolsSection';

export interface BudgetSettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budget: BudgetSpace | null;
  initialMode?: 'edit' | 'create';
  canDelete: boolean;
  currentUserId?: string;
  activePeriod?: BudgetPeriod | null;
  activeAnalytics?: PeriodAnalytics | null;
  activeEnvelopes?: EnvelopeItem[];
  activeGoals?: SavingsGoalItem[];
  onBudgetCreated: (budget: BudgetSpace) => void;
  onBudgetDeleted: (budgetId: string) => void;
  onOpenCalculator?: (budget: BudgetSpace) => void;
  budgetViewMode?: BudgetViewMode;
}

/**
 * Tiroir de configuration d'un espace budgétaire (ouvert via le bouton `•••` du BudgetSwitcher)
 * ou création d'un nouvel espace personnel / partagé.
 */
export function BudgetSettingsSheet({
  isOpen,
  onClose,
  budget,
  initialMode = 'edit',
  canDelete,
  currentUserId,
  activePeriod,
  activeAnalytics,
  activeEnvelopes = [],
  activeGoals = [],
  onBudgetCreated,
  onBudgetDeleted,
  onOpenCalculator,
  budgetViewMode = 'advanced'
}: BudgetSettingsSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const isAdvancedMode = budgetViewMode === 'advanced';
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<'edit' | 'create'>(initialMode);
  const [activeBudgetState, setActiveBudgetState] = useState<BudgetSpace | null>(budget);
  const [name, setName] = useState('');
  const [type, setType] = useState<BudgetType>('personal');
  const [budgetStartDay, setBudgetStartDay] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isMemberBusy, setIsMemberBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isJsonImportOpen, setIsJsonImportOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isPayeeRulesOpen, setIsPayeeRulesOpen] = useState(false);
  const [isApplePayGuideOpen, setIsApplePayGuideOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'general' | 'members' | 'data'>('general');

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setActiveSection('general');
    setActiveBudgetState(budget);
    setError(null);
    setConfirmDelete(false);

    if (initialMode === 'edit' && budget) {
      setName(budget.name);
      setType(budget.type);
      setBudgetStartDay(budget.budgetStartDay);
    } else {
      setName('');
      setType('shared');
      setBudgetStartDay(1);
    }
  }, [isOpen, initialMode, budget]);

  const currentBudget = activeBudgetState ?? budget;
  const isOwner = Boolean(currentBudget && currentUserId && currentBudget.ownerId === currentUserId);
  const isDirty =
    mode === 'create'
      ? Boolean(name.trim())
      : Boolean(
          currentBudget &&
            (name.trim() !== currentBudget.name.trim() ||
              budgetStartDay !== currentBudget.budgetStartDay)
        );

  const cyclePreviewText =
    budgetStartDay === 1
      ? t('settingsCyclePreviewFullMonth')
      : t('settingsCyclePreview', {
          start: budgetStartDay,
          end: budgetStartDay - 1
        });

  const cycleBadgeText =
    currentBudget && currentBudget.budgetStartDay === 1
      ? t('settingsCycleBadgeFullMonth')
      : currentBudget
        ? t('settingsCycleBadge', {
            start: currentBudget.budgetStartDay,
            end: currentBudget.budgetStartDay - 1
          })
        : '';

  const membersCount = currentBudget?.members?.length ?? 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError(t('settingsNameRequiredError'));
      return;
    }

    if (!Number.isInteger(budgetStartDay) || budgetStartDay < 1 || budgetStartDay > 31) {
      setError(t('settingsStartDayRangeError'));
      return;
    }

    setIsSaving(true);
    try {
      if (mode === 'create') {
        const created = await createBudget({
          name: name.trim(),
          type,
          budgetStartDay
        });
        await queryClient.invalidateQueries({ queryKey: ['budgets'] });
        onBudgetCreated(created);
        onClose();
      } else if (budget) {
        await updateBudget(budget.id, {
          name: name.trim(),
          budgetStartDay
        });
        await queryClient.invalidateQueries({ queryKey: ['budgets'] });
        onClose();
      }
    } catch (err) {
      setError(getApiErrorMessage(err, t('settingsSaveError')));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!budget) return;
    setError(null);
    setIsSaving(true);
    try {
      await deleteBudget(budget.id);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      onBudgetDeleted(budget.id);
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err, t('settingsDeleteError')));
    } finally {
      setIsSaving(false);
    }
  };

  const handleRegenerateInvite = async () => {
    if (!currentBudget) return;
    setError(null);
    setIsMemberBusy(true);
    try {
      const response = await generateBudgetInvite(currentBudget.id);
      setActiveBudgetState(response.budget);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
    } catch (err) {
      setError(getApiErrorMessage(err, t('settingsInviteError')));
    } finally {
      setIsMemberBusy(false);
    }
  };

  const handleChangeMemberRole = async (
    targetUserId: string,
    role: Extract<BudgetMemberRole, 'editor' | 'viewer'>
  ) => {
    if (!currentBudget) return;
    setError(null);
    setIsMemberBusy(true);
    try {
      const response = await updateContributionSplit(currentBudget.id, {
        contributionMode: currentBudget.contributionMode,
        members: [{ userId: targetUserId, role }]
      });
      setActiveBudgetState(response.budget);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
    } catch (err) {
      setError(getApiErrorMessage(err, t('settingsMemberRoleError')));
    } finally {
      setIsMemberBusy(false);
    }
  };

  const handleRemoveMember = async (targetUserId: string) => {
    if (!currentBudget) return;
    setError(null);
    setIsMemberBusy(true);
    try {
      const response = await removeBudgetMember(currentBudget.id, targetUserId);
      setActiveBudgetState(response.budget);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      if (targetUserId === currentUserId) {
        onBudgetDeleted(currentBudget.id);
        onClose();
      }
    } catch (err) {
      setError(getApiErrorMessage(err, t('settingsRemoveMemberError')));
    } finally {
      setIsMemberBusy(false);
    }
  };

  const hasActiveSubSheet =
    isJsonImportOpen || isTemplatesOpen || isPayeeRulesOpen || isApplePayGuideOpen;

  return (
    <>
      <BottomSheet
        isOpen={isOpen && !hasActiveSubSheet}
        onClose={onClose}
        title={mode === 'create' ? t('settingsTitleCreate') : t('settingsTitleEdit')}
      >
        <div className="space-y-4 pb-2">
          {mode === 'edit' && currentBudget ? (
            <div className="rounded-2xl border border-violet-100 bg-violet-50/60 px-3.5 py-2.5 dark:border-violet-900/50 dark:bg-violet-950/30">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                  {currentBudget.name}
                </p>
                <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 shadow-xs dark:bg-slate-900 dark:text-violet-300">
                  {currentBudget.type === 'shared'
                    ? `${t('settingsTypeShared')} · ${
                        membersCount <= 1
                          ? t('settingsMembersCountOne')
                          : t('settingsMembersCountMany', { count: membersCount })
                      }`
                    : t('settingsTypePersonal')}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>{cycleBadgeText}</span>
              </p>
            </div>
          ) : null}

          {mode === 'edit' && currentBudget ? (
            <div
              role="tablist"
              aria-label={t('settingsTabsAria')}
              className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80"
            >
              {(
                [
                  { id: 'general', label: t('settingsTabGeneral'), icon: Settings },
                  {
                    id: 'members',
                    label:
                      membersCount > 0
                        ? `${t('settingsTabMembers')} (${membersCount})`
                        : t('settingsTabMembers'),
                    icon: Users
                  },
                  { id: 'data', label: t('settingsTabData'), icon: Database }
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const isSelected = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSection(id)}
                    className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {mode === 'create' || activeSection === 'general' ? (
            <BudgetGeneralForm
              mode={mode}
              name={name}
              type={type}
              budgetStartDay={budgetStartDay}
              cyclePreviewText={cyclePreviewText}
              error={error}
              isSaving={isSaving}
              isDirty={isDirty}
              onNameChange={setName}
              onTypeChange={setType}
              onBudgetStartDayChange={setBudgetStartDay}
              onSubmit={handleSubmit}
            />
          ) : null}

          {mode === 'edit' && currentBudget && activeSection === 'general' ? (
            <div className="space-y-4">
              {isAdvancedMode ? (
                <BudgetSmartToolsSection
                  onOpenTemplates={() => setIsTemplatesOpen(true)}
                  onOpenPayeeRules={() => setIsPayeeRulesOpen(true)}
                  onOpenApplePayGuide={() => setIsApplePayGuideOpen(true)}
                />
              ) : null}

              {canDelete && isOwner ? (
                <BudgetDangerZone
                  budgetName={currentBudget.name}
                  confirmDelete={confirmDelete}
                  isSaving={isSaving}
                  onRequestDelete={() => setConfirmDelete(true)}
                  onCancelDelete={() => setConfirmDelete(false)}
                  onConfirmDelete={handleDelete}
                />
              ) : null}
            </div>
          ) : null}

          {mode === 'edit' && currentBudget && activeSection === 'members' ? (
            <BudgetMembersSection
              budget={currentBudget}
              currentUserId={currentUserId}
              isMemberBusy={isMemberBusy}
              onChangeMemberRole={handleChangeMemberRole}
              onRemoveMember={handleRemoveMember}
              onRegenerateInvite={handleRegenerateInvite}
              onOpenCalculator={
                onOpenCalculator
                  ? () => {
                      onClose();
                      onOpenCalculator(currentBudget);
                    }
                  : undefined
              }
            />
          ) : null}

          {mode === 'edit' && currentBudget && activeSection === 'data' ? (
            <BudgetDataSection
              budget={currentBudget}
              activePeriod={activePeriod}
              activeAnalytics={activeAnalytics}
              activeEnvelopes={activeEnvelopes}
              activeGoals={activeGoals}
              isAdvancedMode={isAdvancedMode}
              onOpenJsonImport={() => setIsJsonImportOpen(true)}
            />
          ) : null}
        </div>
      </BottomSheet>

      <JsonImportSheet
        isOpen={isJsonImportOpen}
        onClose={() => setIsJsonImportOpen(false)}
        activeBudget={currentBudget}
        canReplaceActiveBudget={isOwner}
        onBudgetRestored={(restoredBudget) => {
          onBudgetCreated(restoredBudget);
          setIsJsonImportOpen(false);
          onClose();
        }}
      />
      {isAdvancedMode ? (
        <>
          <BudgetTemplatesSheet
            isOpen={isTemplatesOpen}
            onClose={() => setIsTemplatesOpen(false)}
            budgetId={currentBudget?.id ?? null}
            activePeriodId={
              activePeriod && currentBudget && activePeriod.budgetId === currentBudget.id
                ? activePeriod.id
                : null
            }
            activePeriodLabel={
              activePeriod && currentBudget && activePeriod.budgetId === currentBudget.id
                ? activePeriod.label
                : undefined
            }
            availableEnvelopes={activeEnvelopes
              .filter((e) => e.pillar === 'variable_envelope' || e.pillar === 'savings')
              .map((e) => ({
                id: e.id,
                pillar: e.pillar as 'variable_envelope' | 'savings',
                name: e.name,
                icon: e.icon,
                color: e.color,
                allocatedAmount: e.allocatedAmount,
                ...(e.linkedGoalId ? { linkedGoalId: e.linkedGoalId } : {})
              }))}
          />
          <PayeeRulesSheet
            isOpen={isPayeeRulesOpen}
            onClose={() => setIsPayeeRulesOpen(false)}
            budgetId={currentBudget?.id ?? null}
            availableEnvelopes={activeEnvelopes
              .filter((e) => e.pillar === 'variable_envelope')
              .map((e) => ({ id: e.id, name: e.name, icon: e.icon }))}
          />
          <ApplePayShortcutGuideSheet
            isOpen={isApplePayGuideOpen}
            onClose={() => setIsApplePayGuideOpen(false)}
          />
        </>
      ) : null}
    </>
  );
}
```

---

## `frontend/src/features/budget/BudgetSubViewSwitcher.tsx`

```tsx
import { SlidersHorizontal } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { BudgetSubViewId } from '../../types/budget.types';
import { triggerHaptic } from '../../utils/haptics';

export interface BudgetSubViewSwitcherProps {
  visibleSubViews: BudgetSubViewId[];
  activeSubView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  hasRecommendedRitual?: boolean;
  onOpenTools: () => void;
}

/**
 * Barre segmentée de navigation entre les sous-vues Budget (Aujourd'hui / Synthèse / Calendrier / Patrimoine)
 * accompagnée du bouton d'accès aux outils et à la personnalisation.
 */
export function BudgetSubViewSwitcher({
  visibleSubViews,
  activeSubView,
  onChangeSubView,
  hasRecommendedRitual = false,
  onOpenTools
}: BudgetSubViewSwitcherProps) {
  const { t } = useTranslation('budget');
  const { t: tTools } = useTranslation('budgetToolsDomain');

  return (
    <div className="flex items-center gap-2">
      <div
        role="tablist"
        aria-label={t('subViews.synthese')}
        className="flex flex-1 items-center gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800"
      >
        {visibleSubViews.map((view) => (
          <button
            key={view}
            type="button"
            role="tab"
            aria-selected={activeSubView === view}
            onClick={() => {
              if (activeSubView !== view) triggerHaptic('light');
              onChangeSubView(view);
            }}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
              activeSubView === view
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {t(`subViews.${view}`)}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          triggerHaptic('light');
          onOpenTools();
        }}
        aria-label={tTools('budgetToolsBtn')}
        title={tTools('budgetToolsBtn')}
        className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        {hasRecommendedRitual ? (
          <span
            aria-hidden="true"
            data-testid="budget-tools-indicator"
            className="absolute right-2 top-2 h-2 w-2 rounded-full bg-eparnio-violet ring-2 ring-white dark:ring-slate-800"
          />
        ) : null}
      </button>
    </div>
  );
}
```

---

## `frontend/src/features/budget/BudgetSynthesisSection.tsx`

```tsx
import { lazy, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type {
  AllocationTarget,
  BudgetPeriod,
  DashboardLayout,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import type {
  ContextualNudgeId,
  GettingStartedChecklistResult,
  TopBudgetBannerId
} from '../../utils/progressiveDisclosure';
import { AnomalousExpensesCard } from '../analytics/AnomalousExpensesCard';
import { ContextualNudgeBanner } from '../analytics/ContextualNudgeBanner';
import { GettingStartedCard } from '../analytics/GettingStartedCard';
import type { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import type { MonthlyInsights as MonthlyInsightsComponent } from '../analytics/MonthlyInsights';
import { PendingReimbursementsCard } from '../analytics/PendingReimbursementsCard';
import type { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import type { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';

const MonthlyInsights = lazy(() =>
  import('../analytics/MonthlyInsights').then((m) => ({ default: m.MonthlyInsights }))
);

type MonthlyInsightsProps = ComponentProps<typeof MonthlyInsightsComponent>;

export interface BudgetSynthesisSectionProps {
  topBanner: TopBudgetBannerId | null;
  gettingStartedChecklist: GettingStartedChecklistResult;
  activeNudge: ContextualNudgeId | null;
  onDismissChecklist: () => void;
  onNudgeAction: (id: ContextualNudgeId) => void;
  onDismissNudge: (id: ContextualNudgeId) => void;
  showReimbursements: boolean;
  showMilestones: boolean;
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  currentUserId: string;
  activeBalance: number;
  emergencyFundAmount: number;
  hasLiquidAssets: boolean;
  resolvedAnalytics: MonthlyInsightsProps['analytics'];
  trends: NonNullable<MonthlyInsightsProps['trends']>;
  anomalies: NonNullable<MonthlyInsightsProps['anomalies']>;
  tags: ComponentProps<typeof TagAnalyticsCard>['tags'];
  weeklyDigest: ComponentProps<typeof WeeklyDigestCard>['digest'] | null;
  milestones: ComponentProps<typeof HabitMilestonesCard>['milestones'] | null;
  budgetViewMode: 'essential' | 'advanced';
  dashboardLayout?: DashboardLayout;
  isAutoBalancing: boolean;
  isSavingAllocationTarget: boolean;
  onDismissAnomaly?: MonthlyInsightsProps['onDismissAnomaly'];
  onOpenCalculator?: () => void;
  onOpenWeeklyDigest: () => void;
  onSelectTag: (tag: string) => void;
  onAutoBalanceToEnvelope: MonthlyInsightsProps['onAutoBalanceToEnvelope'];
  onAutoBalanceToGoal: MonthlyInsightsProps['onAutoBalanceToGoal'];
  onNavigateToTab: (tab: TabId) => void;
  onUpdateAllocationTarget?: (target: AllocationTarget) => Promise<void>;
  onApplyRecalibration: (envelopeId: string, suggestedAllocated: number) => Promise<void>;
}

/**
 * Sous-vue « Synthèse » de l'onglet Budget : bandeau contextuel prioritaire,
 * remboursements attendus et tableau de bord analytique `MonthlyInsights`.
 */
export function BudgetSynthesisSection({
  topBanner,
  gettingStartedChecklist,
  activeNudge,
  onDismissChecklist,
  onNudgeAction,
  onDismissNudge,
  showReimbursements,
  showMilestones,
  activeBudget,
  activePeriod,
  envelopes,
  goals,
  currentUserId,
  activeBalance,
  emergencyFundAmount,
  hasLiquidAssets,
  resolvedAnalytics,
  trends,
  anomalies,
  tags,
  weeklyDigest,
  milestones,
  budgetViewMode,
  dashboardLayout,
  isAutoBalancing,
  isSavingAllocationTarget,
  onDismissAnomaly,
  onOpenCalculator,
  onOpenWeeklyDigest,
  onSelectTag,
  onAutoBalanceToEnvelope,
  onAutoBalanceToGoal,
  onNavigateToTab,
  onUpdateAllocationTarget,
  onApplyRecalibration
}: BudgetSynthesisSectionProps) {
  return (
    <>
      {topBanner === 'getting_started' ? (
        <GettingStartedCard
          checklist={gettingStartedChecklist}
          onNavigateToTab={onNavigateToTab}
          onDismiss={onDismissChecklist}
        />
      ) : topBanner === 'anomalies' && onDismissAnomaly ? (
        <AnomalousExpensesCard anomalies={anomalies} onDismiss={onDismissAnomaly} />
      ) : topBanner === 'contextual_nudge' && activeNudge ? (
        <ContextualNudgeBanner
          nudgeId={activeNudge}
          onAction={onNudgeAction}
          onDismiss={onDismissNudge}
        />
      ) : null}

      {showReimbursements && activeBudget ? (
        <PendingReimbursementsCard budgetId={activeBudget.id} />
      ) : null}

      <MonthlyInsights
        analytics={resolvedAnalytics}
        envelopes={envelopes}
        trends={trends}
        totalSavingsGoals={goals.reduce((sum, goal) => sum + goal.currentAmount, 0)}
        emergencyFundAmount={emergencyFundAmount}
        hasLiquidAssets={hasLiquidAssets}
        currentUserId={currentUserId}
        isPeriodClosed={Boolean(activePeriod?.closedAt)}
        periodClosedAt={activePeriod?.closedAt}
        anomalies={topBanner === 'anomalies' ? [] : anomalies}
        onDismissAnomaly={onDismissAnomaly}
        milestones={milestones}
        showMilestones={showMilestones}
        onOpenCalculator={onOpenCalculator}
        goals={goals}
        isAutoBalancing={isAutoBalancing}
        onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
        onAutoBalanceToGoal={onAutoBalanceToGoal}
        onNavigateToTab={onNavigateToTab}
        budgetViewMode={budgetViewMode}
        dashboardLayout={dashboardLayout}
        allocationTarget={activeBudget?.allocationTarget}
        onUpdateAllocationTarget={onUpdateAllocationTarget}
        isSavingAllocationTarget={isSavingAllocationTarget}
        onApplyRecalibration={onApplyRecalibration}
        weeklyDigest={weeklyDigest}
        onOpenWeeklyDigest={onOpenWeeklyDigest}
        tags={tags}
        onSelectTag={onSelectTag}
        activeBalance={activeBalance}
      />
    </>
  );
}
```

---

## `frontend/src/features/budget/BudgetTodayView.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarClock, Check, Pin, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { usePerfectZeroCelebration } from '../../hooks/usePerfectZeroCelebration';
import { getLanguage, useTranslation } from '../../i18n';
import { fetchCashFlowForecast, formatDateKeyDDMMYYYY } from '../../services/calendar.service';
import { getPeriodPredictions } from '../../services/period.service';
import type { EnvelopeItem, PeriodAnalytics, QuickTemplateItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import { getNextUpcomingFixedCharge, selectTopDailyEnvelopes } from '../../utils/todayView';

export interface BudgetTodayViewProps {
  dailyBudget: PeriodAnalytics['dailyBudget'];
  remainingToAllocate: number;
  variableEnvelopes: EnvelopeItem[];
  fixedCharges: EnvelopeItem[];
  pinnedEnvelopeNames?: string[];
  quickTemplates?: QuickTemplateItem[];
  onSavePinnedEnvelopes?: (names: string[]) => Promise<void> | void;
  onSelectEnvelopeForExpense?: (envelope: EnvelopeItem) => void;
  onToggleFixedChargePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onInstantQuickAdd?: (
    template: QuickTemplateItem,
    envelope: EnvelopeItem
  ) => Promise<{ transactionId?: string } | void> | void;
  onUndoInstantQuickAdd?: (transactionId: string) => Promise<void> | void;
  onOpenQuickAdd?: () => void;
  onGoToSynthese?: () => void;
  budgetId?: string;
  periodId?: string;
  plannedIncome?: number;
  isPeriodClosed?: boolean;
  onGoToCalendar?: () => void;
  onOpenPredictions?: () => void;
}

const PERFECT_ZERO_CONFETTI = [
  { x: '-18px', y: '-16px', color: '#34D399', delay: '0ms' },
  { x: '0px', y: '-22px', color: '#FDE047', delay: '40ms' },
  { x: '18px', y: '-16px', color: '#C4B5FD', delay: '80ms' },
  { x: '-22px', y: '8px', color: '#60A5FA', delay: '60ms' },
  { x: '22px', y: '8px', color: '#6EE7B7', delay: '100ms' },
  { x: '6px', y: '18px', color: '#FBBF24', delay: '120ms' }
] as const;

export function BudgetTodayView({
  dailyBudget,
  remainingToAllocate,
  variableEnvelopes,
  fixedCharges,
  pinnedEnvelopeNames = [],
  quickTemplates = [],
  onSavePinnedEnvelopes,
  onSelectEnvelopeForExpense,
  onToggleFixedChargePaid,
  onInstantQuickAdd,
  onUndoInstantQuickAdd,
  onGoToSynthese,
  budgetId,
  periodId,
  plannedIncome = 0,
  isPeriodClosed = false,
  onGoToCalendar,
  onOpenPredictions
}: BudgetTodayViewProps) {
  const { t } = useTranslation('budget');
  const { t: tCommon } = useTranslation('common');
  const { t: tTools } = useTranslation('budgetToolsDomain');
  const isEn = getLanguage() === 'en';
  const { isCelebrating: isPerfectZeroCelebrating, showConfetti: showPerfectZeroConfetti } =
    usePerfectZeroCelebration({
      periodId,
      remainingToAllocate,
      plannedIncome,
      isPeriodClosed
    });

  const { data: forecast3m } = useQuery({
    queryKey: ['cashflow-forecast', budgetId, 3, 'all', undefined],
    queryFn: () => fetchCashFlowForecast(budgetId!, 3),
    enabled: Boolean(budgetId),
    staleTime: 5 * 60_000,
  });

  const upcomingMajorEvent30d = useMemo(() => {
    if (!forecast3m?.majorEvents?.length) return null;
    const startMs = Date.parse(`${forecast3m.startDateKey}T00:00:00Z`);
    if (Number.isNaN(startMs)) return null;
    const limitMs = startMs + 30 * 86_400_000;
    return (
      forecast3m.majorEvents.find((ev) => {
        if (ev.kind !== 'periodic') return false;
        const evMs = Date.parse(`${ev.dateKey}T00:00:00Z`);
        return !Number.isNaN(evMs) && evMs >= startMs && evMs <= limitMs;
      }) ?? null
    );
  }, [forecast3m]);

  const hasOverdraftRisk = Boolean(forecast3m && forecast3m.minBalanceWithVariables < 0);
  const [isPinSheetOpen, setIsPinSheetOpen] = useState(false);
  const [draftPinned, setDraftPinned] = useState<string[]>(pinnedEnvelopeNames);
  const [isSavingPins, setIsSavingPins] = useState(false);
  const [busyTemplateId, setBusyTemplateId] = useState<string | null>(null);
  const [instantToast, setInstantToast] = useState<{
    label: string;
    amount: number;
    transactionId?: string;
  } | null>(null);

  useEffect(() => {
    if (!instantToast) return;
    const timer = window.setTimeout(() => setInstantToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [instantToast]);

  const instantFavorites = useMemo(() => {
    if (!onInstantQuickAdd || quickTemplates.length === 0) return [];
    const normalize = (v: string) =>
      v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    return quickTemplates
      .filter((tpl) => typeof tpl.defaultAmount === 'number' && tpl.defaultAmount > 0)
      .map((tpl) => {
        const matched = variableEnvelopes.find(
          (env) => normalize(env.name) === normalize(tpl.envelopeName)
        );
        return matched ? { template: tpl, envelope: matched } : null;
      })
      .filter(
        (entry): entry is { template: QuickTemplateItem; envelope: EnvelopeItem } => entry !== null
      )
      .slice(0, 4);
  }, [onInstantQuickAdd, quickTemplates, variableEnvelopes]);

  const handleInstantTap = async (template: QuickTemplateItem, envelope: EnvelopeItem) => {
    if (!onInstantQuickAdd || busyTemplateId) return;
    setBusyTemplateId(template.id);
    try {
      const result = await onInstantQuickAdd(template, envelope);
      triggerHaptic('success');
      setInstantToast({
        label: template.label,
        amount: template.defaultAmount ?? 0,
        transactionId: result?.transactionId
      });
    } finally {
      setBusyTemplateId(null);
    }
  };

  const handleUndoInstant = async () => {
    if (!instantToast?.transactionId || !onUndoInstantQuickAdd) {
      setInstantToast(null);
      return;
    }
    const txId = instantToast.transactionId;
    setInstantToast(null);
    await onUndoInstantQuickAdd(txId);
  };

  const topEnvelopes = useMemo(
    () => selectTopDailyEnvelopes(variableEnvelopes, pinnedEnvelopeNames, 3),
    [variableEnvelopes, pinnedEnvelopeNames]
  );

  const upcomingFixed = useMemo(
    () => getNextUpcomingFixedCharge(fixedCharges),
    [fixedCharges]
  );

  const { data: predictionsData } = useQuery({
    queryKey: ['period-predictions', budgetId, periodId],
    queryFn: () => getPeriodPredictions(budgetId!, periodId!),
    enabled: Boolean(budgetId && periodId && !isPeriodClosed && onOpenPredictions),
    staleTime: 60_000
  });
  const topAtRiskEnvelope = useMemo(() => {
    const preds = predictionsData?.predictions;
    if (!preds || !preds.hasEnoughHistory || preds.landing.atRiskEnvelopesCount === 0) return null;
    return preds.landing.envelopes.find((e) => e.willOverrun) ?? null;
  }, [predictionsData]);

  const isBalanced = Math.abs(remainingToAllocate) < 0.01;

  const openPinSheet = () => {
    setDraftPinned(pinnedEnvelopeNames);
    setIsPinSheetOpen(true);
  };

  const toggleDraftPin = (name: string) => {
    setDraftPinned((prev) => {
      if (prev.includes(name)) {
        return prev.filter((item) => item !== name);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, name];
    });
  };

  const handleSavePins = async () => {
    if (!onSavePinnedEnvelopes) return;
    setIsSavingPins(true);
    try {
      await onSavePinnedEnvelopes(draftPinned);
      setIsPinSheetOpen(false);
    } finally {
      setIsSavingPins(false);
    }
  };

  const topAlertKind: 'overdraft' | 'fixed_charge' | 'major_event' | null =
    forecast3m && hasOverdraftRisk
      ? 'overdraft'
      : upcomingFixed
        ? 'fixed_charge'
        : forecast3m && upcomingMajorEvent30d
          ? 'major_event'
          : null;

  return (
    <>
      <div className="space-y-3">
        {/* Bloc 1 — Reste du jour (Hero + CTA saisie rapide intégré) */}
        <Card className="bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white border-0 shadow-md space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-white/80">{t('today.dailyAvailable')}</p>
              <p
                className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums"
                data-sensitive-amount="true"
              >
                {formatCurrency(dailyBudget.dailyAmount)}
                <span className="ml-1 text-sm font-semibold text-white/80">{t('today.perDay')}</span>
              </p>
              <p className="mt-1 text-xs text-white/80">
                {dailyBudget.daysRemaining > 0
                  ? t('today.daysRemaining', { days: dailyBudget.daysRemaining })
                  : t('today.lastDay')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onGoToSynthese?.();
              }}
              data-perfect-zero-celebrating={isPerfectZeroCelebrating ? 'true' : undefined}
              className={`relative min-h-[36px] shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                isBalanced
                  ? `bg-emerald-400/25 text-emerald-100 hover:bg-emerald-400/35 ${
                      isPerfectZeroCelebrating
                        ? 'animate-eparnio-celebrate ring-2 ring-emerald-200/80'
                        : ''
                    }`
                  : 'bg-amber-400/25 text-amber-100 hover:bg-amber-400/35'
              }`}
            >
              {isPerfectZeroCelebrating ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                >
                  <span className="animate-eparnio-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
                </span>
              ) : null}
              {showPerfectZeroConfetti ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2"
                >
                  {PERFECT_ZERO_CONFETTI.map((dot, idx) => (
                    <span
                      key={idx}
                      className="animate-eparnio-confetti absolute h-1.5 w-1.5 rounded-full"
                      style={
                        {
                          backgroundColor: dot.color,
                          animationDelay: dot.delay,
                          '--confetti-x': dot.x,
                          '--confetti-y': dot.y
                        } as CSSProperties
                      }
                    />
                  ))}
                </span>
              ) : null}
              {isBalanced ? (
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {t('today.balanced')}
                </span>
              ) : (
                <span data-sensitive-amount="true">
                  {t('today.toAllocate', { amount: formatCurrency(Math.abs(remainingToAllocate)) })}
                </span>
              )}
            </button>
          </div>
        </Card>

        {/* Bandeau d'alerte unique prioritaire (placé sous la carte Hero pour éviter tout CLS) */}
        {!topAlertKind && topAtRiskEnvelope && onOpenPredictions ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onOpenPredictions();
            }}
            className="flex w-full items-center justify-between gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-3.5 py-2.5 text-left text-xs text-amber-900 transition-colors hover:bg-amber-100/80 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200"
          >
            <div className="flex min-w-0 items-center gap-2">
              <CalendarClock className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <p className="truncate font-semibold leading-snug">
                {getLanguage() === 'en'
                  ? `At this pace, ${topAtRiskEnvelope.name} may exceed by ${formatCurrency(Math.abs(topAtRiskEnvelope.projectedDelta))}`
                  : `À ce rythme, ${topAtRiskEnvelope.name} risque de dépasser de ${formatCurrency(Math.abs(topAtRiskEnvelope.projectedDelta))}`}
              </p>
            </div>
            <span className="shrink-0 font-bold text-amber-700 dark:text-amber-300">
              {getLanguage() === 'en' ? 'View' : 'Voir'}
            </span>
          </button>
        ) : null}
        {topAlertKind === 'overdraft' && forecast3m ? (
          <div
            role="alert"
            className="flex items-center justify-between gap-2.5 rounded-2xl border border-red-200/80 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <div className="flex min-w-0 items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
              <p className="font-semibold leading-snug">
                {tTools('todayForecastOverdraftTitle', {
                  amount: formatCurrency(forecast3m.minBalanceWithVariables),
                  date: formatDateKeyDDMMYYYY(forecast3m.minBalanceWithVariablesDate),
                })}
              </p>
            </div>
            {onGoToCalendar && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onGoToCalendar();
                }}
                className="shrink-0 rounded-xl bg-red-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-red-700"
              >
                {tTools('todayForecastViewCurveBtn')}
              </button>
            )}
          </div>
        ) : topAlertKind === 'fixed_charge' && upcomingFixed ? (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-2.5 dark:border-amber-900/60 dark:bg-amber-950/40"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-amber-900 dark:text-amber-100">
                {upcomingFixed.daysUntilDue < 0
                  ? `En retard (${Math.abs(upcomingFixed.daysUntilDue)} j) : `
                  : upcomingFixed.daysUntilDue === 0
                    ? "Aujourd'hui : "
                    : `Dans ${upcomingFixed.daysUntilDue} j : `}
                <span className="font-bold">{upcomingFixed.envelope.name}</span>
              </p>
              <p
                className="text-xs font-bold tabular-nums text-amber-700 dark:text-amber-300"
                data-sensitive-amount="true"
              >
                {formatCurrency(upcomingFixed.envelope.allocatedAmount)}
              </p>
            </div>
            {onToggleFixedChargePaid ? (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('success');
                  void onToggleFixedChargePaid(upcomingFixed.envelope);
                }}
                aria-label={`Pointer ${upcomingFixed.envelope.name} comme payée`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm transition-transform hover:bg-emerald-600 active:scale-95"
              >
                <Check className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : topAlertKind === 'major_event' && forecast3m && upcomingMajorEvent30d ? (
          <div
            role="alert"
            className="flex items-center justify-between gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <div className="flex min-w-0 items-start gap-2">
              <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <p className="font-semibold leading-snug">
                {tTools('todayForecastMajorEventTitle', {
                  label: `${upcomingMajorEvent30d.emoji} ${upcomingMajorEvent30d.label}`,
                  amount: formatCurrency(upcomingMajorEvent30d.amount),
                  date: formatDateKeyDDMMYYYY(upcomingMajorEvent30d.dateKey),
                })}
              </p>
            </div>
            {onGoToCalendar && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onGoToCalendar();
                }}
                className="shrink-0 rounded-xl bg-amber-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-amber-700"
              >
                {tTools('todayForecastViewCurveBtn')}
              </button>
            )}
          </div>
        ) : null}

        {instantToast && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            <span>
              {isEn
                ? `Added: ${instantToast.label} (${formatCurrency(instantToast.amount)})`
                : `Dépense ajoutée : ${instantToast.label} (${formatCurrency(instantToast.amount)})`}
            </span>
            {instantToast.transactionId && onUndoInstantQuickAdd && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  void handleUndoInstant();
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {isEn ? 'Undo' : 'Annuler'}
              </button>
            )}
          </div>
        )}

        {/* Bloc 2 — Favoris 1-tap & Top 3 enveloppes du quotidien */}
        <Card className="space-y-3">
          {instantFavorites.length > 0 && (
            <div className="space-y-1.5 border-b border-slate-100 pb-3 dark:border-slate-800">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <Zap className="h-3 w-3 text-amber-500" aria-hidden="true" />
                {isEn ? '1-Tap Favorites' : 'Favoris 1-Tap'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {instantFavorites.map(({ template, envelope }) => (
                  <button
                    key={template.id}
                    type="button"
                    disabled={busyTemplateId !== null}
                    onClick={() => void handleInstantTap(template, envelope)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/70 px-3 py-1 text-xs font-semibold text-slate-800 transition-colors hover:border-violet-300 hover:bg-violet-50/70 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-violet-600 dark:hover:bg-violet-950/50"
                  >
                    <span aria-hidden="true">{envelope.icon}</span>
                    <span>{template.label}</span>
                    <span className="tabular-nums text-violet-600 dark:text-violet-400" data-sensitive-amount="true">
                      {formatCurrency(template.defaultAmount ?? 0)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('today.dailyEnvelopesTitle')}
            </h2>
            {onSavePinnedEnvelopes && variableEnvelopes.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  openPinSheet();
                }}
                aria-label={t('today.pinSheetTitle')}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl px-2 py-1 text-xs font-semibold text-violet-600 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/40"
              >
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                {t('today.pinAction')}
              </button>
            ) : null}
          </div>

          {topEnvelopes.length === 0 ? (
            <p className="py-2 text-center text-xs text-slate-500 dark:text-slate-400">
              {t('today.emptyEnvelopes')}
            </p>
          ) : (
            <div className="space-y-2">
              {topEnvelopes.map((env) => {
                const available = env.allocatedAmount + (env.rolloverAmount ?? 0);
                const remaining = available - env.spentOrPaidAmount;
                const progressPct =
                  available > 0 ? Math.min(100, Math.max(0, (env.spentOrPaidAmount / available) * 100)) : 0;
                const isOver = remaining < 0;

                return (
                  <button
                    key={env.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic('light');
                      onSelectEnvelopeForExpense?.(env);
                    }}
                    className="flex min-h-[52px] w-full items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-violet-200 hover:bg-violet-50/40 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-violet-700"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-sm dark:bg-slate-900"
                      style={{ boxShadow: `0 0 0 2px ${env.color}` }}
                      aria-hidden="true"
                    >
                      {env.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                          {env.name}
                        </span>
                        <span
                          className={`shrink-0 text-xs font-bold tabular-nums ${
                            isOver
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                          data-sensitive-amount="true"
                        >
                          {formatCurrency(remaining)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${progressPct}%`,
                            backgroundColor: isOver ? '#EF4444' : env.color
                          }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
          </div>
        </Card>
      </div>

      <BottomSheet
        isOpen={isPinSheetOpen}
        onClose={() => setIsPinSheetOpen(false)}
        title={t('today.pinSheetTitle')}
      >
        <div className="space-y-4 pb-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('today.pinSheetDescription')}
          </p>
          <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
            {variableEnvelopes.map((env) => {
              const isPinned = draftPinned.includes(env.name);
              const isDisabled = !isPinned && draftPinned.length >= 3;
              return (
                <button
                  key={env.id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    triggerHaptic('light');
                    toggleDraftPin(env.name);
                  }}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-2xl border px-3 py-2 text-left text-xs font-semibold transition-colors disabled:opacity-40 ${
                    isPinned
                      ? 'border-violet-400 bg-violet-50 text-violet-900 dark:border-violet-600 dark:bg-violet-950/40 dark:text-violet-100'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span aria-hidden="true">{env.icon}</span>
                    <span className="truncate">{env.name}</span>
                  </span>
                  <Pin
                    className={`h-4 w-4 shrink-0 ${
                      isPinned ? 'text-violet-600 dark:text-violet-400' : 'text-slate-300 dark:text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <Button
            type="button"
            fullWidth
            onClick={() => {
              triggerHaptic('success');
              void handleSavePins();
            }}
            disabled={isSavingPins}
          >
            {isSavingPins ? tCommon('saving') : t('today.saveSelection')}
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
```

---

## `frontend/src/features/budget/BudgetToolsSheet.tsx`

```tsx
import {
  ArrowLeftRight,
  CalendarCheck2,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Landmark,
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
  onOpenPredictions?: () => void;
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
      className="flex min-h-[64px] w-full flex-col justify-between gap-1.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 text-left transition-colors hover:border-violet-200 hover:bg-violet-50/50 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-violet-700 dark:hover:bg-violet-950/30"
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
          aria-hidden="true"
        >
          {icon}
        </span>
        {badge ? (
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold leading-none ${badge.className}`}
          >
            {badge.label}
          </span>
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
        )}
      </div>
      <span className="min-w-0">
        <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-100">
          {title}
        </span>
        <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
          {description}
        </span>
      </span>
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
  onOpenPredictions,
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
  const isClosingRecommended =
    !isPeriodClosed && typeof daysRemaining === 'number' && daysRemaining <= 5;

  const triggerAndClose = (action?: () => void) => {
    if (!action) return;
    onClose();
    action();
  };

  const hasDisplaySection = Boolean(onOpenCustomize);
  const hasSimulateSection = Boolean(
    onOpenWhatIf || onOpenMonthComparator || onOpenReconcileBalance || onOpenPredictions
  );
  const hasReportsSection = Boolean(
    (hasWeeklyDigest && onOpenWeeklyDigest) || onOpenWrapped || onOpenMonthClosing
  );
  const hasExportsSection = Boolean(onExportPdf || onExportAnnualPdf || onExportCsv);
  // Rétrocompatibilité props (switch Essentiel/Détaillé retiré à l'étape 181)
  void budgetViewMode;
  void isSwitchingViewMode;
  void onSwitchViewMode;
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
            <div className="grid grid-cols-2 gap-2">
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
              {onOpenPredictions && (
                <ToolRow
                  icon={<TrendingUp className="h-4 w-4" />}
                  iconClassName="bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300"
                  title={language === 'en' ? 'Predictions & Calibration' : 'Prédictions & Calibrage'}
                  description={
                    language === 'en'
                      ? 'Landing, Base Zero & income range'
                      : 'Atterrissage, Base Zéro & revenus'
                  }
                  badge={{
                    label: language === 'en' ? 'New' : 'Nouveau',
                    className: 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300'
                  }}
                  onClick={() => triggerAndClose(onOpenPredictions)}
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
            <div className="grid grid-cols-2 gap-2">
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
            <div className="grid grid-cols-2 gap-2">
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
```

---

## `frontend/src/features/budget/CashFlowProjectionChart.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarClock, ChevronDown, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { useTranslation } from '../../i18n';
import {
  fetchCashFlowForecast,
  formatDateKeyDDMMYYYY,
  type CashFlowPoint,
  type ForecastEventSummary,
  type ForecastHorizonMonths,
} from '../../services/calendar.service';
import {
  applyWhatIfToForecast,
  type WhatIfScenarioType,
} from './whatIfForecast';

type ChartHorizon = 'cycle' | ForecastHorizonMonths;

interface CashFlowProjectionChartProps {
  budgetId?: string;
  curve: CashFlowPoint[];
  dailyVariablePace: number;
}

const HORIZON_OPTIONS: Array<{ key: ChartHorizon }> = [
  { key: 'cycle' },
  { key: 3 },
  { key: 6 },
  { key: 12 },
];

function formatEuro(amount: number): string {
  return `${amount.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} €`;
}

export function CashFlowProjectionChart({
  budgetId,
  curve,
  dailyVariablePace,
}: CashFlowProjectionChartProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const [horizon, setHorizon] = useState<ChartHorizon>('cycle');
  const [includeVariablePace, setIncludeVariablePace] = useState(false);
  const [includeVariablesMultiMonth, setIncludeVariablesMultiMonth] = useState(true);
  const [selectedAccountId, setSelectedAccountId] = useState<string>('all');
  const [customIncome, setCustomIncome] = useState<number | undefined>(undefined);
  const [isEditingIncome, setIsEditingIncome] = useState(false);
  const [incomeDraft, setIncomeDraft] = useState('');
  const [isWhatIfOpen, setIsWhatIfOpen] = useState(false);
  const [whatIfType, setWhatIfType] = useState<WhatIfScenarioType>('recurring_expense');
  const [whatIfAmountInput, setWhatIfAmountInput] = useState('');

  const isMultiMonth = horizon !== 'cycle' && Boolean(budgetId);

  const {
    data: forecast,
    isLoading: isForecastLoading,
    isError: isForecastError,
  } = useQuery({
    queryKey: ['cashflow-forecast', budgetId, horizon, selectedAccountId, customIncome],
    queryFn: () =>
      fetchCashFlowForecast(
        budgetId!,
        horizon as ForecastHorizonMonths,
        selectedAccountId !== 'all' ? selectedAccountId : undefined,
        customIncome
      ),
    enabled: isMultiMonth,
  });

  if (curve.length === 0 && !isMultiMonth) return null;

  const cycleChartData = curve.map((pt) => ({
    dateKey: pt.dateKey,
    shortDate: formatDateKeyDDMMYYYY(pt.dateKey).slice(0, 5),
    fullDate: formatDateKeyDDMMYYYY(pt.dateKey),
    realizedBalance: pt.realizedBalance,
    projectedValue: includeVariablePace
      ? pt.projectedBalanceWithVariablePace
      : pt.projectedBalance,
    eventsSummary: [] as ForecastEventSummary[],
  }));

  const multiMonthChartData = (forecast?.points ?? []).map((pt) => ({
    dateKey: pt.dateKey,
    shortDate: formatDateKeyDDMMYYYY(pt.dateKey).slice(0, 5),
    fullDate: formatDateKeyDDMMYYYY(pt.dateKey),
    realizedBalance: null as number | null,
    projectedValue: includeVariablesMultiMonth
      ? pt.projectedBalanceWithVariables
      : pt.projectedBalance,
    eventsSummary: pt.eventsSummary,
  }));

  const parsedWhatIfAmount = Number(whatIfAmountInput.replace(',', '.'));
  const hasActiveWhatIf =
    isMultiMonth &&
    isWhatIfOpen &&
    Number.isFinite(parsedWhatIfAmount) &&
    parsedWhatIfAmount > 0;

  const whatIfResult = hasActiveWhatIf
    ? applyWhatIfToForecast(multiMonthChartData, {
        type: whatIfType,
        amount: parsedWhatIfAmount,
      })
    : null;

  const chartData = isMultiMonth
    ? multiMonthChartData.map((pt, idx) => ({
        ...pt,
        simulatedValue: whatIfResult ? whatIfResult.points[idx]?.simulatedValue : undefined,
      }))
    : cycleChartData.map((pt) => ({
        ...pt,
        simulatedValue: undefined as number | undefined,
      }));

  const finalBalance = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.endBalanceWithVariables ?? 0)
      : (forecast?.endBalance ?? 0)
    : (cycleChartData[cycleChartData.length - 1]?.projectedValue ?? 0);

  const minBalance = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.minBalanceWithVariables ?? 0)
      : (forecast?.minBalance ?? 0)
    : Math.min(...cycleChartData.map((pt) => pt.projectedValue), 0);

  const minBalanceDate = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.minBalanceWithVariablesDate ?? '')
      : (forecast?.minBalanceDate ?? '')
    : '';

  const overdraftDaysCount = isMultiMonth
    ? includeVariablesMultiMonth
      ? (forecast?.overdraftDaysCountWithVariables ?? 0)
      : (forecast?.overdraftDaysCount ?? 0)
    : 0;

  const hasNegativeDip = isMultiMonth
    ? minBalance < 0
    : cycleChartData.some((pt) => pt.projectedValue < 0);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 space-y-3">
      {/* En-tête + badge creux */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {isMultiMonth
              ? t('forecastTitleMulti', { months: horizon })
              : t('forecastTitleCycle')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isMultiMonth
              ? t('forecastEndMultiLabel', { months: horizon })
              : t('forecastEndCycleLabel')}
            <span
              className={`font-bold tabular-nums ${
                finalBalance >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-500 dark:text-red-400'
              }`}
            >
              {formatEuro(finalBalance)}
            </span>
          </p>
        </div>

        {hasNegativeDip && !isForecastLoading && (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 shrink-0">
            {t('forecastDipBadge')}
          </span>
        )}
      </div>

      {/* Sélecteur d'horizon (pilules) */}
      {budgetId && (
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label={t('forecastHorizonAria')}
        >
          {HORIZON_OPTIONS.map((opt) => {
            const active = horizon === opt.key;
            return (
              <button
                key={String(opt.key)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setHorizon(opt.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {opt.key === 'cycle'
                  ? t('forecastHorizonCycle')
                  : t('forecastHorizonMonths', { months: opt.key })}
              </button>
            );
          })}
        </div>
      )}

      {/* Sélecteur de compte courant si plusieurs comptes en mode multi-mois */}
      {isMultiMonth && forecast && forecast.checkingAccounts.length > 1 && (
        <DropdownSelect
          label={t('forecastAccountLabel')}
          value={selectedAccountId}
          onChange={setSelectedAccountId}
          options={[
            { value: 'all', label: t('forecastAllAccounts') },
            ...forecast.checkingAccounts.map((acc) => ({
              value: acc.id,
              label: `${acc.icon} ${acc.name}`,
              sublabel: formatEuro(acc.currentBalance),
            })),
          ]}
        />
      )}

      {/* Bandeau d'alerte découvert en mode multi-mois */}
      {isMultiMonth && forecast && minBalance < 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200/70 dark:border-red-900/60 px-3 py-2.5 text-xs text-red-700 dark:text-red-300"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
          <div className="space-y-0.5">
            <p className="font-bold">
              {t('forecastOverdraftTitle', {
                amount: formatEuro(minBalance),
                date: formatDateKeyDDMMYYYY(minBalanceDate),
              })}
            </p>
            {overdraftDaysCount > 0 && (
              <p className="text-[11px] text-red-600/90 dark:text-red-300/90">
                {t('forecastOverdraftDays', {
                  count: overdraftDaysCount,
                  months: horizon,
                })}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Toggle variables (Cycle ou Multi-mois) */}
      {!isMultiMonth && dailyVariablePace > 0 && (
        <label className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 py-2 cursor-pointer">
          <span>
            {t('forecastIncludeDailyPace', { pace: dailyVariablePace.toFixed(2) })}
          </span>
          <input
            type="checkbox"
            checked={includeVariablePace}
            onChange={(e) => setIncludeVariablePace(e.target.checked)}
            className="w-4 h-4 rounded accent-violet-600"
          />
        </label>
      )}

      {isMultiMonth && forecast && forecast.monthlyVariableBudget > 0 && (
        <label className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 py-2 cursor-pointer">
          <span>
            {t('forecastIncludeVariables', {
              amount: formatEuro(forecast.monthlyVariableBudget),
            })}
          </span>
          <input
            type="checkbox"
            checked={includeVariablesMultiMonth}
            onChange={(e) => setIncludeVariablesMultiMonth(e.target.checked)}
            className="w-4 h-4 rounded accent-violet-600"
          />
        </label>
      )}

      {/* Revenus non récurrents estimés (moyenne auto 3 mois + ajustement rapide) */}
      {isMultiMonth && forecast && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-700/50 px-3 py-2 text-xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-slate-600 dark:text-slate-300 min-w-0">
              <span>{t('forecastEstimatedIncomeLabel')}</span>
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatEuro(forecast.estimatedNonRecurringIncome)}/m
              </span>
              {forecast.incomeEstimationSource === 'average_3m' && (
                <span className="text-[11px] text-slate-400 dark:text-slate-400 ml-1">
                  {t('forecastEstimatedIncomeAvg', {
                    count: forecast.incomeEstimationMonthsCount,
                  })}
                </span>
              )}
              {forecast.incomeEstimationSource === 'custom' && (
                <span className="text-[11px] text-violet-600 dark:text-violet-400 ml-1 font-medium">
                  {t('forecastEstimatedIncomeCustom')}
                </span>
              )}
            </div>
            {!isEditingIncome && (
              <button
                type="button"
                onClick={() => {
                  setIncomeDraft(String(forecast.estimatedNonRecurringIncome));
                  setIsEditingIncome(true);
                }}
                className="text-violet-600 dark:text-violet-400 font-semibold shrink-0"
              >
                {t('forecastEditBtn')}
              </button>
            )}
          </div>

          {isEditingIncome && (
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="10"
                aria-label={t('forecastIncomeInputAria')}
                value={incomeDraft}
                onChange={(e) => setIncomeDraft(e.target.value)}
                className="w-28 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => {
                  const parsed = Number(incomeDraft.replace(',', '.'));
                  if (Number.isFinite(parsed) && parsed >= 0) {
                    setCustomIncome(Math.round(parsed * 100) / 100);
                  }
                  setIsEditingIncome(false);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-violet-600 text-white font-semibold"
              >
                {t('forecastApplyBtn')}
              </button>
              {customIncome !== undefined && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomIncome(undefined);
                    setIsEditingIncome(false);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium"
                >
                  {t('forecastResetBtn')}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Simulateur « Et si… ? » superposé sur la courbe multi-mois */}
      {isMultiMonth && forecast && (
        <div className="rounded-2xl border border-violet-200/70 dark:border-violet-800/50 bg-violet-50/40 dark:bg-violet-950/20 p-3 text-xs space-y-2.5">
          <button
            type="button"
            onClick={() => setIsWhatIfOpen((prev) => !prev)}
            aria-expanded={isWhatIfOpen}
            className="flex w-full items-center justify-between gap-2 font-semibold text-violet-700 dark:text-violet-300"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{t('forecastWhatIfToggle')}</span>
              {!isWhatIfOpen && Number.isFinite(parsedWhatIfAmount) && parsedWhatIfAmount > 0 ? (
                <span className="rounded-full bg-violet-600/15 px-2 py-0.5 text-[10px] font-bold tabular-nums text-violet-700 dark:bg-violet-400/20 dark:text-violet-200">
                  {whatIfType === 'recurring_income' ? '+' : '−'}
                  {formatEuro(parsedWhatIfAmount)}
                  {whatIfType !== 'one_off' ? '/m' : ''}
                </span>
              ) : null}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform ${isWhatIfOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {isWhatIfOpen && (
            <div className="space-y-2.5 pt-0.5">
              {/* Contrôle segmenté 3 colonnes égales */}
              <div
                role="group"
                aria-label={t('forecastWhatIfToggle')}
                className="grid grid-cols-3 gap-1 rounded-xl bg-white/80 p-1 shadow-xs dark:bg-slate-900/70"
              >
                {(
                  [
                    {
                      key: 'recurring_expense',
                      shortLabel: '− / mois',
                      ariaLabel: t('forecastWhatIfRecurringExpense'),
                    },
                    {
                      key: 'one_off',
                      shortLabel: '− 1 fois',
                      ariaLabel: t('forecastWhatIfOneOff'),
                    },
                    {
                      key: 'recurring_income',
                      shortLabel: '+ / mois',
                      ariaLabel: t('forecastWhatIfRecurringIncome'),
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-label={opt.ariaLabel}
                    aria-pressed={whatIfType === opt.key}
                    onClick={() => setWhatIfType(opt.key)}
                    className={`rounded-lg py-1.5 text-[11px] font-bold transition-colors ${
                      whatIfType === opt.key
                        ? 'bg-[#7C3AED] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>

              {/* Montant pleine largeur avec suffixe € + bouton effacer intégré */}
              <div className="space-y-1.5">
                <div className="relative flex items-center">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="10"
                    aria-label={t('forecastWhatIfAmountAria')}
                    placeholder={t('forecastWhatIfAmountPlaceholder')}
                    value={whatIfAmountInput}
                    onChange={(e) => setWhatIfAmountInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-3 pr-14 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100 focus:border-violet-500 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute right-8 text-xs font-bold text-slate-400">
                    €
                  </span>
                  {whatIfAmountInput.trim() !== '' && (
                    <button
                      type="button"
                      aria-label={t('forecastWhatIfClearBtn')}
                      onClick={() => setWhatIfAmountInput('')}
                      className="absolute right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Presets rapides en 1 tap */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[50, 100, 250, 500].map((preset) => {
                    const isSelected = parsedWhatIfAmount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setWhatIfAmountInput(String(preset))}
                        className={`rounded-lg py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200'
                            : 'bg-white/90 text-slate-600 hover:bg-white dark:bg-slate-900/60 dark:text-slate-300'
                        }`}
                      >
                        {preset} €
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Carte verdict Avant → Après */}
              {whatIfResult && (
                <div
                  role="status"
                  className={`rounded-xl border p-2.5 space-y-1.5 ${
                    whatIfResult.simulatedMinBalance < 0
                      ? 'border-red-200 bg-red-50/90 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200'
                      : 'border-emerald-200 bg-emerald-50/90 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <span className="block text-[10px] opacity-75">
                        {t('forecastEndBalanceLabel')}
                      </span>
                      <span className="font-bold tabular-nums">{formatEuro(finalBalance)}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] opacity-75">
                        {whatIfType === 'recurring_income' ? '+' : '−'}
                        {formatEuro(Math.abs(whatIfResult.simulatedEndBalance - finalBalance))}
                      </span>
                      <span className="font-extrabold tabular-nums">
                        {formatEuro(whatIfResult.simulatedEndBalance)}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold">
                    {whatIfResult.simulatedMinBalance < 0
                      ? t('forecastWhatIfOverdraftVerdict', {
                          amount: formatEuro(whatIfResult.simulatedMinBalance),
                          date: formatDateKeyDDMMYYYY(whatIfResult.simulatedMinBalanceDate),
                        })
                      : t('forecastWhatIfSafeVerdict', {
                          amount: formatEuro(whatIfResult.simulatedEndBalance),
                        })}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Corps du graphique */}
      {isMultiMonth && isForecastLoading ? (
        <div className="h-44 w-full rounded-xl bg-slate-100 dark:bg-slate-700/50 animate-pulse" />
      ) : isMultiMonth && isForecastError ? (
        <div className="h-32 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
          {t('forecastLoadError')}
        </div>
      ) : (
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
              <XAxis
                dataKey="shortDate"
                tick={{ fontSize: 10, fill: '#94A3B8' }}
                interval="preserveStartEnd"
                minTickGap={24}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#94A3B8' }}
                tickFormatter={(v: number) => `${Math.round(v)}€`}
              />
              <ReferenceLine y={0} stroke="#EF4444" strokeDasharray="4 4" strokeWidth={1.5} />
              <Tooltip
                formatter={(value: unknown, name: string) => [
                  formatEuro(Number(value)),
                  name === 'realizedBalance'
                    ? t('forecastRealizedSeries')
                    : name === 'simulatedValue'
                      ? t('forecastWhatIfSeries')
                      : t('forecastProjectedSeries'),
                ]}
                labelFormatter={(
                  _label: string,
                  payload?: Array<{
                    payload?: { fullDate?: string; eventsSummary?: ForecastEventSummary[] };
                  }>
                ) => {
                  const item = payload?.[0]?.payload;
                  if (!item?.fullDate) return '';
                  const evs = item.eventsSummary ?? [];
                  if (evs.length === 0) return item.fullDate;
                  const summary = evs
                    .slice(0, 2)
                    .map((e) => `${e.emoji} ${e.label}`)
                    .join(' · ');
                  return `${item.fullDate} — ${summary}`;
                }}
                contentStyle={{
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(15,23,42,0.12)',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="projectedValue"
                stroke={hasNegativeDip && isMultiMonth ? '#EF4444' : '#8B5CF6'}
                strokeWidth={2}
                strokeDasharray={isMultiMonth ? undefined : '5 5'}
                dot={false}
                activeDot={{ r: 4 }}
              />
              {hasActiveWhatIf && (
                <Line
                  type="monotone"
                  dataKey="simulatedValue"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              )}
              {!isMultiMonth && (
                <Line
                  type="monotone"
                  dataKey="realizedBalance"
                  stroke="#1D7DFA"
                  strokeWidth={2.5}
                  dot={false}
                  connectNulls={false}
                  activeDot={{ r: 5 }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Échéances majeures à venir en mode multi-mois */}
      {isMultiMonth && forecast && forecast.majorEvents.length > 0 && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/80 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <CalendarClock className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span>{t('forecastMajorEventsTitle')}</span>
          </div>
          <div className="space-y-1">
            {forecast.majorEvents.slice(0, 3).map((ev, idx) => (
              <div
                key={`${ev.dateKey}-${ev.label}-${idx}`}
                className="flex items-center justify-between gap-2 text-xs py-1"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span>{ev.emoji}</span>
                  <span className="truncate text-slate-700 dark:text-slate-300 font-medium">
                    {ev.kind === 'recurrence_end'
                      ? t('forecastRecurrenceEndPrefix', { label: ev.label })
                      : ev.label}
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                    ({formatDateKeyDDMMYYYY(ev.dateKey)})
                  </span>
                </div>
                <span
                  className={`font-bold tabular-nums shrink-0 ${
                    ev.kind === 'recurrence_end' || ev.amount >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {ev.kind === 'recurrence_end'
                    ? `+${formatEuro(Math.abs(ev.amount))}/m`
                    : formatEuro(ev.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/CheckingAccountCard.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { AlertCircle, Check, Landmark, Pencil, Scale } from 'lucide-react';
import { useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import { updateCheckingAccountBalance } from '../../services/netWorth.service';

export interface CheckingAccountCardProps {
  budgetId: string;
  periodId?: string;
  budgetName?: string;
  currentBalance: number | null;
  updatedAt?: string | null;
  compact?: boolean;
}

const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR'
});

function formatEuro(val: number): string {
  return euroFormatter.format(val);
}

/**
 * Carte compacte « Compte courant » affichée dans la vue Synthèse de l'onglet Budget,
 * avec mise à jour manuelle pure et étape de confirmation obligatoire avant enregistrement.
 */
export function CheckingAccountCard({
  budgetId,
  periodId,
  budgetName,
  currentBalance,
  updatedAt,
  compact = false
}: CheckingAccountCardProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'input' | 'confirm'>('input');
  const [balanceInput, setBalanceInput] = useState('');
  const [parsedBalance, setParsedBalance] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleOpen = () => {
    setStep('input');
    setBalanceInput(currentBalance !== null ? String(currentBalance).replace('.', ',') : '');
    setParsedBalance(null);
    setErrorMessage(null);
    setIsOpen(true);
  };

  const handleRequestConfirm = () => {
    setErrorMessage(null);
    const cleaned = balanceInput.replace(/\s+/g, '').replace(',', '.').trim();
    const numeric = Number(cleaned);
    if (!cleaned || !Number.isFinite(numeric)) {
      setErrorMessage(t('checkingInvalidAmountError'));
      return;
    }
    setParsedBalance(Math.round(numeric * 100) / 100);
    setStep('confirm');
  };

  const handleConfirmSave = async () => {
    if (parsedBalance === null || isSaving) return;
    setIsSaving(true);
    setErrorMessage(null);
    try {
      await updateCheckingAccountBalance(budgetId, {
        balance: parsedBalance,
        ...(periodId ? { periodId } : {})
      });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['net-worth'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
        queryClient.invalidateQueries({ queryKey: ['cashflow-forecast'] })
      ]);
      setIsOpen(false);
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('checkingUpdateError')));
    } finally {
      setIsSaving(false);
    }
  };

  const delta =
    parsedBalance !== null && currentBalance !== null
      ? Math.round((parsedBalance - currentBalance) * 100) / 100
      : null;

  const liveCleaned = balanceInput.replace(/\s+/g, '').replace(',', '.').trim();
  const liveParsed = liveCleaned !== '' && Number.isFinite(Number(liveCleaned))
    ? Math.round(Number(liveCleaned) * 100) / 100
    : null;
  const liveDelta =
    liveParsed !== null && currentBalance !== null
      ? Math.round((liveParsed - currentBalance) * 100) / 100
      : null;

  const formattedUpdatedAt = updatedAt
    ? new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short' }).format(
        new Date(updatedAt)
      )
    : null;

  return (
    <div>
      {compact ? (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex min-w-0 items-center gap-2">
            <Landmark className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
              {budgetName ? t('checkingBalanceWithBudget', { budgetName }) : t('checkingTitle')}
            </span>
            <span
              className="shrink-0 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100"
              data-sensitive-amount="true"
            >
              {currentBalance !== null ? formatEuro(currentBalance) : t('checkingNotSet')}
            </span>
          </div>
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
          >
            <Pencil className="h-3 w-3" aria-hidden="true" />
            {t('checkingUpdateButton')}
          </button>
        </div>
      ) : (
        <Card className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300">
                <Landmark className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {budgetName ? t('checkingBalanceWithBudget', { budgetName }) : t('checkingTitle')}
                </p>
                <p className="truncate text-lg font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {currentBalance !== null ? formatEuro(currentBalance) : t('checkingNotSet')}
                </p>
                {formattedUpdatedAt ? (
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    {t('checkingUpdatedAt', { date: formattedUpdatedAt })}
                  </p>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpen}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-950"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {t('checkingUpdateButton')}
            </button>
          </div>
        </Card>
      )}

      <BottomSheet
        isOpen={isOpen}
        onClose={() => !isSaving && setIsOpen(false)}
        title={
          step === 'input'
            ? t('checkingSheetTitleInput')
            : t('checkingSheetTitleConfirm')
        }
      >
        <div className="space-y-4 pb-2">
          {step === 'input' ? (
            <>
              {currentBalance !== null ? (
                <div className="rounded-2xl bg-slate-50 p-3 text-xs dark:bg-slate-800/70">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t('checkingCurrentBalanceLabel')}
                  </span>
                  <p className="mt-0.5 text-base font-bold tabular-nums text-slate-900 dark:text-slate-50">
                    {formatEuro(currentBalance)}
                  </p>
                </div>
              ) : null}

              <div>
                <label
                  htmlFor="checking-balance-input"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t('checkingNewBalanceLabel')}
                </label>
                <input
                  id="checking-balance-input"
                  type="text"
                  inputMode="decimal"
                  value={balanceInput}
                  onChange={(e) => setBalanceInput(e.target.value)}
                  placeholder={t('checkingNewBalancePlaceholder')}
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-lg font-bold tabular-nums text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                />
              </div>

              {liveDelta !== null ? (
                <div
                  className={`flex items-start gap-2 rounded-2xl border p-3 text-xs ${
                    liveDelta === 0
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-amber-200 bg-amber-50/80 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}
                >
                  <Scale className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <p className="font-bold">
                      {liveDelta === 0
                        ? t('checkingLiveAligned')
                        : t('checkingLiveDelta', {
                            delta: `${liveDelta > 0 ? '+' : ''}${formatEuro(liveDelta)}`
                          })}
                    </p>
                    {liveDelta !== 0 ? (
                      <p className="text-[11px] opacity-90">{t('checkingLiveHint')}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {errorMessage ? (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {errorMessage}
                </p>
              ) : null}

              <Button type="button" variant="primary" fullWidth onClick={handleRequestConfirm}>
                {t('checkingContinueButton')}
              </Button>
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/40">
                <div className="flex items-start gap-2">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-amber-900 dark:text-amber-200">
                      {t('checkingConfirmQuestion')}
                    </p>
                    <p className="tabular-nums text-amber-800 dark:text-amber-300">
                      {currentBalance !== null ? formatEuro(currentBalance) : t('checkingNotSet')} →{' '}
                      <strong>{parsedBalance !== null ? formatEuro(parsedBalance) : ''}</strong>
                      {delta !== null
                        ? ` (${delta >= 0 ? '+' : ''}${formatEuro(delta)})`
                        : ''}
                    </p>
                  </div>
                </div>
              </div>

              {errorMessage ? (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {errorMessage}
                </p>
              ) : null}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  disabled={isSaving}
                  onClick={() => setStep('input')}
                >
                  {t('checkingEditButton')}
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  className="flex-1"
                  disabled={isSaving}
                  onClick={() => {
                    void handleConfirmSave();
                  }}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {isSaving ? t('checkingSavingButton') : t('checkingConfirmButton')}
                </Button>
              </div>
            </>
          )}
        </div>
      </BottomSheet>
    </div>
  );
}
```

---

## `frontend/src/features/budget/CoverOverspendSheet.tsx`

```tsx
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import { computeRebalancePlan } from '../../utils/rebalanceSuggestions';

export interface CoverOverspendSheetProps {
  isOpen: boolean;
  onClose: () => void;
  targetEnvelope: EnvelopeItem | null;
  allEnvelopes: EnvelopeItem[];
  onConfirmTransfer: (
    transfers: Array<{ sourceEnvelopeId: string; amount: number }>
  ) => Promise<void>;
  onCoverFromSavings?: (envelope: EnvelopeItem, deficit: number) => void;
  isSubmitting?: boolean;
}

/**
 * Tiroir Mobile-First « Combler un dépassement » (Roll with the Punches) :
 * suggère automatiquement les enveloppes excédentaires (priorité Imprévus/Tampon)
 * et permet d'équilibrer le déficit en 1 tap ou en choisissant manuellement une autre source.
 */
export function CoverOverspendSheet({
  isOpen,
  onClose,
  targetEnvelope,
  allEnvelopes,
  onConfirmTransfer,
  onCoverFromSavings,
  isSubmitting = false
}: CoverOverspendSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const { t: tCommon } = useTranslation('common');
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const plan = useMemo(() => {
    if (!targetEnvelope) return null;
    return computeRebalancePlan(targetEnvelope, allEnvelopes);
  }, [targetEnvelope, allEnvelopes]);

  if (!targetEnvelope || !plan) {
    return null;
  }

  const manualCandidate = selectedSourceId
    ? plan.candidates.find((c) => c.envelope.id === selectedSourceId) ?? null
    : null;

  const activeTransfers = manualCandidate
    ? [
        {
          sourceEnvelopeId: manualCandidate.envelope.id,
          amount: Math.min(manualCandidate.available, plan.deficit)
        }
      ]
    : plan.recommendedSteps.map((step) => ({
        sourceEnvelopeId: step.envelope.id,
        amount: step.amount
      }));

  const activeTotal = activeTransfers.reduce((sum, item) => sum + item.amount, 0);
  const remainingAfter = Math.round((activeTotal - plan.deficit) * 100) / 100;

  const handleSubmit = async () => {
    if (activeTransfers.length === 0 || isSubmitting) return;
    setErrorMessage(null);
    try {
      triggerHaptic('light');
      await onConfirmTransfer(activeTransfers);
      setSelectedSourceId(null);
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : t('coverTransferError')
      );
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={() => {
        setSelectedSourceId(null);
        setErrorMessage(null);
        onClose();
      }}
      title={t('coverTitle')}
    >
      <div className="space-y-4 pb-2">
        {/* En-tête récapitulatif */}
        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-sm dark:bg-slate-800">
                {targetEnvelope.icon}
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {targetEnvelope.name}
                </p>
                <p className="text-xs text-rose-600 dark:text-rose-400">
                  {t('coverCurrentOverspend', { amount: formatCurrency(plan.deficit) })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('coverAfterTransfer')}
              </p>
              <p
                className={`text-sm font-bold tabular-nums ${
                  remainingAfter >= 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {formatCurrency(remainingAfter)}
              </p>
            </div>
          </div>
        </div>

        {plan.candidates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {t('coverNoSurplusEnvelopes')}
          </div>
        ) : (
          <>
            {/* Plan recommandé en 1 tap */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('coverAutoSuggestion')}
                </p>
                {selectedSourceId && (
                  <button
                    type="button"
                    onClick={() => setSelectedSourceId(null)}
                    className="text-xs font-semibold text-violet-600 dark:text-violet-400"
                  >
                    {t('coverResetSuggestion')}
                  </button>
                )}
              </div>

              <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                {(manualCandidate
                  ? [
                      {
                        envelope: manualCandidate.envelope,
                        amount: Math.min(manualCandidate.available, plan.deficit),
                        remainingAfter: Math.max(0, manualCandidate.available - plan.deficit)
                      }
                    ]
                  : plan.recommendedSteps
                ).map((step) => (
                  <div
                    key={step.envelope.id}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {step.envelope.icon} {step.envelope.name}
                    </span>
                    <span className="tabular-nums text-slate-600 dark:text-slate-300">
                      -{formatCurrency(step.amount)}{' '}
                      <span className="text-slate-400">
                        {t('coverRemainingParen', { amount: formatCurrency(step.remainingAfter) })}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sélection manuelle d'une autre source */}
            {plan.candidates.length > 1 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('coverChooseOtherSource')}
                </p>
                <div className="grid grid-cols-1 gap-2 max-h-44 overflow-y-auto pr-1">
                  {plan.candidates.map((candidate) => {
                    const isSelected = selectedSourceId === candidate.envelope.id;
                    return (
                      <button
                        key={candidate.envelope.id}
                        type="button"
                        onClick={() =>
                          setSelectedSourceId(isSelected ? null : candidate.envelope.id)
                        }
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40'
                            : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{candidate.envelope.icon}</span>
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                            {candidate.envelope.name}
                          </span>
                          {candidate.isBuffer && (
                            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                              {t('coverBufferBadge')}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                          {t('coverAvailableSuffix', { amount: formatCurrency(candidate.available) })}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {errorMessage && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
                {errorMessage}
              </p>
            )}

            {onCoverFromSavings && (
              <button
                type="button"
                onClick={() => onCoverFromSavings(targetEnvelope, plan.deficit)}
                className="w-full rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-2.5 text-center text-xs font-semibold text-[#7C3AED] transition-colors hover:bg-violet-100 dark:border-violet-800/70 dark:bg-violet-950/40 dark:text-violet-300"
              >
                {tCommon('envelopeSavingsTransfer.coverFromSavingsCta')}
              </button>
            )}

            <button
              type="button"
              disabled={isSubmitting || activeTotal <= 0}
              onClick={handleSubmit}
              className="w-full rounded-2xl bg-[#1D7DFA] px-4 py-3.5 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting
                ? t('coverTransferring')
                : t('coverConfirmButton', { amount: formatCurrency(activeTotal) })}
            </button>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/CreationFormModal.tsx`

```tsx
import { RefreshCw } from 'lucide-react';
import { type FormEvent, useEffect, useId, useMemo, useState } from 'react';
import { translate, useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import { BottomSheet } from '../../components/ui/BottomSheet';
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString
} from '../../components/ui/NumericKeypad';
import type { CreateEnvelopePayload } from '../../services/envelope.service';
import type {
  BudgetMember,
  EnvelopeItem,
  RecurrenceFrequency
} from '../../types/budget.types';
import { formatCurrency, toDateInputValue } from '../../utils/format';
import { isLikelySubscriptionName } from '../../utils/subscriptionUtils';
import { loadProgressiveDisclosureState } from '../../utils/progressiveDisclosure';
import { EnvelopeRolloverFields } from './EnvelopeRolloverFields';
import { RecurrenceAdvancedFields } from './RecurrenceAdvancedFields';
import { CreationFormHeader } from './creation/CreationFormHeader';
import {
  AmountHeroField,
  ColorSwatchPicker,
  CREATION_COLOR_SWATCHES,
  DateCardField,
  IconAppearanceCard,
  MemberPayerSelector
} from './SharedFormFields';
import { CreationFormFooter } from './creation/CreationFormFooter';
import {
  PILLAR_FORM_CONFIG,
  type CreationFormPreset,
  type FormPillar
} from './creation/creationFormConfig';

export { CREATION_COLOR_SWATCHES };
export type { CreationFormPreset };

export interface CreationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  pillar: FormPillar;
  currentRemainingToAllocate: number;
  defaultDate?: string;
  initialItem?: EnvelopeItem | null;
  initialPreset?: CreationFormPreset | null;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isSubmitting?: boolean;
  showRolloverOption?: boolean;
  onSubmit: (payload: CreateEnvelopePayload) => Promise<void> | void;
  onDelete?: (envelopeId: string) => Promise<void> | void;
}

/**
 * Formulaire modal unifié (calibré sur Finzee) pour créer ou éditer
 * un revenu, une dépense fixe ou une enveloppe variable avec calcul en direct de « Restant à répartir ».
 */
export function CreationFormModal({
  isOpen,
  onClose,
  pillar,
  currentRemainingToAllocate,
  defaultDate,
  initialItem,
  initialPreset,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isSubmitting = false,
  showRolloverOption = true,
  onSubmit,
  onDelete
}: CreationFormModalProps) {
  const { t, language } = useTranslation('transactionsDomain');
  const isEn = language?.startsWith('en');
  const config = PILLAR_FORM_CONFIG[pillar];
  const isEditing = Boolean(initialItem);
  const { defaultIcon, defaultColor, emojis: emojiChoices, showScheduleCards } = config;
  const resolvedDefaultDate = useMemo(
    () => defaultDate ?? toDateInputValue(new Date()),
    [defaultDate]
  );

  const [amountInput, setAmountInput] = useState('');
  const [name, setName] = useState('');
  const [dateValue, setDateValue] = useState(resolvedDefaultDate);
  const [isRecurring, setIsRecurring] = useState(false);
  const [isSubscription, setIsSubscription] = useState(false);
  const [hasTouchedSubscription, setHasTouchedSubscription] = useState(false);
  const [recurrenceFrequency, setRecurrenceFrequency] = useState<RecurrenceFrequency>('monthly');
  const [recurrenceLimitMode, setRecurrenceLimitMode] = useState<'none' | 'count' | 'end_date'>('none');
  const [remainingCountInput, setRemainingCountInput] = useState('3');
  const [endDateValue, setEndDateValue] = useState('');
  const [rolloverEnabled, setRolloverEnabled] = useState(false);
  const [rolloverMode, setRolloverMode] = useState<'positive_only' | 'both'>('positive_only');
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [isKeypadOpen, setIsKeypadOpen] = useState(true);
  const [isAppearanceOpen, setIsAppearanceOpen] = useState(false);
  const [showFixedAdvancedOptions, setShowFixedAdvancedOptions] = useState(false);
  const [showIncomeAdvancedOptions, setShowIncomeAdvancedOptions] = useState(false);
  const [icon, setIcon] = useState(defaultIcon);
  const [color, setColor] = useState<string>(defaultColor);
  const [memberId, setMemberId] = useState<string | undefined>(currentUserId);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nameInputId = useId();

  useEffect(() => {
    if (!isOpen) return;

    if (initialItem) {
      setAmountInput(formatAmountToKeypadString(initialItem.allocatedAmount));
      setName(initialItem.name);
      setDateValue(toDateInputValue(initialItem.date));
      setIsRecurring(initialItem.isRecurring);
      setIsSubscription(Boolean(initialItem.isSubscription));
      setHasTouchedSubscription(true);
      setRecurrenceFrequency(initialItem.recurrenceFrequency ?? 'monthly');
      if (typeof initialItem.recurrenceRemainingCount === 'number') {
        setRecurrenceLimitMode('count');
        setRemainingCountInput(String(initialItem.recurrenceRemainingCount));
        setEndDateValue('');
      } else if (initialItem.recurrenceEndDate) {
        setRecurrenceLimitMode('end_date');
        setEndDateValue(toDateInputValue(initialItem.recurrenceEndDate));
        setRemainingCountInput('3');
      } else {
        setRecurrenceLimitMode('none');
        setRemainingCountInput('3');
        setEndDateValue('');
      }
      setRolloverEnabled(initialItem.rolloverEnabled ?? false);
      setRolloverMode(initialItem.rolloverMode ?? 'positive_only');
      setShowAdvancedOptions(
        Boolean(initialItem.rolloverEnabled) ||
          loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions
      );
      setIsKeypadOpen(true);
      setIsAppearanceOpen(false);
      setShowFixedAdvancedOptions(
        Boolean(initialItem.isSubscription) ||
          (initialItem.recurrenceFrequency ?? 'monthly') !== 'monthly' ||
          typeof initialItem.recurrenceRemainingCount === 'number' ||
          Boolean(initialItem.recurrenceEndDate)
      );
      setIcon(initialItem.icon || defaultIcon);
      setColor(initialItem.color || defaultColor);
      setMemberId(initialItem.memberId ?? currentUserId);
    } else {
      setAmountInput('');
      setName(initialPreset?.name ?? '');
      setDateValue(resolvedDefaultDate);
      setIsRecurring(initialPreset?.isRecurring ?? pillar === 'fixed_charge');
      setIsSubscription(false);
      setShowAdvancedOptions(loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions);
      setIsKeypadOpen(true);
      setIsAppearanceOpen(false);
      setShowFixedAdvancedOptions(false);
      setShowIncomeAdvancedOptions(false);
      setHasTouchedSubscription(false);
      setRecurrenceFrequency('monthly');
      setRecurrenceLimitMode('none');
      setRemainingCountInput('3');
      setEndDateValue('');
      setRolloverEnabled(false);
      setRolloverMode('positive_only');
      setIcon(initialPreset?.icon || defaultIcon);
      setColor(initialPreset?.color || defaultColor);
      setMemberId(currentUserId);
    }
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [
    isOpen,
    initialItem,
    initialPreset,
    pillar,
    resolvedDefaultDate,
    defaultIcon,
    defaultColor,
    currentUserId
  ]);

  const numericAmount = parseAmountString(amountInput);

  useEffect(() => {
    if (!isOpen || initialItem || pillar !== 'fixed_charge' || hasTouchedSubscription) return;
    if (isLikelySubscriptionName(name)) {
      setIsSubscription(true);
      setIsRecurring(true);
      setShowFixedAdvancedOptions(true);
    }
  }, [hasTouchedSubscription, initialItem, isOpen, name, pillar]);

  const projectedRemainingToAllocate = useMemo(() => {
    const previousContribution = initialItem
      ? initialItem.pillar === 'income'
        ? initialItem.allocatedAmount
        : -initialItem.allocatedAmount
      : 0;
    const nextContribution = pillar === 'income' ? numericAmount : -numericAmount;
    const raw = currentRemainingToAllocate - previousContribution + nextContribution;
    return Math.round((raw + Number.EPSILON) * 100) / 100;
  }, [currentRemainingToAllocate, initialItem, numericAmount, pillar]);

  const modalTitle = isEditing ? t(config.editTitleKey) : t(config.createTitleKey);

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (numericAmount <= 0) {
      setErrorMessage(t('errorAmountPositive'));
      return;
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage(t('errorNameRequired'));
      return;
    }

    let parsedRemainingCount: number | null = null;
    let resolvedEndDateIso: string | null = null;

    if (showScheduleCards && isRecurring) {
      if (recurrenceLimitMode === 'count') {
        const parsed = Number.parseInt(remainingCountInput, 10);
        if (!remainingCountInput || Number.isNaN(parsed) || parsed < 1 || parsed > 600) {
          setErrorMessage(t('errorInstallmentsRange'));
          return;
        }
        parsedRemainingCount = parsed;
      } else if (recurrenceLimitMode === 'end_date') {
        if (!endDateValue || endDateValue < dateValue) {
          setErrorMessage(t('errorEndDateInvalid'));
          return;
        }
        resolvedEndDateIso = new Date(`${endDateValue}T23:59:59.999Z`).toISOString();
      }
    }

    try {
      await onSubmit({
        pillar,
        name: trimmedName,
        icon,
        color,
        allocatedAmount: numericAmount,
        date: new Date(`${dateValue}T12:00:00.000Z`).toISOString(),
        isRecurring: pillar === 'variable_envelope' ? true : isRecurring,
        ...(pillar === 'fixed_charge' ? { isSubscription } : {}),
        ...(showScheduleCards
          ? {
              recurrenceFrequency: isRecurring ? recurrenceFrequency : 'monthly',
              recurrenceRemainingCount: isRecurring ? parsedRemainingCount : null,
              recurrenceEndDate: isRecurring ? resolvedEndDateIso : null
            }
          : {}),
        isPaid: initialItem?.isPaid ?? false,
        ...(pillar === 'variable_envelope'
          ? { rolloverEnabled, rolloverMode }
          : {}),
        ...(isSharedBudget && memberId ? { memberId } : {})
      });
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorSaveItem'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialItem || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialItem.id);
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorDeleteItem'));
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      errorMessage={errorMessage}
    >
      <form
        method="post"
        noValidate
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        {/* En-tête : aperçu pastel + chips 1-tap pour enveloppes, chips 1-tap pour revenus, ou trio de bulles */}
        <CreationFormHeader
          pillar={pillar}
          isEditing={isEditing}
          isEn={Boolean(isEn)}
          name={name}
          icon={icon}
          color={color}
          numericAmount={numericAmount}
          onSelectPreset={(preset) => {
            setName(preset.name);
            setIcon(preset.icon);
            setColor(preset.color);
            if (preset.isRecurring !== undefined) {
              setIsRecurring(preset.isRecurring);
            }
          }}
        />

        {/* Montant Hero centré + pastille dynamique Base Zéro & bouton Solder */}
        <div className="space-y-2">
          <div onClick={() => setIsKeypadOpen(true)}>
            <AmountHeroField value={amountInput} onChange={setAmountInput} subtitle="" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              data-testid="live-remaining-to-allocate"
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                projectedRemainingToAllocate < 0
                  ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300'
                  : Math.abs(projectedRemainingToAllocate) < 0.01
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {Math.abs(projectedRemainingToAllocate) < 0.01
                ? '0 € équilibré ✓'
                : t('remainingToAllocate', {
                    amount: formatCurrency(projectedRemainingToAllocate)
                  })}
            </span>

            {pillar !== 'income' &&
              currentRemainingToAllocate > 0 &&
              Math.abs(projectedRemainingToAllocate) >= 0.01 && (
                <button
                  type="button"
                  onClick={() => {
                    const baseRemaining = initialItem
                      ? currentRemainingToAllocate + initialItem.allocatedAmount
                      : currentRemainingToAllocate;
                    if (baseRemaining > 0) {
                      setAmountInput(formatAmountToKeypadString(baseRemaining));
                    }
                  }}
                  className="inline-flex min-h-7 items-center rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-700 transition-colors hover:bg-violet-200 dark:bg-violet-950/70 dark:text-violet-300 dark:hover:bg-violet-900"
                >
                  Solder
                </button>
              )}

            {pillar === 'variable_envelope' && numericAmount > 0 && (
              <span
                data-testid="envelope-weekly-hint"
                className="inline-flex items-center rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-sky-700 dark:bg-sky-950/70 dark:text-sky-300"
              >
                ≈ {formatCurrency(numericAmount / 4.33)}/sem
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsKeypadOpen((prev) => !prev)}
              aria-expanded={isKeypadOpen}
              className="inline-flex min-h-7 items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {isKeypadOpen ? 'Masquer clavier ▴' : 'Clavier ▾'}
            </button>
          </div>
        </div>

        {/* Pavé numérique tactile intégré (repliable) */}
        {isKeypadOpen && <NumericKeypad value={amountInput} onChange={setAmountInput} />}

        {/* Pile de cartes blanches arrondies */}
        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <label htmlFor={nameInputId} className="block text-xs font-semibold text-slate-500">
              {t('nameLabel')}
            </label>
            <div className="mt-1 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsAppearanceOpen((prev) => !prev)}
                aria-expanded={isAppearanceOpen}
                aria-label={translate('common.a11y.editIconColor')}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-slate-50 text-xl transition-transform active:scale-95 dark:bg-slate-800"
                style={{ borderColor: color }}
              >
                <span aria-hidden="true">{icon}</span>
              </button>
              <input
                id={nameInputId}
                type="text"
                maxLength={80}
                value={name}
                onFocus={() => setIsKeypadOpen(false)}
                onChange={(event) => setName(event.target.value)}
                placeholder={t(config.namePlaceholderKey)}
                className="min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
              />
            </div>
          </div>

          {isAppearanceOpen && (
            <div className="space-y-3">
              <IconAppearanceCard
                icon={icon}
                color={color}
                emojis={emojiChoices}
                onSelectIcon={setIcon}
              />
              <ColorSwatchPicker selectedColor={color} onSelectColor={setColor} />
            </div>
          )}

          {showScheduleCards && pillar === 'fixed_charge' && (
            <>
              {/* Pilule compacte Récurrence (Mensuelle / Ponctuelle) */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    Tous les mois
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={translate('common.a11y.fixedChargeType')}
                  className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
                >
                  <button
                    type="button"
                    aria-pressed={isRecurring}
                    onClick={() => setIsRecurring(true)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      isRecurring
                        ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Mensuelle
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isRecurring}
                    onClick={() => setIsRecurring(false)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      !isRecurring
                        ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Ponctuelle
                  </button>
                </div>
              </div>

              {/* Bloc pliable Plus d'options (Date, Abonnement, Fréquence/Durée, Membre) */}
              <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  aria-expanded={showFixedAdvancedOptions}
                  onClick={() => setShowFixedAdvancedOptions((prev) => !prev)}
                  className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <span>
                    {showFixedAdvancedOptions ? '▾' : '▸'} ⚙️ Plus d’options
                  </span>
                  <span className="text-[11px] font-normal text-slate-400">
                    Date, abonnement, fréquence{isSharedBudget ? ', membre' : ''}
                  </span>
                </button>

                {showFixedAdvancedOptions && (
                  <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <DateCardField value={dateValue} onChange={setDateValue} />

                    {isSharedBudget && (
                      <MemberPayerSelector
                        label={t(config.memberLabelKey)}
                        members={members}
                        selectedMemberId={memberId}
                        currentUserId={currentUserId}
                        onSelect={setMemberId}
                      />
                    )}

                    <RecurrenceAdvancedFields
                      isRecurring={isRecurring}
                      recurrenceFrequency={recurrenceFrequency}
                      onChangeFrequency={setRecurrenceFrequency}
                      recurrenceLimitMode={recurrenceLimitMode}
                      onChangeLimitMode={setRecurrenceLimitMode}
                      remainingCountInput={remainingCountInput}
                      onChangeRemainingCount={setRemainingCountInput}
                      endDateValue={endDateValue}
                      minEndDate={dateValue}
                      onChangeEndDate={setEndDateValue}
                      showSubscriptionToggle
                      isSubscription={isSubscription}
                      onToggleSubscription={(checked) => {
                        setHasTouchedSubscription(true);
                        setIsSubscription(checked);
                        if (checked && !isRecurring) {
                          setIsRecurring(true);
                        }
                      }}
                      numericAmount={numericAmount}
                    />
                  </div>
                )}
              </div>
            </>
          )}

          {showScheduleCards && pillar !== 'fixed_charge' && (
            <>
              {/* Toggle rapide 1-tap : Tous les mois / Ponctuel */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    Tous les mois
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={translate('common.a11y.incomeRecurrence')}
                  className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
                >
                  <button
                    type="button"
                    aria-pressed={isRecurring}
                    onClick={() => setIsRecurring(true)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      isRecurring
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Mensuel
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isRecurring}
                    onClick={() => setIsRecurring(false)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      !isRecurring
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Ponctuel
                  </button>
                </div>
              </div>

              {/* Bloc pliable Plus d'options (Date, Fréquence/Durée, Membre) */}
              <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  aria-expanded={showIncomeAdvancedOptions}
                  onClick={() => setShowIncomeAdvancedOptions((prev) => !prev)}
                  className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <span>
                    {showIncomeAdvancedOptions ? '▾' : '▸'} ⚙️ Plus d’options
                  </span>
                  <span className="text-[11px] font-normal text-slate-400">
                    Date, fréquence{isSharedBudget ? ', membre' : ''}
                  </span>
                </button>

                {showIncomeAdvancedOptions && (
                  <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <DateCardField value={dateValue} onChange={setDateValue} />

                    {isSharedBudget && (
                      <MemberPayerSelector
                        label={t(config.memberLabelKey)}
                        members={members}
                        selectedMemberId={memberId}
                        currentUserId={currentUserId}
                        onSelect={setMemberId}
                      />
                    )}

                    <RecurrenceAdvancedFields
                      isRecurring={isRecurring}
                      recurrenceFrequency={recurrenceFrequency}
                      onChangeFrequency={setRecurrenceFrequency}
                      recurrenceLimitMode={recurrenceLimitMode}
                      onChangeLimitMode={setRecurrenceLimitMode}
                      remainingCountInput={remainingCountInput}
                      onChangeRemainingCount={setRemainingCountInput}
                      endDateValue={endDateValue}
                      minEndDate={dateValue}
                      onChangeEndDate={setEndDateValue}
                    />
                  </div>
                )}
              </div>
            </>
          )}

          {pillar === 'variable_envelope' && showRolloverOption && (
            <EnvelopeRolloverFields
              isOpen={showAdvancedOptions}
              onToggleOpen={() => setShowAdvancedOptions((prev) => !prev)}
              rolloverEnabled={rolloverEnabled}
              onToggleRollover={setRolloverEnabled}
              rolloverMode={rolloverMode}
              onChangeRolloverMode={setRolloverMode}
            />
          )}

          {isSharedBudget && pillar === 'variable_envelope' && (
            <MemberPayerSelector
              label={t(config.memberLabelKey)}
              members={members}
              selectedMemberId={memberId}
              currentUserId={currentUserId}
              onSelect={setMemberId}
            />
          )}
        </div>

        <CreationFormFooter
          isEditing={isEditing}
          isSubmitting={isSubmitting}
          numericAmount={numericAmount}
          hasDelete={Boolean(onDelete)}
          isConfirmingDelete={isConfirmingDelete}
          onStartDelete={() => setIsConfirmingDelete(true)}
          onCancelDelete={() => setIsConfirmingDelete(false)}
          onConfirmDelete={handleConfirmDelete}
        />
      </form>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/EnvelopeFormSheet.tsx`

```tsx
export {
  CREATION_COLOR_SWATCHES,
  CreationFormModal as EnvelopeFormSheet,
  CreationFormModal,
  type CreationFormModalProps as EnvelopeFormSheetProps,
  type CreationFormModalProps
} from './CreationFormModal';
```

---

## `frontend/src/features/budget/EnvelopeRolloverFields.tsx`

```tsx
import { useTranslation } from '../../i18n';

export interface EnvelopeRolloverFieldsProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  rolloverEnabled: boolean;
  onToggleRollover: (value: boolean) => void;
  rolloverMode: 'positive_only' | 'both';
  onChangeRolloverMode: (value: 'positive_only' | 'both') => void;
}

/**
 * Bloc pliable « Options avancées » pour le report de solde (Rollover)
 * d'une enveloppe variable dans `CreationFormModal`.
 */
export function EnvelopeRolloverFields({
  isOpen,
  onToggleOpen,
  rolloverEnabled,
  onToggleRollover,
  rolloverMode,
  onChangeRolloverMode
}: EnvelopeRolloverFieldsProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');

  return (
    <div className="space-y-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggleOpen}
        className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
      >
        <span>
          {isOpen ? '▾' : '▸'} {tCommon('advancedOptions')}
        </span>
        <span className="text-[11px] font-normal text-slate-400">
          {rolloverEnabled ? t('rolloverTitle') : 'Rollover'}
        </span>
      </button>

      {isOpen && (
        <div className="space-y-2.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {t('rolloverTitle')}
              </p>
              <p className="text-xs text-slate-500">{t('rolloverSubtitle')}</p>
            </div>
            <input
              type="checkbox"
              checked={rolloverEnabled}
              onChange={(e) => onToggleRollover(e.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
          </label>

          {rolloverEnabled && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onChangeRolloverMode('positive_only')}
                className={`min-h-10 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  rolloverMode === 'positive_only'
                    ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t('rolloverPositiveOnly')}
              </button>
              <button
                type="button"
                onClick={() => onChangeRolloverMode('both')}
                className={`min-h-10 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  rolloverMode === 'both'
                    ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t('rolloverBoth')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/EnvelopeSavingsTransferSheet.tsx`

```tsx
import { ArrowLeftRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { useTranslation } from '../../i18n';
import type { EnvelopeSavingsTransferDirection } from '../../services/envelopeSavingsTransfer.service';
import type { EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';
import { roundCurrency } from '../../utils/currency';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

export interface EnvelopeSavingsTransferSheetProps {
  isOpen: boolean;
  onClose: () => void;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  initialDirection?: EnvelopeSavingsTransferDirection;
  initialEnvelopeId?: string | null;
  initialGoalId?: string | null;
  initialAmount?: number | null;
  isSubmitting?: boolean;
  onSubmit: (payload: {
    direction: EnvelopeSavingsTransferDirection;
    envelopeId: string;
    goalId: string;
    amount: number;
  }) => Promise<void> | void;
}

function getEnvelopeTransferableRemaining(envelope: EnvelopeItem | undefined): number {
  if (!envelope) return 0;
  const available = roundCurrency(
    envelope.allocatedAmount + (envelope.rolloverAmount ?? 0) - envelope.spentOrPaidAmount
  );
  return roundCurrency(Math.max(0, Math.min(available, envelope.allocatedAmount)));
}

function getEnvelopeOverspend(envelope: EnvelopeItem | undefined): number {
  if (!envelope) return 0;
  const remaining = roundCurrency(
    envelope.allocatedAmount + (envelope.rolloverAmount ?? 0) - envelope.spentOrPaidAmount
  );
  return remaining < 0 ? roundCurrency(Math.abs(remaining)) : 0;
}

/**
 * Tiroir de transfert transverse à delta nul entre une enveloppe variable et un objectif d'épargne.
 */
export function EnvelopeSavingsTransferSheet({
  isOpen,
  onClose,
  envelopes,
  goals,
  initialDirection = 'envelope_to_savings',
  initialEnvelopeId = null,
  initialGoalId = null,
  initialAmount = null,
  isSubmitting = false,
  onSubmit
}: EnvelopeSavingsTransferSheetProps) {
  const { t } = useTranslation('common');
  const [direction, setDirection] = useState<EnvelopeSavingsTransferDirection>(initialDirection);
  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState<string>('');
  const [selectedGoalId, setSelectedGoalId] = useState<string>('');
  const [amountInput, setAmountInput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDirection(initialDirection);
    const defaultEnv =
      envelopes.find((item) => item.id === initialEnvelopeId) ??
      envelopes.find((item) => getEnvelopeTransferableRemaining(item) > 0) ??
      envelopes[0];
    const defaultGoal =
      goals.find((item) => item.id === initialGoalId) ??
      goals.find((item) => item.currentAmount > 0) ??
      goals[0];

    setSelectedEnvelopeId(defaultEnv?.id ?? '');
    setSelectedGoalId(defaultGoal?.id ?? '');

    if (initialAmount && initialAmount > 0) {
      setAmountInput(String(roundCurrency(initialAmount)));
    } else if (initialDirection === 'envelope_to_savings') {
      const rem = getEnvelopeTransferableRemaining(defaultEnv);
      setAmountInput(rem > 0 ? String(rem) : '');
    } else {
      const overspend = getEnvelopeOverspend(defaultEnv);
      const maxGoal = roundCurrency(defaultGoal?.currentAmount ?? 0);
      const suggested = overspend > 0 ? Math.min(overspend, maxGoal) : Math.min(50, maxGoal);
      setAmountInput(suggested > 0 ? String(roundCurrency(suggested)) : '');
    }
    setError(null);
  }, [isOpen, initialDirection, initialEnvelopeId, initialGoalId, initialAmount, envelopes, goals]);

  const selectedEnvelope = useMemo(
    () => envelopes.find((item) => item.id === selectedEnvelopeId),
    [envelopes, selectedEnvelopeId]
  );
  const selectedGoal = useMemo(
    () => goals.find((item) => item.id === selectedGoalId),
    [goals, selectedGoalId]
  );

  const envelopeRemaining = useMemo(
    () => getEnvelopeTransferableRemaining(selectedEnvelope),
    [selectedEnvelope]
  );
  const goalBalance = roundCurrency(selectedGoal?.currentAmount ?? 0);

  const maxAmount = direction === 'envelope_to_savings' ? envelopeRemaining : goalBalance;
  const parsedAmount = roundCurrency(Number(amountInput.replace(',', '.')));
  const isAmountValid =
    Number.isFinite(parsedAmount) && parsedAmount > 0 && parsedAmount <= maxAmount;

  const nextEnvelopeRemaining = useMemo(() => {
    if (!selectedEnvelope) return 0;
    const currentRemaining = roundCurrency(
      selectedEnvelope.allocatedAmount +
        (selectedEnvelope.rolloverAmount ?? 0) -
        selectedEnvelope.spentOrPaidAmount
    );
    if (!isAmountValid) return currentRemaining;
    return direction === 'envelope_to_savings'
      ? roundCurrency(currentRemaining - parsedAmount)
      : roundCurrency(currentRemaining + parsedAmount);
  }, [direction, isAmountValid, parsedAmount, selectedEnvelope]);

  const nextGoalBalance = useMemo(() => {
    if (!selectedGoal) return 0;
    if (!isAmountValid) return goalBalance;
    return direction === 'envelope_to_savings'
      ? roundCurrency(goalBalance + parsedAmount)
      : roundCurrency(Math.max(0, goalBalance - parsedAmount));
  }, [direction, goalBalance, isAmountValid, parsedAmount, selectedGoal]);

  const applyRatio = (ratio: number) => {
    if (maxAmount <= 0) return;
    const next = roundCurrency(maxAmount * ratio);
    setAmountInput(next > 0 ? String(next) : '');
    setError(null);
  };

  const handleSubmit = async () => {
    if (!selectedEnvelope || !selectedGoal) {
      setError(t('envelopeSavingsTransfer.missingSelection'));
      return;
    }
    if (!isAmountValid) {
      setError(
        t('envelopeSavingsTransfer.invalidAmount', { max: formatCurrency(maxAmount) })
      );
      return;
    }
    setError(null);
    triggerHaptic('medium');
    await onSubmit({
      direction,
      envelopeId: selectedEnvelope.id,
      goalId: selectedGoal.id,
      amount: parsedAmount
    });
  };

  const envelopeOptions = useMemo(
    () =>
      envelopes.map((env) => {
        const rem = roundCurrency(
          env.allocatedAmount + (env.rolloverAmount ?? 0) - env.spentOrPaidAmount
        );
        return {
          value: env.id,
          label: env.name,
          icon: env.icon || '🛍️',
          sublabel: formatCurrency(rem)
        };
      }),
    [envelopes]
  );

  const goalOptions = useMemo(
    () =>
      goals.map((goal) => ({
        value: goal.id,
        label: goal.name,
        icon: goal.icon || '💰',
        sublabel: formatCurrency(goal.currentAmount)
      })),
    [goals]
  );

  const hasData = envelopes.length > 0 && goals.length > 0;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('envelopeSavingsTransfer.title')}
      footer={
        hasData ? (
          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
              {t('cancel')}
            </Button>
            <Button
              type="button"
              variant="primary"
              disabled={!isAmountValid || isSubmitting}
              onClick={() => void handleSubmit()}
              className="flex-1"
            >
              {isSubmitting
                ? t('envelopeSavingsTransfer.submitting')
                : t('envelopeSavingsTransfer.submit')}
            </Button>
          </div>
        ) : undefined
      }
    >
      {!hasData ? (
        <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('envelopeSavingsTransfer.emptyState')}
        </p>
      ) : (
        <div className="space-y-4">
          {/* Switch de sens */}
          <div
            role="tablist"
            aria-label={t('envelopeSavingsTransfer.directionAria')}
            className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={direction === 'envelope_to_savings'}
              onClick={() => {
                setDirection('envelope_to_savings');
                setError(null);
              }}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                direction === 'envelope_to_savings'
                  ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              {t('envelopeSavingsTransfer.toSavingsTab')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={direction === 'savings_to_envelope'}
              onClick={() => {
                setDirection('savings_to_envelope');
                setError(null);
              }}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                direction === 'savings_to_envelope'
                  ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              {t('envelopeSavingsTransfer.toEnvelopeTab')}
            </button>
          </div>

          {/* Sélecteur Enveloppe */}
          <DropdownSelect
            label={
              direction === 'envelope_to_savings'
                ? t('envelopeSavingsTransfer.sourceEnvelopeLabel')
                : t('envelopeSavingsTransfer.targetEnvelopeLabel')
            }
            options={envelopeOptions}
            value={selectedEnvelopeId}
            onChange={(nextId) => {
              setSelectedEnvelopeId(nextId);
              setError(null);
            }}
          />

          {/* Sélecteur Objectif d'épargne */}
          <DropdownSelect
            label={
              direction === 'envelope_to_savings'
                ? t('envelopeSavingsTransfer.targetGoalLabel')
                : t('envelopeSavingsTransfer.sourceGoalLabel')
            }
            options={goalOptions}
            value={selectedGoalId}
            onChange={(nextId) => {
              setSelectedGoalId(nextId);
              setError(null);
            }}
          />

          {/* Montant + puces rapides */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="transfer-amount-input"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('envelopeSavingsTransfer.amountLabel')}
              </label>
              <span className="privacy-amount text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {t('envelopeSavingsTransfer.availableMax', { amount: formatCurrency(maxAmount) })}
              </span>
            </div>
            <input
              id="transfer-amount-input"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                setError(null);
              }}
              placeholder="0,00"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-xl font-bold tabular-nums text-slate-900 focus:border-[#7C3AED] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
            />
            <div className="flex items-center justify-center gap-2">
              {[
                { label: '25 %', ratio: 0.25 },
                { label: '50 %', ratio: 0.5 },
                { label: t('envelopeSavingsTransfer.allChip'), ratio: 1 }
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  disabled={maxAmount <= 0}
                  onClick={() => applyRatio(chip.ratio)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-[#7C3AED] disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {error}
            </p>
          ) : null}

          {/* Aperçu Avant / Après */}
          {selectedEnvelope && selectedGoal ? (
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-700/80 dark:bg-slate-800/50">
              <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <ArrowLeftRight className="h-3.5 w-3.5 text-[#7C3AED]" aria-hidden="true" />
                  {t('envelopeSavingsTransfer.previewTitle')}
                </span>
                {direction === 'envelope_to_savings' ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('envelopeSavingsTransfer.zeroBasedPreserved')}
                  </span>
                ) : null}
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                    {selectedEnvelope.icon} {selectedEnvelope.name}
                  </span>
                  <span className="privacy-amount font-bold tabular-nums text-slate-900 dark:text-slate-50">
                    {formatCurrency(nextEnvelopeRemaining)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                    {selectedGoal.icon || '💰'} {selectedGoal.name}
                  </span>
                  <span className="privacy-amount font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(nextGoalBalance)}
                  </span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/EnvelopesList.tsx`

```tsx
import { ArrowRightLeft, ArrowUpDown, GripVertical, LayoutGrid, List, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { PastelEnvelopeCard } from '../../components/ui/PastelEnvelopeCard';
import { RingGauge } from '../../components/ui/RingGauge';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { useTranslation } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { sortEnvelopesByOrder } from './SectionManageHeader';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export const ENVELOPES_VIEW_MODE_STORAGE_KEY = 'eparnio_envelopes_view_mode_v1';

export type EnvelopesDisplayMode = 'grid' | 'list';
export type EnvelopesSortKey = 'order' | 'remaining' | 'percent' | 'budget';

export interface EnvelopeQuickPreset {
  name: string;
  icon: string;
  color: string;
}

const ENVELOPE_EMPTY_PRESETS: readonly {
  labelKey: 'groceries' | 'dining' | 'transport' | 'leisure' | 'health';
  icon: string;
  color: string;
}[] = [
  { labelKey: 'groceries', icon: '🛒', color: '#3B82F6' },
  { labelKey: 'dining', icon: '🍽️', color: '#EC4899' },
  { labelKey: 'transport', icon: '🚗', color: '#6366F1' },
  { labelKey: 'leisure', icon: '🎉', color: '#F59E0B' },
  { labelKey: 'health', icon: '🩺', color: '#10B981' }
];

function loadSavedDisplayMode(): EnvelopesDisplayMode {
  if (typeof window === 'undefined' || !window.localStorage) return 'grid';
  try {
    const saved = window.localStorage.getItem(ENVELOPES_VIEW_MODE_STORAGE_KEY);
    return saved === 'list' ? 'list' : 'grid';
  } catch {
    return 'grid';
  }
}

function saveDisplayMode(mode: EnvelopesDisplayMode) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(ENVELOPES_VIEW_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

function getEnvelopeMetrics(envelope: EnvelopeItem) {
  const rollover = envelope.rolloverAmount ?? 0;
  const available = Math.round((envelope.allocatedAmount + rollover) * 100) / 100;
  const spent = Math.round((envelope.spentOrPaidAmount ?? 0) * 100) / 100;
  const remaining = Math.round((available - spent) * 100) / 100;
  const percent = available > 0 ? Math.round((spent / available) * 100) : spent > 0 ? 100 : 0;
  return { rollover, available, spent, remaining, percent };
}

export interface EnvelopesListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddEnvelope: () => void;
  onAddEnvelopePreset?: (preset: EnvelopeQuickPreset) => void;
  onSelectEnvelope: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onReorder?: (orderedIds: string[]) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Enveloppes » (Dépenses variables) :
 * Jauge circulaire « Reste dans les enveloppes », bascule Grille / Liste compacte et tri rapide.
 */
export function EnvelopesList({
  items,
  summary,
  onAddEnvelope,
  onAddEnvelopePreset,
  onSelectEnvelope,
  onQuickAddExpense,
  onCoverOverspend,
  onReorder,
  zeroBasedActions
}: EnvelopesListProps) {
  const { t, language } = useTranslation('envelopes');
  const { t: tCommon } = useTranslation('common');
  const isEn = language === 'en';
  const [displayMode, setDisplayMode] = useState<EnvelopesDisplayMode>(() =>
    loadSavedDisplayMode()
  );
  const [sortKey, setSortKey] = useState<EnvelopesSortKey>('order');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isReorderMode, setIsReorderMode] = useState(false);

  const handleChangeDisplayMode = (mode: EnvelopesDisplayMode) => {
    setDisplayMode(mode);
    saveDisplayMode(mode);
  };

  const orderedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);
  const canSort = orderedItems.length >= 4;
  const effectiveSortKey: EnvelopesSortKey = canSort ? sortKey : 'order';

  const sortedItems = useMemo(() => {
    if (effectiveSortKey === 'order') return orderedItems;
    return [...orderedItems].sort((a, b) => {
      const mA = getEnvelopeMetrics(a);
      const mB = getEnvelopeMetrics(b);
      if (effectiveSortKey === 'remaining') return mA.remaining - mB.remaining;
      if (effectiveSortKey === 'percent') return mB.percent - mA.percent;
      return mB.available - mA.available;
    });
  }, [orderedItems, effectiveSortKey]);

  const totalRollover = useMemo(
    () => orderedItems.reduce((acc, item) => acc + (item.rolloverAmount ?? 0), 0),
    [orderedItems]
  );
  const totalAvailable = Math.round((summary.plannedEnvelopes + totalRollover) * 100) / 100;
  const remainingInEnvelopes = Math.round((totalAvailable - summary.spentVariables) * 100) / 100;

  const sortOptions: readonly { key: EnvelopesSortKey; label: string }[] = [
    { key: 'order', label: isEn ? 'Order' : 'Ordre' },
    { key: 'remaining', label: isEn ? 'Remaining' : 'Restant' },
    { key: 'percent', label: isEn ? '% used' : '% utilisé' },
    { key: 'budget', label: isEn ? 'Budget' : 'Budget' }
  ];
  const activeSortLabel =
    sortOptions.find((option) => option.key === effectiveSortKey)?.label ??
    (isEn ? 'Sort' : 'Trier');

  const canReorder = Boolean(onReorder) && sortedItems.length >= 2 && effectiveSortKey === 'order';
  const isReorderingActive = canReorder && isReorderMode;
  const sortedIds = useMemo(() => sortedItems.map((item) => item.id), [sortedItems]);

  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sortedIds,
    onReorder: (nextIds) => onReorder?.(nextIds),
    disabled: !isReorderingActive,
    axis: displayMode === 'grid' ? 'both' : 'y'
  });

  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-3 flex items-start justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <div>
              <span className="text-slate-500">{t('allocatedLabel')}</span>
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(summary.plannedEnvelopes)}
              </span>
            </div>
            {totalRollover > 0 && (
              <span
                data-testid="envelopes-rollover-badge"
                className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                {t('rolloverBadge', { amount: formatCurrency(totalRollover) })}
              </span>
            )}
          </div>
          <div className="shrink-0">
            <span className="text-slate-500">{t('spentLabel')}</span>
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(summary.spentVariables)}
            </span>
          </div>
        </div>

        <RingGauge
          value={remainingInEnvelopes}
          max={Math.max(totalAvailable, Math.abs(remainingInEnvelopes), 1)}
          label={t('remainingInEnvelopes')}
        />
      </Card>

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={t('title')} className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <h2 className="truncate text-base font-bold text-slate-900 dark:text-slate-50">
              {t('title')}
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {sortedItems.length}
            </span>
          </div>

          {sortedItems.length >= 2 ? (
            <div
              role="group"
              aria-label={isEn ? 'Envelopes view mode' : "Mode d'affichage des enveloppes"}
              className="inline-flex shrink-0 items-center rounded-full bg-slate-200/70 p-0.5 dark:bg-slate-800"
            >
              <button
                type="button"
                aria-pressed={displayMode === 'grid'}
                aria-label={isEn ? 'Grid view' : 'Vue grille'}
                onClick={() => handleChangeDisplayMode('grid')}
                className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-all ${
                  displayMode === 'grid'
                    ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={displayMode === 'list'}
                aria-label={isEn ? 'Compact list view' : 'Vue liste compacte'}
                onClick={() => handleChangeDisplayMode('list')}
                className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-all ${
                  displayMode === 'list'
                    ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-700 dark:text-violet-300'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        {sortedItems.length >= 2 && (canReorder || canSort) ? (
          <div className="flex flex-wrap items-center gap-1.5 px-1">
            {canReorder ? (
              <button
                type="button"
                aria-pressed={isReorderingActive}
                aria-label={
                  isReorderingActive
                    ? tCommon('reorder.doneAria')
                    : tCommon('reorder.startAria')
                }
                onClick={() => setIsReorderMode((prev) => !prev)}
                className={`inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                  isReorderingActive
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                }`}
              >
                <GripVertical className="h-3 w-3" aria-hidden="true" />
                <span>
                  {isReorderingActive ? tCommon('reorder.done') : tCommon('reorder.action')}
                </span>
              </button>
            ) : null}

            {canSort ? (
              <button
                type="button"
                aria-expanded={isSortOpen}
                aria-label={isEn ? 'Sort envelopes' : 'Trier les enveloppes'}
                onClick={() => setIsSortOpen((prev) => !prev)}
                className={`inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                  isSortOpen || effectiveSortKey !== 'order'
                    ? 'bg-violet-50 text-[#7C3AED] ring-1 ring-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-800'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                }`}
              >
                <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                <span>
                  {effectiveSortKey === 'order' ? (isEn ? 'Sort' : 'Trier') : activeSortLabel}
                </span>
              </button>
            ) : null}
          </div>
        ) : null}

        {canSort && isSortOpen ? (
          <div
            role="group"
            aria-label={isEn ? 'Sort envelopes' : 'Trier les enveloppes'}
            className="flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5"
          >
            {sortOptions.map((option) => {
              const isActive = effectiveSortKey === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSortKey(option.key)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-sm'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : null}

        {sortedItems.length === 0 ? (
          <Card className="text-center">
            <EmptyStateIllustration variant="envelopes" className="mx-auto mb-2 h-24 w-28" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {t('emptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{t('emptySubtitle')}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {ENVELOPE_EMPTY_PRESETS.map((preset) => {
                const name = tCommon(`envelopePresets.${preset.labelKey}`);
                return (
                  <button
                    key={preset.labelKey}
                    type="button"
                    onClick={() =>
                      onAddEnvelopePreset
                        ? onAddEnvelopePreset({ name, icon: preset.icon, color: preset.color })
                        : onAddEnvelope()
                    }
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:bg-violet-950/50"
                  >
                    <span aria-hidden="true">{preset.icon}</span>
                    <span>{name}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4">
              <Button type="button" variant="primary" onClick={onAddEnvelope}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('createFirstCta')}
              </Button>
            </div>
          </Card>
        ) : displayMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {sortedItems.map((envelope) => {
              const isBeingDragged = draggingId === envelope.id;
              const isDropTarget =
                overId === envelope.id && draggingId !== null && draggingId !== envelope.id;
              return (
                <div
                  key={envelope.id}
                  ref={registerItemRef(envelope.id)}
                  style={
                    isBeingDragged
                      ? { transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)` }
                      : undefined
                  }
                  className={`relative rounded-3xl transition-shadow ${
                    isBeingDragged
                      ? 'z-20 scale-[1.03] shadow-xl ring-2 ring-[#7C3AED]'
                      : isDropTarget
                        ? 'ring-2 ring-dashed ring-[#7C3AED]/70'
                        : ''
                  }`}
                >
                  <PastelEnvelopeCard
                    envelope={envelope}
                    onSelect={onSelectEnvelope}
                    onQuickAddExpense={isReorderingActive ? undefined : onQuickAddExpense}
                    onCoverOverspend={isReorderingActive ? undefined : onCoverOverspend}
                  />
                  {isReorderingActive ? (
                    <button
                      type="button"
                      {...getHandleProps(envelope.id)}
                      aria-label={tCommon('reorder.dragHandleAria', { name: envelope.name })}
                      title={tCommon('reorder.dragHandleTitle')}
                      className="absolute right-2 top-2 z-10 inline-flex h-9 w-9 cursor-grab items-center justify-center rounded-full bg-white/95 text-[#7C3AED] shadow-card ring-1 ring-violet-200 active:cursor-grabbing dark:bg-slate-800/95 dark:text-violet-300 dark:ring-violet-700"
                    >
                      <GripVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            {sortedItems.map((envelope) => {
              const { rollover, available, spent, remaining, percent } =
                getEnvelopeMetrics(envelope);
              const isOver = remaining < 0;
              const isWarning = !isOver && percent >= 80;
              const barColor = isOver
                ? '#EF4444'
                : isWarning
                  ? '#F59E0B'
                  : envelope.color || '#3B82F6';
              const clampedPercent = Math.min(Math.max(percent, 0), 100);
              const isBeingDragged = draggingId === envelope.id;
              const isDropTarget =
                overId === envelope.id && draggingId !== null && draggingId !== envelope.id;

              return (
                <div
                  key={envelope.id}
                  ref={registerItemRef(envelope.id)}
                  style={
                    isBeingDragged
                      ? { transform: `translate3d(0, ${dragOffset.y}px, 0)` }
                      : undefined
                  }
                  className={`rounded-2xl bg-white p-3 shadow-card ring-1 transition-shadow dark:bg-slate-900 ${
                    isBeingDragged
                      ? 'relative z-20 scale-[1.02] shadow-lg ring-2 ring-[#7C3AED]'
                      : isDropTarget
                        ? 'ring-2 ring-dashed ring-[#7C3AED]/70'
                        : 'ring-slate-100 active:scale-[0.99] dark:ring-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                  {isReorderingActive ? (
                    <button
                      type="button"
                      {...getHandleProps(envelope.id)}
                      aria-label={tCommon('reorder.dragHandleAria', { name: envelope.name })}
                      title={tCommon('reorder.dragHandleTitle')}
                      className="inline-flex h-10 w-8 shrink-0 cursor-grab items-center justify-center rounded-xl text-[#7C3AED] hover:bg-violet-50 active:cursor-grabbing dark:text-violet-300 dark:hover:bg-violet-950/50"
                    >
                      <GripVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => onSelectEnvelope(envelope)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base"
                          style={{
                            backgroundColor: `${envelope.color || '#3B82F6'}1A`,
                            border: `1.5px solid ${envelope.color || '#3B82F6'}55`
                          }}
                          aria-hidden="true"
                        >
                          {envelope.icon || '🛍️'}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                            {envelope.name}
                          </p>
                          {rollover > 0 ? (
                            <p className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                              +{formatCurrency(rollover)} {isEn ? 'rollover' : 'report'}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <span
                        className={`shrink-0 text-sm font-bold tabular-nums ${
                          isOver
                            ? 'text-rose-600 dark:text-rose-400'
                            : isWarning
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {formatCurrency(remaining)}
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${clampedPercent}%`, backgroundColor: barColor }}
                      />
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      <span>
                        {formatCurrency(spent)} / {formatCurrency(available)}
                      </span>
                      <span
                        className={`font-semibold ${
                          isOver
                            ? 'text-rose-600 dark:text-rose-400'
                            : isWarning
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {percent} %
                      </span>
                    </div>
                  </button>
                  {onQuickAddExpense && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onQuickAddExpense(envelope);
                      }}
                      aria-label={t('quickAddExpenseAria', { name: envelope.name })}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 active:scale-95 dark:bg-blue-950/60 dark:text-blue-300"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  )}
                  </div>

                  {isOver && onCoverOverspend ? (
                    <div className="mt-2 flex justify-end border-t border-slate-100 pt-2 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => onCoverOverspend(envelope)}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 transition-colors hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300"
                      >
                        <ArrowRightLeft className="h-3 w-3" aria-hidden="true" />
                        <span>{isEn ? 'Cover overspend' : 'Couvrir'}</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
```

---

## `frontend/src/features/budget/FixedChargesList.tsx`

```tsx
import { CalendarClock, CheckCheck, ListFilter, Repeat } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { CheckableListCard } from '../../components/ui/CheckableListCard';
import { ListFilterBar } from '../../components/ui/ListFilterBar';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { translate } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import { formatCurrency, toDateInputValue } from '../../utils/format';
import { FixedChargesBulkCheckSheet } from './fixed-charges/FixedChargesBulkCheckSheet';
import { FixedChargesEmptyState } from './fixed-charges/FixedChargesEmptyState';
import { FixedChargesScheduleView } from './fixed-charges/FixedChargesScheduleView';
import {
  type ChargeFilter,
  FixedChargesSummaryCard
} from './fixed-charges/FixedChargesSummaryCard';
import {
  buildReorderedIds,
  SectionManageHeader,
  sortEnvelopesByOrder
} from './SectionManageHeader';
import { SubscriptionsSummaryCard } from './SubscriptionsSummaryCard';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export interface FixedChargeQuickPreset {
  name: string;
  icon: string;
  color: string;
  isRecurring: boolean;
}

export interface FixedChargesListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  activeBalance?: number;
  onAddFixedCharge: () => void;
  onAddFixedChargePreset?: (preset: FixedChargeQuickPreset) => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onBulkTogglePaid?: (envelopeIds: string[], isPaid: boolean) => Promise<void> | void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteFixedCharge: (item: EnvelopeItem) => void;
  onSyncRecurring?: () => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Dépenses » (Dépenses fixes) :
 * Jauge circulaire « Reste à dépenser » = `remainingToLive`,
 * détail « Tout voir ▶ » et historique pointable en 1 tap.
 */
export function FixedChargesList({
  items,
  summary,
  activeBalance,
  onAddFixedCharge,
  onAddFixedChargePreset,
  onEditFixedCharge,
  onTogglePaid,
  onBulkTogglePaid,
  onReorder,
  onDeleteFixedCharge,
  onSyncRecurring,
  zeroBasedActions
}: FixedChargesListProps) {
  const [isManageMode, setIsManageMode] = useState(false);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [filter, setFilter] = useState<ChargeFilter>('all');
  const [viewMode, setViewMode] = useState<'list' | 'schedule' | 'subscriptions'>('list');
  const [includePaidInSchedule, setIncludePaidInSchedule] = useState(false);
  const [isBulkSheetOpen, setIsBulkSheetOpen] = useState(false);
  const [selectedBulkIds, setSelectedBulkIds] = useState<string[]>([]);
  const [isBulkSubmitting, setIsBulkSubmitting] = useState(false);
  const [lastBulkUndoIds, setLastBulkUndoIds] = useState<string[] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'order' | 'amount_desc' | 'amount_asc'>('order');

  useEffect(() => {
    if (!lastBulkUndoIds) return;
    const timer = window.setTimeout(() => setLastBulkUndoIds(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lastBulkUndoIds]);

  const sortedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);

  const dueUnpaidItems = useMemo(() => {
    const todayStr = toDateInputValue(new Date().toISOString());
    return sortedItems.filter((item) => !item.isPaid && toDateInputValue(item.date) <= todayStr);
  }, [sortedItems]);

  const dueUnpaidTotal = useMemo(
    () => dueUnpaidItems.reduce((sum, item) => sum + item.allocatedAmount, 0),
    [dueUnpaidItems]
  );

  const selectedBulkTotal = useMemo(() => {
    const idSet = new Set(selectedBulkIds);
    return dueUnpaidItems
      .filter((item) => idSet.has(item.id))
      .reduce((sum, item) => sum + item.allocatedAmount, 0);
  }, [dueUnpaidItems, selectedBulkIds]);

  const openBulkSheet = () => {
    setSelectedBulkIds(dueUnpaidItems.map((item) => item.id));
    setIsBulkSheetOpen(true);
  };

  const handleToggleBulkSelect = (id: string) => {
    setSelectedBulkIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleConfirmBulkPaid = async () => {
    if (!onBulkTogglePaid || selectedBulkIds.length === 0) return;
    setIsBulkSubmitting(true);
    try {
      const idsToMark = [...selectedBulkIds];
      await onBulkTogglePaid(idsToMark, true);
      setIsBulkSheetOpen(false);
      setLastBulkUndoIds(idsToMark);
    } finally {
      setIsBulkSubmitting(false);
    }
  };

  const handleUndoBulkPaid = async () => {
    if (!onBulkTogglePaid || !lastBulkUndoIds?.length) return;
    const idsToRevert = [...lastBulkUndoIds];
    setLastBulkUndoIds(null);
    await onBulkTogglePaid(idsToRevert, false);
  };

  const paidTotal = useMemo(
    () =>
      sortedItems
        .filter((item) => item.isPaid)
        .reduce((acc, item) => acc + item.allocatedAmount, 0),
    [sortedItems]
  );

  const upcomingTotal = useMemo(
    () =>
      sortedItems
        .filter((item) => !item.isPaid)
        .reduce((acc, item) => acc + item.allocatedAmount, 0),
    [sortedItems]
  );

  const visibleItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = sortedItems.filter((item) => {
      if (viewMode === 'subscriptions' && !item.isSubscription) return false;
      if (filter === 'upcoming' && item.isPaid) return false;
      if (filter === 'paid' && !item.isPaid) return false;
      if (query && !item.name.toLowerCase().includes(query)) return false;
      return true;
    });
    if (sortBy === 'amount_desc') {
      return [...filtered].sort((a, b) => b.allocatedAmount - a.allocatedAmount);
    }
    if (sortBy === 'amount_asc') {
      return [...filtered].sort((a, b) => a.allocatedAmount - b.allocatedAmount);
    }
    return filtered;
  }, [filter, searchQuery, sortBy, sortedItems, viewMode]);

  const filteredTotal = useMemo(
    () => visibleItems.reduce((acc, item) => acc + item.allocatedAmount, 0),
    [visibleItems]
  );

  const paidCount = useMemo(() => sortedItems.filter((item) => item.isPaid).length, [sortedItems]);
  const subscriptionsCount = useMemo(
    () => sortedItems.filter((item) => Boolean(item.isSubscription)).length,
    [sortedItems]
  );

  const sortedIds = useMemo(() => sortedItems.map((item) => item.id), [sortedItems]);
  const canDragReorder = isManageMode && filter === 'all' && sortedItems.length >= 2;
  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sortedIds,
    onReorder,
    disabled: !canDragReorder,
    axis: 'y'
  });

  const handleMove = (index: number, direction: -1 | 1) => {
    const orderedIds = buildReorderedIds(sortedItems, index, direction);
    if (orderedIds) {
      onReorder(orderedIds);
    }
  };

  return (
    <div className="space-y-4">
      <FixedChargesSummaryCard
        summary={summary}
        activeBalance={activeBalance}
        paidTotal={paidTotal}
        upcomingTotal={upcomingTotal}
        isBreakdownOpen={isBreakdownOpen}
        onToggleBreakdown={() => setIsBreakdownOpen((previous) => !previous)}
        filter={filter}
        onFilterChange={setFilter}
      />

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={translate('common.a11y.fixedChargesHistory')} className="space-y-2.5">
        {onSyncRecurring && (sortedItems.length === 0 || isManageMode) ? (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => void onSyncRecurring()}
              className="min-h-11 rounded-full bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/60"
            >
              Reconduire le mois précédent
            </button>
          </div>
        ) : null}
        <SectionManageHeader
          title="Historique des dépenses fixes"
          count={sortedItems.length}
          isManageMode={isManageMode}
          manageButtonLabel="Gérer l’ordre et supprimer des dépenses fixes"
          onToggleManageMode={() => setIsManageMode((previous) => !previous)}
        />

        {onBulkTogglePaid && dueUnpaidItems.length >= 2 && (
          <button
            type="button"
            onClick={openBulkSheet}
            className="flex w-full min-h-11 items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
          >
            <CheckCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Pointer {dueUnpaidItems.length} charges échues ({formatCurrency(dueUnpaidTotal)})
            </span>
          </button>
        )}

        {lastBulkUndoIds && lastBulkUndoIds.length > 0 && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <span>{lastBulkUndoIds.length} charges pointées comme payées.</span>
            <button
              type="button"
              onClick={() => void handleUndoBulkPaid()}
              className="rounded-lg bg-white/15 px-2.5 py-1 font-semibold text-white hover:bg-white/25"
            >
              Annuler
            </button>
          </div>
        )}

        {sortedItems.length > 0 && (
          <div
            role="tablist"
            aria-label={translate('common.a11y.fixedChargesViewMode')}
            className="flex items-center gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/90"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'list'}
              onClick={() => setViewMode('list')}
              className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-900 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Liste</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'schedule'}
              onClick={() => setViewMode('schedule')}
              className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                viewMode === 'schedule'
                  ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-900 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Échéancier</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'subscriptions'}
              onClick={() => setViewMode('subscriptions')}
              className={`inline-flex min-h-11 flex-[1.35] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                viewMode === 'subscriptions'
                  ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-900 dark:text-violet-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <Repeat className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Abonnements</span>
              {subscriptionsCount > 0 ? (
                <span className="rounded-full bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                  {subscriptionsCount}
                </span>
              ) : null}
            </button>
          </div>
        )}

        {sortedItems.length > 0 && viewMode === 'subscriptions' ? (
          <SubscriptionsSummaryCard
            fixedCharges={sortedItems}
            plannedIncome={summary.plannedIncome}
          />
        ) : null}

        {sortedItems.length > 0 && viewMode === 'list' ? (
          <ListFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Rechercher une dépense fixe…"
            sortOptions={[
              { value: 'order', label: 'Ordre' },
              { value: 'amount_desc', label: 'Montant ↓' },
              { value: 'amount_asc', label: 'Montant ↑' }
            ]}
            sortBy={sortBy}
            onSortChange={(val) => setSortBy(val as 'order' | 'amount_desc' | 'amount_asc')}
            isFilterActive={Boolean(searchQuery.trim() || filter !== 'all' || sortBy !== 'order')}
            resultCount={visibleItems.length}
            resultTotalFormatted={formatCurrency(filteredTotal)}
            onReset={() => {
              setSearchQuery('');
              setFilter('all');
              setSortBy('order');
            }}
          />
        ) : null}

        {sortedItems.length === 0 ? (
          <FixedChargesEmptyState
            onAddFixedCharge={onAddFixedCharge}
            onAddFixedChargePreset={onAddFixedChargePreset}
          />
        ) : viewMode === 'schedule' ? (
          <FixedChargesScheduleView
            sortedItems={sortedItems}
            searchQuery={searchQuery}
            paidCount={paidCount}
            includePaidInSchedule={includePaidInSchedule}
            onToggleIncludePaid={() => setIncludePaidInSchedule((prev) => !prev)}
            onShowPaid={() => setIncludePaidInSchedule(true)}
            onEditFixedCharge={onEditFixedCharge}
            onTogglePaid={onTogglePaid}
          />
        ) : visibleItems.length === 0 ? (
          <Card className="text-center">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Aucune dépense fixe dans ce filtre.
            </p>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {visibleItems.map((item) => {
              const sortedIndex = sortedItems.findIndex((candidate) => candidate.id === item.id);
              return (
                <CheckableListCard
                  key={item.id}
                  item={item}
                  isManageMode={isManageMode && filter === 'all'}
                  canMoveUp={sortedIndex > 0}
                  canMoveDown={sortedIndex < sortedItems.length - 1}
                  onEdit={onEditFixedCharge}
                  onTogglePaid={onTogglePaid}
                  onMoveUp={() => handleMove(sortedIndex, -1)}
                  onMoveDown={() => handleMove(sortedIndex, 1)}
                  onDelete={onDeleteFixedCharge}
                  dragHandleProps={canDragReorder ? getHandleProps(item.id) : undefined}
                  itemRef={registerItemRef(item.id)}
                  isDragging={draggingId === item.id}
                  isDropTarget={overId === item.id && draggingId !== null && draggingId !== item.id}
                  dragOffsetY={draggingId === item.id ? dragOffset.y : 0}
                />
              );
            })}
          </div>
        )}
      </section>

      <FixedChargesBulkCheckSheet
        isOpen={isBulkSheetOpen}
        onClose={() => setIsBulkSheetOpen(false)}
        dueUnpaidItems={dueUnpaidItems}
        selectedBulkIds={selectedBulkIds}
        selectedBulkTotal={selectedBulkTotal}
        activeBalance={activeBalance}
        isBulkSubmitting={isBulkSubmitting}
        onToggleSelectId={handleToggleBulkSelect}
        onConfirm={() => void handleConfirmBulkPaid()}
      />
    </div>
  );
}
```

---

## `frontend/src/features/budget/FixedChargesVarianceCard.tsx`

```tsx
import { TrendingDown, TrendingUp } from 'lucide-react';

export interface FixedChargeVarianceItem {
  envelopeId: string;
  name: string;
  icon: string;
  pillar: 'income' | 'fixed_charge';
  previousAmount: number;
  currentAmount: number;
  deltaAmount: number;
  deltaPercent: number;
}

export interface FixedChargesVarianceSummary {
  netDelta: number;
  increasesCount: number;
  decreasesCount: number;
  items: FixedChargeVarianceItem[];
}

export function VariancePill({ deltaAmount }: { deltaAmount: number }) {
  if (Math.abs(deltaAmount) < 0.01) return null;
  const isIncrease = deltaAmount > 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
        isIncrease
          ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
          : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
      }`}
    >
      {isIncrease ? '↗ +' : '↘ '}
      {deltaAmount.toLocaleString('fr-FR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}{' '}
      €
    </span>
  );
}

export function FixedChargesVarianceCard({
  summary,
}: {
  summary?: FixedChargesVarianceSummary;
}) {
  if (!summary || summary.items.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {summary.netDelta >= 0 ? (
            <TrendingUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          ) : (
            <TrendingDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          )}
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Évolution des charges fixes
          </h3>
        </div>
        <VariancePill deltaAmount={summary.netDelta} />
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-700">
        {summary.items.map((item) => (
          <div
            key={item.envelopeId}
            className="py-2 flex items-center justify-between gap-2 text-xs"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span>{item.icon}</span>
              <div className="min-w-0">
                <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {item.name}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                  Mois précédent : {item.previousAmount.toFixed(2)} €
                </p>
              </div>
            </div>
            <VariancePill deltaAmount={item.deltaAmount} />
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/GlobalSearchModal.tsx`

```tsx
import { ChevronLeft, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  type GlobalSearchFilterType,
  type GlobalSearchItem,
  type SearchBudgetSummary,
  searchBudgetItems
} from '../../services/search.service';
import { formatCurrency } from '../../utils/format';
import { filterQuickActions, type QuickPaletteAction } from './search/quickActions';
import { QuickActionsSection } from './search/QuickActionsSection';
import { SearchIdleHub } from './search/SearchIdleHub';
import { SearchResultsList } from './search/SearchResultsList';
import { SearchAdvancedFiltersPanel } from './search/SearchAdvancedFiltersPanel';
import {
  clearRecentSearches,
  FILTER_OPTION_KEYS,
  getMemberLabel,
  MONTH_NAME_KEYS,
  readRecentSearches,
  saveRecentSearch,
  type SearchBudgetMember
} from './search/searchUtils';

export type { SearchBudgetMember };

export interface GlobalSearchModalProps {
  isOpen: boolean;
  budgetId: string;
  isSharedBudget?: boolean;
  members?: SearchBudgetMember[];
  quickActions?: QuickPaletteAction[];
  onClose: () => void;
  onSelectResult: (item: GlobalSearchItem) => void;
  onDuplicateResult?: (item: GlobalSearchItem) => void;
}

export function GlobalSearchModal({
  isOpen,
  budgetId,
  isSharedBudget = false,
  members = [],
  quickActions = [],
  onClose,
  onSelectResult,
  onDuplicateResult
}: GlobalSearchModalProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<GlobalSearchFilterType>('all');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState<string>('');
  const [sortBy, setSortBy] = useState<'recent' | 'amount_desc' | 'amount_asc'>('recent');
  const [results, setResults] = useState<GlobalSearchItem[]>([]);
  const [summary, setSummary] = useState<SearchBudgetSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [highlightedActionIndex, setHighlightedActionIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeFilterCount =
    (dateFrom || dateTo ? 1 : 0) +
    (minAmount.trim() ? 1 : 0) +
    (maxAmount.trim() ? 1 : 0) +
    (tagFilter.trim() ? 1 : 0) +
    (selectedMemberId ? 1 : 0);

  const hasAdvancedFilter = activeFilterCount > 0;

  const resetAdvancedFilters = () => {
    setDateFrom('');
    setDateTo('');
    setMinAmount('');
    setMaxAmount('');
    setTagFilter('');
    setSelectedMemberId('');
  };

  const applyPeriodPreset = (preset: 'month' | '3months' | 'year') => {
    const now = new Date();
    const to = now.toISOString().slice(0, 10);
    if (preset === 'month') {
      const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))
        .toISOString()
        .slice(0, 10);
      setDateFrom(from);
      setDateTo(to);
    } else if (preset === '3months') {
      const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 2, 1))
        .toISOString()
        .slice(0, 10);
      setDateFrom(from);
      setDateTo(to);
    } else {
      const from = `${now.getUTCFullYear()}-01-01`;
      setDateFrom(from);
      setDateTo(to);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setRecentSearches(readRecentSearches(budgetId));
    setErrorMessage(null);
    setHighlightedActionIndex(-1);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [isOpen, budgetId]);

  const idleQuickActions = useMemo(
    () => filterQuickActions(quickActions, '', 6),
    [quickActions]
  );

  const matchedQuickActions = useMemo(() => {
    if (hasAdvancedFilter || !query.trim()) {
      return [];
    }
    return filterQuickActions(quickActions, query, 4);
  }, [quickActions, query, hasAdvancedFilter]);

  useEffect(() => {
    setHighlightedActionIndex(-1);
  }, [query, isOpen]);

  const handleRunQuickAction = (action: QuickPaletteAction) => {
    onClose();
    action.onRun();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      const activeList = query.trim() ? matchedQuickActions : idleQuickActions;
      if (activeList.length === 0) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setHighlightedActionIndex((prev) => (prev + 1) % activeList.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setHighlightedActionIndex((prev) => (prev <= 0 ? activeList.length - 1 : prev - 1));
      } else if (event.key === 'Enter' && highlightedActionIndex >= 0) {
        const selected = activeList[highlightedActionIndex];
        if (selected) {
          event.preventDefault();
          onClose();
          selected.onRun();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, query, matchedQuickActions, idleQuickActions, highlightedActionIndex]);

  useEffect(() => {
    setQuery('');
    setResults([]);
    setActiveFilter('all');
    setSelectedMemberId('');
    setSortBy('recent');
  }, [budgetId]);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();

    if (!trimmed && !hasAdvancedFilter && activeFilter !== 'notes') {
      setResults([]);
      setSummary(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setErrorMessage(null);

    const parsedMin = minAmount.trim() ? Number.parseFloat(minAmount.replace(',', '.')) : undefined;
    const parsedMax = maxAmount.trim() ? Number.parseFloat(maxAmount.replace(',', '.')) : undefined;

    const debounceId = window.setTimeout(async () => {
      try {
        const response = await searchBudgetItems(budgetId, {
          q: trimmed,
          ...(tagFilter.trim() ? { tag: tagFilter.trim() } : {}),
          ...(dateFrom ? { dateFrom } : {}),
          ...(dateTo ? { dateTo } : {}),
          ...(parsedMin !== undefined && Number.isFinite(parsedMin) ? { minAmount: parsedMin } : {}),
          ...(parsedMax !== undefined && Number.isFinite(parsedMax) ? { maxAmount: parsedMax } : {}),
          type: activeFilter,
          limit: 50
        });
        if (!cancelled) {
          setResults(response.items);
          setSummary(response.summary ?? null);
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            error instanceof Error ? error.message : t('searchErrorFallback')
          );
          setResults([]);
          setSummary(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(debounceId);
    };
  }, [
    isOpen,
    budgetId,
    query,
    activeFilter,
    dateFrom,
    dateTo,
    minAmount,
    maxAmount,
    tagFilter,
    hasAdvancedFilter
  ]);

  const memberMap = useMemo(() => {
    return new Map(members.map((m) => [m.userId, m]));
  }, [members]);

  const filteredAndSortedResults = useMemo(() => {
    const filtered = selectedMemberId
      ? results.filter((item) => item.memberId === selectedMemberId)
      : results;
    if (sortBy === 'recent') return filtered;
    return [...filtered].sort((a, b) =>
      sortBy === 'amount_desc' ? b.amount - a.amount : a.amount - b.amount
    );
  }, [results, selectedMemberId, sortBy]);

  const effectiveSummary = useMemo<SearchBudgetSummary | null>(() => {
    if (filteredAndSortedResults.length === 0) return null;
    if (!selectedMemberId && summary && summary.count === filteredAndSortedResults.length) {
      return summary;
    }
    let expensesTotal = 0;
    let incomesTotal = 0;
    for (const item of filteredAndSortedResults) {
      if (item.kind === 'income') {
        incomesTotal += item.amount;
      } else {
        expensesTotal += item.amount;
      }
    }
    return {
      count: filteredAndSortedResults.length,
      totalAmount: Math.round((expensesTotal + incomesTotal) * 100) / 100,
      expensesTotal: Math.round(expensesTotal * 100) / 100,
      incomesTotal: Math.round(incomesTotal * 100) / 100
    };
  }, [filteredAndSortedResults, selectedMemberId, summary]);

  const groupedResults = useMemo(() => {
    const groups = new Map<string, { label: string; items: GlobalSearchItem[] }>();
    for (const item of filteredAndSortedResults) {
      const key = `${item.year}-${String(item.month).padStart(2, '0')}`;
      const monthKey = MONTH_NAME_KEYS[item.month - 1];
      const monthName = monthKey ? t(monthKey) : t('searchMonthFallback', { month: item.month });
      const label = `${monthName} ${item.year}`;
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.set(key, { label, items: [item] });
      }
    }
    return Array.from(groups.values());
  }, [filteredAndSortedResults, t]);

  if (!isOpen) return null;

  const handleSelectItem = (item: GlobalSearchItem) => {
    if (query.trim()) {
      setRecentSearches(saveRecentSearch(budgetId, query));
    }
    onSelectResult(item);
    onClose();
  };

  const isIdle = !query.trim() && !hasAdvancedFilter && activeFilter !== 'notes';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('searchDialogAria')}
      className="fixed inset-0 z-50 flex flex-col bg-[#F6F7FB] dark:bg-slate-950"
    >
      {/* En-tête épuré à 2 lignes max */}
      <div className="border-b border-slate-200/80 bg-white/95 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label={t('searchCloseAria')}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-transform active:scale-95 dark:bg-slate-800 dark:text-slate-200"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchInputPlaceholder')}
              aria-label={t('searchInputAria')}
              className="w-full rounded-2xl border border-slate-200/90 bg-slate-100/80 py-2.5 pl-10 pr-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:bg-white focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-900"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('searchClearAria')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setShowAdvancedFilters((prev) => !prev)}
            aria-label={t('searchFiltersButton')}
            aria-expanded={showAdvancedFilters}
            className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
              showAdvancedFilters || hasAdvancedFilter
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            {activeFilterCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>

        {/* Ligne 2 : Onglets de type */}
        <div className="mx-auto mt-2.5 flex max-w-md gap-1.5 overflow-x-auto pb-0.5">
          {FILTER_OPTION_KEYS.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {t(option.labelKey)}
              </button>
            );
          })}
        </div>

        {/* Pilules amovibles uniquement si un filtre est actif */}
        {hasAdvancedFilter ? (
          <div className="mx-auto mt-2 flex max-w-md flex-wrap items-center gap-1.5">
            {dateFrom || dateTo ? (
              <button
                type="button"
                onClick={() => {
                  setDateFrom('');
                  setDateTo('');
                }}
                aria-label={isEn ? 'Remove date filter' : 'Retirer le filtre de date'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>
                  {dateFrom || '…'} → {dateTo || '…'}
                </span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {minAmount.trim() ? (
              <button
                type="button"
                onClick={() => setMinAmount('')}
                aria-label={isEn ? 'Remove min amount filter' : 'Retirer le montant minimum'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>≥ {minAmount} €</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {maxAmount.trim() ? (
              <button
                type="button"
                onClick={() => setMaxAmount('')}
                aria-label={isEn ? 'Remove max amount filter' : 'Retirer le montant maximum'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>≤ {maxAmount} €</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {tagFilter.trim() ? (
              <button
                type="button"
                onClick={() => setTagFilter('')}
                aria-label={isEn ? 'Remove tag filter' : 'Retirer le filtre tag'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>#{tagFilter.replace(/^#/, '')}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {selectedMemberId ? (
              <button
                type="button"
                onClick={() => setSelectedMemberId('')}
                aria-label={isEn ? 'Remove member filter' : 'Retirer le filtre membre'}
                className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-950/70 dark:text-violet-200"
              >
                <span>{getMemberLabel(memberMap.get(selectedMemberId))}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={resetAdvancedFilters}
              className="ml-auto text-[11px] font-semibold text-slate-500 hover:text-violet-600 dark:text-slate-400"
            >
              {isEn ? 'Clear all' : 'Tout effacer'}
            </button>
          </div>
        ) : null}

        {/* Panneau de filtres avancés structuré */}
        {showAdvancedFilters && (
          <SearchAdvancedFiltersPanel
            isEn={Boolean(isEn)}
            t={t}
            dateFrom={dateFrom}
            dateTo={dateTo}
            minAmount={minAmount}
            maxAmount={maxAmount}
            tagFilter={tagFilter}
            hasAdvancedFilter={hasAdvancedFilter}
            onDateFromChange={setDateFrom}
            onDateToChange={setDateTo}
            onMinAmountChange={setMinAmount}
            onMaxAmountChange={setMaxAmount}
            onTagFilterChange={setTagFilter}
            onApplyPeriodPreset={applyPeriodPreset}
            onReset={resetAdvancedFilters}
            onClose={() => setShowAdvancedFilters(false)}
          />
        )}
      </div>

      {/* Corps principal */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto max-w-md space-y-4">
          {errorMessage ? (
            <div className="rounded-2xl bg-red-50 p-4 text-center text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
              {errorMessage}
            </div>
          ) : isLoading ? (
            <div className="space-y-2.5" aria-label={t('searchLoading')}>
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="flex animate-pulse items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card dark:bg-slate-900"
                >
                  <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-2.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/70" />
                  </div>
                  <div className="h-4 w-14 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ))}
            </div>
          ) : isIdle ? (
            /* Hub d'exploration initial + Actions rapides */
            <SearchIdleHub
              isEn={isEn}
              idleQuickActions={idleQuickActions}
              highlightedActionIndex={highlightedActionIndex}
              onSelectQuickAction={handleRunQuickAction}
              onApplyPeriodPreset={applyPeriodPreset}
              onSetMinAmount={setMinAmount}
              isSharedBudget={isSharedBudget}
              members={members}
              onSelectMemberId={setSelectedMemberId}
              recentSearches={recentSearches}
              onClearRecentSearches={() => {
                clearRecentSearches(budgetId);
                setRecentSearches([]);
              }}
              onSelectRecentSearch={setQuery}
            />
          ) : groupedResults.length === 0 ? (
            matchedQuickActions.length > 0 ? (
              <QuickActionsSection
                heading={t('searchMatchingActionsHeading')}
                actions={matchedQuickActions}
                activeIndex={highlightedActionIndex}
                onSelectAction={handleRunQuickAction}
              />
            ) : (
              <div className="rounded-2xl bg-white p-6 text-center shadow-card dark:bg-slate-900">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {t('searchNoResultsTitle')}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t('searchNoResultsDesc')}
                </p>
              </div>
            )
          ) : (
            <>
              {matchedQuickActions.length > 0 ? (
                <QuickActionsSection
                  heading={t('searchMatchingActionsHeading')}
                  actions={matchedQuickActions}
                  activeIndex={highlightedActionIndex}
                  onSelectAction={handleRunQuickAction}
                />
              ) : null}

              {/* Carte synthèse + tri + filtre membre */}
              {effectiveSummary && effectiveSummary.count > 0 && (
                <div className="space-y-2.5 rounded-2xl border border-violet-200/80 bg-white p-3.5 shadow-card dark:border-violet-800/50 dark:bg-slate-900">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {effectiveSummary.count > 1
                        ? t('searchResultPlural', { count: effectiveSummary.count })
                        : t('searchResultSingular', { count: effectiveSummary.count })}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#7C3AED] dark:text-violet-300">
                      {t('searchTotalLabel', { amount: formatCurrency(effectiveSummary.totalAmount) })}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {filteredAndSortedResults.length > 1 ? (
                      <div
                        role="group"
                        aria-label={isEn ? 'Sort results' : 'Trier les résultats'}
                        className="flex items-center gap-1"
                      >
                        {(
                          [
                            { id: 'recent', label: isEn ? 'Most recent' : 'Plus récent' },
                            { id: 'amount_desc', label: isEn ? 'Amount ↓' : 'Montant ↓' },
                            { id: 'amount_asc', label: isEn ? 'Amount ↑' : 'Montant ↑' }
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={sortBy === opt.id}
                            onClick={() => setSortBy(opt.id)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              sortBy === opt.id
                                ? 'bg-[#7C3AED] text-white'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    ) : null}

                    {isSharedBudget && members.length > 0 ? (
                      <div
                        role="group"
                        aria-label={isEn ? 'Filter by member' : 'Filtrer par membre'}
                        className="flex items-center gap-1"
                      >
                        {members.map((member) => {
                          const isSelected = selectedMemberId === member.userId;
                          return (
                            <button
                              key={member.userId}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                setSelectedMemberId((prev) =>
                                  prev === member.userId ? '' : member.userId
                                )
                              }
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                                isSelected
                                  ? 'bg-violet-600 text-white'
                                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: member.color }}
                                aria-hidden="true"
                              />
                              <span>{getMemberLabel(member)}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              )}

              <SearchResultsList
                groupedResults={groupedResults}
                query={query}
                isSharedBudget={isSharedBudget}
                memberMap={memberMap}
                onSelectItem={handleSelectItem}
                onDuplicateItem={
                  onDuplicateResult
                    ? (item) => {
                        onDuplicateResult(item);
                        onClose();
                      }
                    : undefined
                }
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/IncomeList.tsx`

```tsx
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { useTranslation } from '../../i18n';
import { CheckableListCard } from '../../components/ui/CheckableListCard';
import { DonutSummaryCard } from '../../components/ui/DonutChart';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import {
  buildReorderedIds,
  SectionManageHeader,
  sortEnvelopesByOrder
} from './SectionManageHeader';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export interface IncomeListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddIncome: () => void;
  onEditIncome: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteIncome: (item: EnvelopeItem) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Revenus » : Donut € | %, solde Base Zéro
 * et historique pointable / réorganisable en mode ⚙️.
 */
export function IncomeList({
  items,
  summary,
  onAddIncome,
  onEditIncome,
  onTogglePaid,
  onReorder,
  onDeleteIncome,
  zeroBasedActions
}: IncomeListProps) {
  const { t } = useTranslation('budget');
  const [isManageMode, setIsManageMode] = useState(false);

  const sortedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);
  const sortedIds = useMemo(() => sortedItems.map((item) => item.id), [sortedItems]);
  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sortedIds,
    onReorder,
    disabled: !isManageMode || sortedItems.length < 2,
    axis: 'y'
  });

  const donutItems = useMemo(
    () =>
      sortedItems.map((item) => ({
        id: item.id,
        label: item.name,
        amount: item.allocatedAmount,
        color: item.color
      })),
    [sortedItems]
  );

  const handleMove = (index: number, direction: -1 | 1) => {
    const orderedIds = buildReorderedIds(sortedItems, index, direction);
    if (orderedIds) {
      onReorder(orderedIds);
    }
  };

  return (
    <div className="space-y-4">
      <DonutSummaryCard
        title={t('incomes.total')}
        total={summary.plannedIncome}
        items={donutItems}
        allowModeToggle
        emptyMessage={t('incomes.emptyDonut')}
      />

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={t('incomes.historyTitle')} className="space-y-2.5">
        <SectionManageHeader
          title={t('incomes.historyTitle')}
          count={sortedItems.length}
          isManageMode={isManageMode}
          manageButtonLabel={t('incomes.manageAria')}
          onToggleManageMode={() => setIsManageMode((previous) => !previous)}
        />

        {sortedItems.length === 0 ? (
          <Card className="text-center">
            <EmptyStateIllustration variant="revenues" className="mx-auto mb-2 h-24 w-28" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {t('incomes.emptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t('incomes.emptySubtitle')}
            </p>
            <div className="mt-4">
              <Button type="button" variant="primary" onClick={onAddIncome}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('incomes.createFirstCta')}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {sortedItems.map((item, index) => (
              <CheckableListCard
                key={item.id}
                item={item}
                isManageMode={isManageMode}
                canMoveUp={index > 0}
                canMoveDown={index < sortedItems.length - 1}
                onEdit={onEditIncome}
                onTogglePaid={onTogglePaid}
                onMoveUp={() => handleMove(index, -1)}
                onMoveDown={() => handleMove(index, 1)}
                onDelete={onDeleteIncome}
                dragHandleProps={
                  isManageMode && sortedItems.length >= 2 ? getHandleProps(item.id) : undefined
                }
                itemRef={registerItemRef(item.id)}
                isDragging={draggingId === item.id}
                isDropTarget={overId === item.id && draggingId !== null && draggingId !== item.id}
                dragOffsetY={draggingId === item.id ? dragOffset.y : 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
```

---

## `frontend/src/features/budget/MonthClosingWizard.tsx`

```tsx
import { type FormEvent, useEffect, useId, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { StoryDeck, type StorySlide } from '../../components/ui/StoryDeck';
import { formatAmountToKeypadString, parseAmountString } from '../../components/ui/NumericKeypad';
import { translate, useTranslation } from '../../i18n';
import {
  getPeriodPredictions,
  type CloseEnvelopeAction,
  type CloseEnvelopeDecisionPayload,
  type CloseNextMonthAdjustmentPayload,
  type ClosePeriodPayload
} from '../../services/period.service';
import type { NextMonthCalibrationItem } from '../../types/prediction.types';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';
import { formatCurrency, formatMonthLabel } from '../../utils/format';
import {
  isNextMonthCandidate,
  round2,
  type EnvelopeDecisionState,
  type NextMonthRowState
} from './closing/closingUtils';
import { MonthClosingNextMonthStep } from './closing/MonthClosingNextMonthStep';
import { MonthClosingSummaryStep } from './closing/MonthClosingSummaryStep';
import { MonthClosingSurplusStep } from './closing/MonthClosingSurplusStep';

export interface MonthClosingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  period: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  isSubmitting?: boolean;
  defaultMode?: 'stories' | 'detailed';
  onConfirmClose: (payload: ClosePeriodPayload) => Promise<void> | void;
}

/**
 * Assistant guidé Mobile-First en 3 étapes pour clôturer le mois :
 * 1. Bilan du cycle, 2. Affectation des surplus, 3. Aperçu et ajustement du mois suivant.
 */
export function MonthClosingWizard({
  isOpen,
  onClose,
  period,
  envelopes,
  goals,
  isSubmitting = false,
  defaultMode = 'stories',
  onConfirmClose
}: MonthClosingWizardProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const [viewMode, setViewMode] = useState<'stories' | 'detailed'>(defaultMode);
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyBulkAction, setStoryBulkAction] = useState<CloseEnvelopeAction>('rollover_next_month');
  const [storyBulkGoalId, setStoryBulkGoalId] = useState<string>(goals[0]?.id ?? '');
  const [isEnvelopeAdjusted, setIsEnvelopeAdjusted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [decisions, setDecisions] = useState<Record<string, EnvelopeDecisionState>>({});
  const [nextRows, setNextRows] = useState<Record<string, NextMonthRowState>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [suggestedCalibration, setSuggestedCalibration] = useState<NextMonthCalibrationItem[]>([]);
  const [calibrationApplied, setCalibrationApplied] = useState(false);

  useEffect(() => {
    if (!isOpen || !period?.budgetId || !period?.id) {
      setSuggestedCalibration([]);
      setCalibrationApplied(false);
      return;
    }
    let cancelled = false;
    getPeriodPredictions(period.budgetId, period.id)
      .then((res) => {
        if (cancelled) return;
        const preds = res?.predictions;
        if (!preds?.hasEnoughHistory) {
          setSuggestedCalibration([]);
          return;
        }
        setSuggestedCalibration(
          preds.nextMonthCalibration.filter(
            (item) => item.reasonCode !== 'insufficient_history' && Math.abs(item.delta) >= 5
          )
        );
      })
      .catch(() => {
        if (!cancelled) setSuggestedCalibration([]);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, period?.budgetId, period?.id]);
  const formId = useId();

  const nextCycle = useMemo(() => {
    if (!period) {
      const now = new Date();
      return { year: now.getFullYear(), month: now.getMonth() + 1 };
    }
    return period.month === 12
      ? { year: period.year + 1, month: 1 }
      : { year: period.year, month: period.month + 1 };
  }, [period]);

  const nextMonthLabel = useMemo(
    () => formatMonthLabel(new Date(nextCycle.year, nextCycle.month - 1, 1)),
    [nextCycle.month, nextCycle.year]
  );

  const variableStatuses = useMemo(
    () =>
      envelopes
        .filter((item) => item.pillar === 'variable_envelope')
        .sort((a, b) => a.order - b.order)
        .map((item) => {
          const available = round2(item.allocatedAmount + (item.rolloverAmount ?? 0));
          const remaining = round2(available - item.spentOrPaidAmount);
          return {
            envelope: item,
            available,
            remaining,
            isKept: remaining >= 0
          };
        }),
    [envelopes]
  );

  const surplusEnvelopes = useMemo(
    () => variableStatuses.filter((item) => item.remaining >= 0.01),
    [variableStatuses]
  );

  const carryoverCandidates = useMemo(
    () =>
      envelopes
        .filter((item) => isNextMonthCandidate(item, nextCycle.year, nextCycle.month))
        .sort((a, b) => {
          const orderMap = { income: 0, fixed_charge: 1, variable_envelope: 2, savings: 3 };
          const diff = orderMap[a.pillar] - orderMap[b.pillar];
          return diff !== 0 ? diff : a.order - b.order;
        }),
    [envelopes, nextCycle.month, nextCycle.year]
  );

  useEffect(() => {
    if (!isOpen || !period) return;
    setStep(1);
    setStoryIndex(0);
    setViewMode(defaultMode);
    setStoryBulkAction('rollover_next_month');
    setIsEnvelopeAdjusted(false);
    setErrorMessage(null);

    const defaultGoalId = goals[0]?.id ?? '';
    const initialDecisions: Record<string, EnvelopeDecisionState> = {};
    for (const entry of variableStatuses) {
      if (entry.remaining < 0.01) continue;
      initialDecisions[entry.envelope.id] = {
        action: entry.envelope.rolloverEnabled ? 'rollover_next_month' : 'reset_zero',
        goalId: defaultGoalId
      };
    }
    setDecisions(initialDecisions);

    const initialNextRows: Record<string, NextMonthRowState> = {};
    for (const item of carryoverCandidates) {
      initialNextRows[item.id] = {
        include: true,
        amountInput: formatAmountToKeypadString(item.allocatedAmount)
      };
    }
    setNextRows(initialNextRows);
  }, [isOpen, period, variableStatuses, carryoverCandidates, goals]);

  const keptCount = useMemo(
    () => variableStatuses.filter((item) => item.isKept).length,
    [variableStatuses]
  );

  const netVariableSavings = useMemo(
    () => round2(variableStatuses.reduce((sum, item) => sum + item.remaining, 0)),
    [variableStatuses]
  );

  const savingsRate = useMemo(() => {
    if (!period || period.summary.plannedIncome <= 0) return 0;
    return (
      Math.round((period.summary.plannedSavings / period.summary.plannedIncome) * 1000) / 10
    );
  }, [period]);

  const surplusSummary = useMemo(() => {
    let rollover = 0;
    let savings = 0;
    let reset = 0;
    for (const entry of surplusEnvelopes) {
      const choice = decisions[entry.envelope.id]?.action ?? 'reset_zero';
      if (choice === 'rollover_next_month') {
        rollover = round2(rollover + entry.remaining);
      } else if (choice === 'transfer_to_goal') {
        savings = round2(savings + entry.remaining);
      } else {
        reset = round2(reset + entry.remaining);
      }
    }
    return { rollover, savings, reset };
  }, [decisions, surplusEnvelopes]);

  const nextMonthSummary = useMemo(() => {
    let plannedIncome = 0;
    let plannedOutflows = 0;
    for (const item of carryoverCandidates) {
      const state = nextRows[item.id] ?? {
        include: true,
        amountInput: formatAmountToKeypadString(item.allocatedAmount)
      };
      if (!state.include) continue;
      const amount = parseAmountString(state.amountInput);
      if (item.pillar === 'income') {
        plannedIncome = round2(plannedIncome + amount);
      } else {
        plannedOutflows = round2(plannedOutflows + amount);
      }
    }
    return {
      plannedIncome,
      plannedOutflows,
      remainingToAllocate: round2(plannedIncome - plannedOutflows)
    };
  }, [carryoverCandidates, nextRows]);

  if (!period) {
    return null;
  }

  const handleDecisionActionChange = (envelopeId: string, action: CloseEnvelopeAction) => {
    setErrorMessage(null);
    setDecisions((prev) => ({
      ...prev,
      [envelopeId]: {
        action,
        goalId: prev[envelopeId]?.goalId || goals[0]?.id || ''
      }
    }));
  };

  const handleDecisionGoalChange = (envelopeId: string, goalId: string) => {
    setErrorMessage(null);
    setDecisions((prev) => ({
      ...prev,
      [envelopeId]: {
        action: prev[envelopeId]?.action ?? 'transfer_to_goal',
        goalId
      }
    }));
  };

  const handleValidateStep2 = () => {
    for (const entry of surplusEnvelopes) {
      const decision = decisions[entry.envelope.id];
      if (decision?.action === 'transfer_to_goal' && !decision.goalId) {
        setErrorMessage(t('closingSelectGoalError', { name: entry.envelope.name }));
        return;
      }
    }
    setErrorMessage(null);
    setStep(3);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const envelopeDecisions: CloseEnvelopeDecisionPayload[] = surplusEnvelopes.map((entry) => {
      const choice = decisions[entry.envelope.id];
      const action = choice?.action ?? 'reset_zero';
      return {
        envelopeId: entry.envelope.id,
        action,
        ...(action === 'transfer_to_goal' && choice?.goalId ? { goalId: choice.goalId } : {})
      };
    });

    for (const decision of envelopeDecisions) {
      if (decision.action === 'transfer_to_goal' && !decision.goalId) {
        setErrorMessage(t('closingSelectGoalAllError'));
        setStep(2);
        return;
      }
    }

    const nextMonthAdjustments: CloseNextMonthAdjustmentPayload[] = [];
    for (const item of carryoverCandidates) {
      const state = nextRows[item.id] ?? {
        include: true,
        amountInput: formatAmountToKeypadString(item.allocatedAmount)
      };
      const amount = parseAmountString(state.amountInput);
      if (state.include && (Number.isNaN(amount) || amount < 0)) {
        setErrorMessage(t('closingInvalidAmountError', { name: item.name }));
        return;
      }
      nextMonthAdjustments.push({
        sourceEnvelopeId: item.id,
        allocatedAmount: amount,
        include: state.include
      });
    }

    try {
      await onConfirmClose({
        envelopeDecisions,
        nextMonthAdjustments
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('closingErrorFallback')
      );
    }
  };

  const wizardSteps = [
    { id: 1 as const, label: t('closingStep1Label') },
    { id: 2 as const, label: t('closingStep2Label') },
    { id: 3 as const, label: t('closingStep3Label') }
  ];

  // Enveloppe la plus dépassée ou la plus sous-consommée pour la slide 2/4
  const envelopeToAdjust = useMemo(() => {
    if (variableStatuses.length === 0) return null;
    const exceeded = variableStatuses
      .filter((item) => item.remaining < 0)
      .sort((a, b) => a.remaining - b.remaining);
    if (exceeded[0]) return exceeded[0];
    return [...variableStatuses].sort((a, b) => b.remaining - a.remaining)[0] ?? null;
  }, [variableStatuses]);

  const applyGlobalSurplusDecision = (action: CloseEnvelopeAction, goalId?: string) => {
    setStoryBulkAction(action);
    const resolvedGoalId = goalId ?? storyBulkGoalId ?? goals[0]?.id ?? '';
    if (goalId !== undefined) {
      setStoryBulkGoalId(goalId);
    }
    setDecisions((prev) => {
      const next = { ...prev };
      for (const { envelope, remaining } of variableStatuses) {
        if (remaining > 0) {
          next[envelope.id] = {
            action,
            goalId: action === 'transfer_to_goal' ? resolvedGoalId : ''
          };
        }
      }
      return next;
    });
  };

  const storySlides: StorySlide[] = [
    {
      id: 'closing-wins',
      tone: 'emerald',
      eyebrow: `Bilan · ${period.label}`,
      title: 'Ce qui a bien marché',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm dark:bg-slate-800/80">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t('closingEnvelopesKept')}
              </p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
                {keptCount} / {variableStatuses.length}
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm dark:bg-slate-800/80">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t('closingSavingsRate')}
              </p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-violet-600 dark:text-violet-300">
                {savingsRate} %
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/90 p-4 text-center shadow-sm dark:bg-slate-800/80">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Surplus dégagé sur vos enveloppes
            </p>
            <p
              className={`mt-1 text-3xl font-extrabold tabular-nums ${
                netVariableSavings >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {netVariableSavings >= 0
                ? `+ ${formatCurrency(netVariableSavings)}`
                : formatCurrency(netVariableSavings)}
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'closing-adjust',
      tone: 'amber',
      eyebrow: `Ajustement · ${nextMonthLabel}`,
      title: 'Enveloppe à ajuster',
      content: envelopeToAdjust ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/90 p-4 shadow-sm dark:bg-slate-800/80">
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-2xl" aria-hidden="true">
                {envelopeToAdjust.envelope.icon}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                  {envelopeToAdjust.envelope.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {envelopeToAdjust.remaining < 0
                    ? `Dépassée de ${formatCurrency(Math.abs(envelopeToAdjust.remaining))}`
                    : `Excédent de ${formatCurrency(envelopeToAdjust.remaining)}`}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
              {formatCurrency(envelopeToAdjust.envelope.allocatedAmount)}
            </span>
          </div>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            disabled={isEnvelopeAdjusted}
            onClick={() => {
              const suggested = Math.max(
                0,
                round2(envelopeToAdjust.envelope.spentOrPaidAmount)
              );
              setNextRows((prev) => ({
                ...prev,
                [envelopeToAdjust.envelope.id]: {
                  include: true,
                  amountInput: formatAmountToKeypadString(suggested)
                }
              }));
              setIsEnvelopeAdjusted(true);
            }}
          >
            {isEnvelopeAdjusted
              ? `✓ Ajusté à ${formatCurrency(Math.max(0, round2(envelopeToAdjust.envelope.spentOrPaidAmount)))} pour ${nextMonthLabel}`
              : `Ajuster à ${formatCurrency(Math.max(0, round2(envelopeToAdjust.envelope.spentOrPaidAmount)))} pour ${nextMonthLabel}`}
          </Button>
        </div>
      ) : (
        <p className="rounded-2xl bg-white/90 p-4 text-xs text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
          {t('closingNoVariableEnvelopes')}
        </p>
      )
    },
    {
      id: 'closing-surplus',
      tone: 'violet',
      eyebrow: 'Décision rapide',
      title: 'Que faire du surplus ?',
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2">
            {(
              [
                { value: 'rollover_next_month', label: '🔄 Tout reporter au mois suivant' },
                { value: 'transfer_to_goal', label: '🐷 Verser vers un objectif d’épargne' },
                { value: 'reset_zero', label: '✨ Remettre les enveloppes à zéro' }
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={storyBulkAction === option.value}
                disabled={option.value === 'transfer_to_goal' && goals.length === 0}
                onClick={() => applyGlobalSurplusDecision(option.value)}
                className={`min-h-12 rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-colors disabled:opacity-40 ${
                  storyBulkAction === option.value
                    ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {storyBulkAction === 'transfer_to_goal' && goals.length > 0 && (
            <select
              aria-label={translate('common.a11y.targetSavingsGoal')}
              value={storyBulkGoalId || goals[0]?.id || ''}
              onChange={(event) =>
                applyGlobalSurplusDecision('transfer_to_goal', event.target.value)
              }
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
            >
              {goals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.icon} {goal.name}
                </option>
              ))}
            </select>
          )}
        </div>
      )
    },
    {
      id: 'closing-confirm',
      tone: 'sky',
      eyebrow: `Cap sur ${nextMonthLabel}`,
      title: `Prêt pour ${nextMonthLabel} !`,
      content: (
        <div className="space-y-3 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Votre cycle <strong>{period.label}</strong> va être clôturé et vos enveloppes & charges récurrentes seront reconduites pour <strong>{nextMonthLabel}</strong>.
          </p>
        </div>
      )
    }
  ];

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('closingTitle', { period: period.label })}
      errorMessage={errorMessage}
    >
      <form id={formId} method="post" noValidate onSubmit={handleSubmit} className="space-y-4 pb-6">
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'stories' ? 'detailed' : 'stories'))}
            className="text-xs font-semibold text-violet-600 underline-offset-2 hover:underline dark:text-violet-300"
          >
            {viewMode === 'stories' ? 'Passer en mode détaillé' : 'Revenir aux Stories guidées'}
          </button>
        </div>

        {viewMode === 'stories' ? (
          <StoryDeck
            slides={storySlides}
            activeIndex={storyIndex}
            onChangeIndex={setStoryIndex}
            finalAction={
              <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
                {isSubmitting ? t('closingSubmitting') : `Clôturer et démarrer ${nextMonthLabel}`}
              </Button>
            }
          />
        ) : (
        <>
        <nav aria-label={t('closingNavAria')}>
          <ol className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/90">
            {wizardSteps.map((item) => {
              const isCurrent = step === item.id;
              const isDone = step > item.id;
              return (
                <li
                  key={item.id}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex min-h-10 items-center justify-center rounded-xl px-2 text-center text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-white text-[#7C3AED] shadow-sm dark:bg-slate-900 dark:text-violet-300'
                      : isDone
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.label}
                </li>
              );
            })}
          </ol>
        </nav>

        {step === 1 && (
          <MonthClosingSummaryStep
            keptCount={keptCount}
            variableStatuses={variableStatuses}
            netVariableSavings={netVariableSavings}
            savingsRate={savingsRate}
            onNext={() => {
              setErrorMessage(null);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <MonthClosingSurplusStep
            formId={formId}
            surplusEnvelopes={surplusEnvelopes}
            surplusSummary={surplusSummary}
            decisions={decisions}
            goals={goals}
            errorMessage={errorMessage}
            onDecisionActionChange={handleDecisionActionChange}
            onDecisionGoalChange={handleDecisionGoalChange}
            onPrev={() => {
              setErrorMessage(null);
              setStep(1);
            }}
            onNext={handleValidateStep2}
          />
        )}

        {step === 3 && (
          <MonthClosingNextMonthStep
            formId={formId}
            nextMonthLabel={nextMonthLabel}
            nextMonthSummary={nextMonthSummary}
            carryoverCandidates={carryoverCandidates}
            surplusEnvelopes={surplusEnvelopes}
            decisions={decisions}
            nextRows={nextRows}
            isSubmitting={isSubmitting}
            errorMessage={errorMessage}
            onUpdateRow={(envelopeId, nextRow) =>
              setNextRows((prev) => ({ ...prev, [envelopeId]: nextRow }))
            }
            onPrev={() => {
              setErrorMessage(null);
              setStep(2);
            }}
            suggestedCalibrationCount={suggestedCalibration.length}
            calibrationApplied={calibrationApplied}
            onApplySuggestedCalibration={() => {
              setNextRows((prev) => {
                const updated = { ...prev };
                for (const item of suggestedCalibration) {
                  if (updated[item.envelopeId]) {
                    updated[item.envelopeId] = {
                      ...updated[item.envelopeId],
                      amountInput: formatAmountToKeypadString(item.suggestedAllocated)
                    };
                  }
                }
                return updated;
              });
              setCalibrationApplied(true);
            }}
          />
        )}
        </>
        )}
      </form>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/PredictionsSheet.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  Repeat,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getPeriodPredictions } from '../../services/period.service';
import type {
  HiddenRecurringCandidate,
  NextMonthCalibrationItem
} from '../../types/prediction.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

type PredictionTab = 'landing' | 'calibration' | 'income';

export interface PredictionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  periodId: string | null;
  isPeriodClosed?: boolean;
  onApplyCalibration?: (items: Array<{ envelopeId: string; suggestedAllocated: number }>) => Promise<void> | void;
  onMarkRecurring?: (candidate: HiddenRecurringCandidate) => Promise<void> | void;
  onCoverOverspend?: (envelopeId: string) => void;
}

export function PredictionsSheet({
  isOpen,
  onClose,
  budgetId,
  periodId,
  isPeriodClosed = false,
  onApplyCalibration,
  onMarkRecurring,
  onCoverOverspend
}: PredictionsSheetProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const [activeTab, setActiveTab] = useState<PredictionTab>('landing');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [isApplying, setIsApplying] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [markingKey, setMarkingKey] = useState<string | null>(null);
  const [markedKeys, setMarkedKeys] = useState<Record<string, boolean>>({});

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['period-predictions', budgetId, periodId],
    queryFn: () => getPeriodPredictions(budgetId!, periodId!),
    enabled: isOpen && Boolean(budgetId && periodId),
    staleTime: 60_000
  });

  const predictions = data?.predictions ?? null;

  useEffect(() => {
    if (!isOpen) {
      setAppliedSuccess(false);
      return;
    }
    if (predictions?.nextMonthCalibration) {
      const defaults: Record<string, boolean> = {};
      for (const item of predictions.nextMonthCalibration) {
        if (item.reasonCode !== 'insufficient_history' && Math.abs(item.delta) >= 5) {
          defaults[item.envelopeId] = true;
        }
      }
      setSelectedIds(defaults);
    }
  }, [isOpen, predictions?.periodId]);

  const selectedCalibrationItems = useMemo(() => {
    if (!predictions) return [];
    return predictions.nextMonthCalibration.filter((item) => selectedIds[item.envelopeId]);
  }, [predictions, selectedIds]);

  const toggleCalibrationItem = (envelopeId: string) => {
    triggerHaptic('light');
    setSelectedIds((prev) => ({ ...prev, [envelopeId]: !prev[envelopeId] }));
    setAppliedSuccess(false);
  };

  const handleApplyCalibration = async () => {
    if (!onApplyCalibration || selectedCalibrationItems.length === 0 || isApplying) return;
    setIsApplying(true);
    try {
      await onApplyCalibration(
        selectedCalibrationItems.map((item) => ({
          envelopeId: item.envelopeId,
          suggestedAllocated: item.suggestedAllocated
        }))
      );
      triggerHaptic('success');
      setAppliedSuccess(true);
    } finally {
      setIsApplying(false);
    }
  };

  const handleMarkRecurring = async (candidate: HiddenRecurringCandidate) => {
    if (!onMarkRecurring || markingKey) return;
    setMarkingKey(candidate.key);
    try {
      await onMarkRecurring(candidate);
      triggerHaptic('success');
      setMarkedKeys((prev) => ({ ...prev, [candidate.key]: true }));
    } finally {
      setMarkingKey(null);
    }
  };

  const formatReason = (item: NextMonthCalibrationItem): string => {
    if (item.reasonCode === 'seasonal_match') {
      return isEn
        ? `Seasonal match · ${item.monthsUsed} mo.`
        : `Saisonnalité · ${item.monthsUsed} mois`;
    }
    if (item.reasonCode === 'weighted_median') {
      return isEn
        ? `Weighted median · ${item.monthsUsed} mo.`
        : `Médiane pondérée · ${item.monthsUsed} mois`;
    }
    return isEn ? 'Not enough history yet' : 'Historique insuffisant';
  };

  const formatShortDate = (isoDate: string): string => {
    const parsed = new Date(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString(isEn ? 'en-US' : 'fr-FR', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC'
    });
  };

  const footer =
    activeTab === 'calibration' &&
    predictions?.hasEnoughHistory &&
    !isPeriodClosed &&
    onApplyCalibration ? (
      <div className="space-y-2">
        {appliedSuccess && (
          <p className="text-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {isEn
              ? 'Suggested ceilings applied to your envelopes.'
              : 'Plafonds suggérés appliqués à vos enveloppes.'}
          </p>
        )}
        <button
          type="button"
          disabled={selectedCalibrationItems.length === 0 || isApplying}
          onClick={handleApplyCalibration}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#1D7DFA] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-opacity disabled:opacity-50"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isApplying
            ? isEn
              ? 'Applying…'
              : 'Application…'
            : isEn
              ? `Apply to this period (${selectedCalibrationItems.length})`
              : `Appliquer à cette période (${selectedCalibrationItems.length})`}
        </button>
      </div>
    ) : undefined;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEn ? 'Predictions & Calibration' : 'Prédictions & Calibrage'}
      footer={footer}
    >
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {isEn
            ? 'Deterministic projections based on your real history'
            : 'Projections statistiques 100 % locales basées sur votre historique'}
        </p>
        {/* Sélecteur d'onglets en pilules */}
        <div
          role="tablist"
          aria-label={isEn ? 'Prediction sections' : 'Sections de prédictions'}
          className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80"
        >
          {(
            [
              {
                id: 'landing',
                label: isEn ? 'Landing' : 'Atterrissage',
                icon: TrendingUp
              },
              {
                id: 'calibration',
                label: isEn ? 'Calibrate' : 'Calibrage',
                icon: Sliders
              },
              {
                id: 'income',
                label: isEn ? 'Income' : 'Revenus',
                icon: ShieldCheck
              }
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  triggerHaptic('light');
                  setActiveTab(tab.id);
                }}
                className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {isLoading && (
          <div className="space-y-2.5 py-4" aria-busy="true">
            <div className="h-20 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            <div className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
          </div>
        )}

        {isError && (
          <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 text-center dark:border-red-900/50 dark:bg-red-950/30">
            <p className="text-xs font-semibold text-red-700 dark:text-red-300">
              {isEn
                ? 'Unable to compute predictions right now.'
                : 'Impossible de calculer les prédictions pour le moment.'}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-2 min-h-10 rounded-xl bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              {isEn ? 'Retry' : 'Réessayer'}
            </button>
          </div>
        )}

        {!isLoading && !isError && predictions && (
          <>
            {/* Bandeau Cold Start si < 2 mois complets */}
            {!predictions.hasEnoughHistory && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3.5 dark:border-violet-800/50 dark:bg-violet-950/30">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                  aria-hidden="true"
                />
                <div className="min-w-0 text-xs text-slate-700 dark:text-slate-200">
                  <p className="font-bold text-violet-800 dark:text-violet-300">
                    {isEn
                      ? `Learning your habits (${predictions.completedMonthsCount}/2 completed months)`
                      : `Apprentissage en cours (${predictions.completedMonthsCount}/2 mois complets)`}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {isEn
                      ? 'Calibration and income range unlock automatically after 2 completed periods. End-of-month landing already uses your current pace.'
                      : 'Le calibrage et la fourchette de revenus s’activent automatiquement dès 2 mois complets. L’atterrissage utilise déjà votre rythme actuel.'}
                  </p>
                </div>
              </div>
            )}

            {/* ONGLET 1 : ATTERRISSAGE FIN DE MOIS */}
            {activeTab === 'landing' && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isEn ? 'Projected end-of-month balance' : 'Reste à vivre projeté (fin de mois)'}
                    </span>
                    <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {isEn
                        ? `${predictions.landing.daysRemaining}d left`
                        : `${predictions.landing.daysRemaining} j restants`}
                    </span>
                  </div>
                  <p
                    className={`privacy-amount mt-1 text-2xl font-bold tabular-nums ${
                      predictions.landing.projectedRemainingToLive < 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {formatCurrency(predictions.landing.projectedRemainingToLive)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>
                      {isEn ? 'Current:' : 'Actuel :'}{' '}
                      <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                        {formatCurrency(predictions.landing.currentRemainingToLive)}
                      </strong>
                    </span>
                    <span>
                      {isEn ? 'Unpaid fixed:' : 'Fixes non pointés :'}{' '}
                      <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                        {formatCurrency(predictions.landing.unpaidFixedChargesRemaining)}
                      </strong>
                    </span>
                  </div>
                </div>

                {predictions.landing.envelopes.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'No variable envelopes in this period.' : 'Aucune enveloppe variable sur cette période.'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {predictions.landing.envelopes.map((env) => (
                      <div
                        key={env.envelopeId}
                        className={`rounded-2xl border p-3 ${
                          env.willOverrun
                            ? 'border-amber-200 bg-amber-50/60 dark:border-amber-800/50 dark:bg-amber-950/20'
                            : 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="text-base" aria-hidden="true">
                              {env.icon}
                            </span>
                            <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                              {env.name}
                            </span>
                          </div>
                          <span
                            className={`privacy-amount shrink-0 text-xs font-bold tabular-nums ${
                              env.willOverrun
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {env.projectedDelta >= 0 ? '+' : ''}
                            {formatCurrency(env.projectedDelta)}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span>
                            {isEn ? 'Projected:' : 'Projeté :'}{' '}
                            <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                              {formatCurrency(env.projectedSpent)}
                            </strong>{' '}
                            / <span className="privacy-amount tabular-nums">{formatCurrency(env.effectiveBudget)}</span>
                          </span>
                          {env.willOverrun && env.estimatedOverrunDate && (
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                              <CalendarClock className="h-3 w-3" aria-hidden="true" />
                              {isEn ? 'Around' : 'Vers le'} {formatShortDate(env.estimatedOverrunDate)}
                            </span>
                          )}
                        </div>
                        {env.willOverrun && !isPeriodClosed && onCoverOverspend && (
                          <div className="mt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic('light');
                                onClose();
                                onCoverOverspend(env.envelopeId);
                              }}
                              className="min-h-9 rounded-xl bg-amber-600 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-amber-700"
                            >
                              {isEn ? 'Cover overrun' : 'Combler'}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ONGLET 2 : CALIBRAGE BASE ZÉRO */}
            {activeTab === 'calibration' && (
              <div className="space-y-2.5">
                {predictions.nextMonthCalibration.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'No envelopes to calibrate.' : 'Aucune enveloppe à calibrer.'}
                  </p>
                ) : (
                  predictions.nextMonthCalibration.map((item) => {
                    const checked = Boolean(selectedIds[item.envelopeId]);
                    const canSelect = item.reasonCode !== 'insufficient_history' && !isPeriodClosed;
                    return (
                      <button
                        key={item.envelopeId}
                        type="button"
                        disabled={!canSelect}
                        onClick={() => toggleCalibrationItem(item.envelopeId)}
                        className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-colors disabled:opacity-60 ${
                          checked
                            ? 'border-violet-300 bg-violet-50/60 dark:border-violet-700 dark:bg-violet-950/30'
                            : 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-violet-600 bg-violet-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800'
                            }`}
                            aria-hidden="true"
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                              <span className="mr-1.5">{item.icon}</span>
                              {item.name}
                            </p>
                            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                              {formatReason(item)}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="privacy-amount text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                            {formatCurrency(item.suggestedAllocated)}
                          </p>
                          <p
                            className={`privacy-amount text-[11px] font-semibold tabular-nums ${
                              item.delta > 0
                                ? 'text-amber-600 dark:text-amber-400'
                                : item.delta < 0
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-400'
                            }`}
                          >
                            {item.delta > 0 ? '+' : ''}
                            {formatCurrency(item.delta)}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}

            {/* ONGLET 3 : REVENUS VARIABLES & RÉCURRENCES CACHÉES */}
            {activeTab === 'income' && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {isEn ? 'Estimated income range' : 'Fourchette de revenus estimée'}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        predictions.incomeRange.coversFixedCharges
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {predictions.incomeRange.coversFixedCharges ? (
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      )}
                      {predictions.incomeRange.coversFixedCharges
                        ? isEn
                          ? 'Fixed charges covered'
                          : 'Fixes couverts'
                        : isEn
                          ? 'Tight safety margin'
                          : 'Marge serrée'}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-white p-2.5 text-center dark:bg-slate-900/70">
                      <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {isEn ? 'Conservative' : 'Prudent'}
                      </p>
                      <p className="privacy-amount mt-0.5 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(predictions.incomeRange.conservative)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-2.5 text-center dark:border-violet-800 dark:bg-violet-950/40">
                      <p className="text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                        {isEn ? 'Median' : 'Médian'}
                      </p>
                      <p className="privacy-amount mt-0.5 text-xs font-bold tabular-nums text-violet-900 dark:text-violet-100">
                        {formatCurrency(predictions.incomeRange.median)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 text-center dark:bg-slate-900/70">
                      <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {isEn ? 'Optimistic' : 'Optimiste'}
                      </p>
                      <p className="privacy-amount mt-0.5 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(predictions.incomeRange.optimistic)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn ? 'Planned fixed charges:' : 'Charges fixes prévues :'}{' '}
                    <strong className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                      {formatCurrency(predictions.incomeRange.plannedFixedCharges)}
                    </strong>
                  </p>
                </div>

                {/* Récurrences cachées */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Repeat className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {isEn ? 'Detected recurring expenses' : 'Récurrences détectées'}
                    </h4>
                  </div>

                  {predictions.hiddenRecurring.length === 0 ? (
                    <p className="rounded-2xl border border-slate-100 bg-white p-3.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                      {isEn
                        ? 'No unmarked recurring expenses detected over recent months.'
                        : 'Aucune dépense récurrente non déclarée détectée sur les derniers mois.'}
                    </p>
                  ) : (
                    predictions.hiddenRecurring.map((candidate) => {
                      const isDone = Boolean(markedKeys[candidate.key]);
                      return (
                        <div
                          key={candidate.key}
                          className="flex items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/60"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                              {candidate.label}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                                {formatCurrency(candidate.averageAmount)}
                              </span>{' '}
                              ·{' '}
                              {isEn
                                ? `${candidate.occurrences}× · around day ${candidate.estimatedDayOfMonth}`
                                : `${candidate.occurrences}× · vers le ${candidate.estimatedDayOfMonth}`}
                            </p>
                          </div>
                          {onMarkRecurring && !isPeriodClosed && (
                            <button
                              type="button"
                              disabled={isDone || markingKey === candidate.key}
                              onClick={() => handleMarkRecurring(candidate)}
                              className={`min-h-10 shrink-0 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                                isDone
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50'
                              }`}
                            >
                              {isDone
                                ? isEn
                                  ? 'Recurring ✓'
                                  : 'Récurrent ✓'
                                : isEn
                                  ? 'Mark recurring'
                                  : 'Marquer récurrent'}
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/QuickPresetChips.tsx`

```tsx
import { triggerHaptic } from '../../utils/haptics';

export interface QuickPresetItem {
  name: string;
  icon: string;
  color: string;
  isRecurring?: boolean;
}

export interface QuickPresetChipsProps {
  ariaLabel: string;
  presets: readonly QuickPresetItem[];
  activeName: string;
  onSelect: (preset: QuickPresetItem) => void;
}

/**
 * Rangée horizontale scrollable de chips de suggestions 1-tap
 * partagée entre Revenus, Dépenses fixes et Enveloppes variables.
 */
export function QuickPresetChips({
  ariaLabel,
  presets,
  activeName,
  onSelect
}: QuickPresetChipsProps) {
  const normalizedActive = activeName.trim().toLowerCase();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
    >
      {presets.map((preset) => {
        const isSelected = normalizedActive === preset.name.toLowerCase();
        return (
          <button
            key={preset.name}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              onSelect(preset);
              triggerHaptic('light');
            }}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              isSelected
                ? 'border-violet-500 bg-violet-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">{preset.icon}</span>
            <span>{preset.name}</span>
          </button>
        );
      })}
    </div>
  );
}
```

---

## `frontend/src/features/budget/ReconcileBalanceSheet.tsx`

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Landmark,
  Plus,
  Sparkles
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import { updateEnvelope } from '../../services/envelope.service';
import { updateCheckingAccountBalance } from '../../services/netWorth.service';
import { listTransactions } from '../../services/transaction.service';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import {
  computeReconciliationGap,
  findReconciliationMatches,
  loadReconciliationState,
  roundReconcileCurrency,
  saveReconciliationState,
  type ReconcileTransactionItem,
  type ReconcileUnpaidItem
} from '../../utils/reconcileBalance';

export interface ReconcileBalanceSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId?: string;
  periodId: string;
  estimatedBalance: number;
  envelopes: EnvelopeItem[];
  isPeriodClosed?: boolean;
  onToggleEnvelopePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onQuickAddExpense?: (prefillAmount: number) => void;
  onReconciled?: (reconciledAt: string) => void;
}

function parseAmountInput(raw: string): number | null {
  const cleaned = raw.replace(/\s+/g, '').replace(',', '.').trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return null;
  return roundReconcileCurrency(num);
}

/**
 * Tiroir « Vérifier mon solde » (Rapprochement bancaire guidé — Étape 180).
 * Compare le solde réel affiché par la banque au solde estimé Eparnio,
 * détecte les pistes exactes (fixes/revenus non pointés, transactions récentes)
 * et permet de pointer en 1 tap ou de saisir une dépense oubliée pré-remplie.
 */
export function ReconcileBalanceSheet({
  isOpen,
  onClose,
  budgetId,
  periodId,
  estimatedBalance,
  envelopes,
  isPeriodClosed = false,
  onToggleEnvelopePaid,
  onQuickAddExpense,
  onReconciled
}: ReconcileBalanceSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();

  const [actualInput, setActualInput] = useState('');
  const [openingInput, setOpeningInput] = useState('');
  const [showOpeningField, setShowOpeningField] = useState(false);
  const [lastReconciledAt, setLastReconciledAt] = useState<string | null>(null);
  const [busyIds, setBusyIds] = useState<Record<string, boolean>>({});
  const [isSavingBalance, setIsSavingBalance] = useState(false);
  const [saveBalanceError, setSaveBalanceError] = useState<string | null>(null);
  const celebratedRef = useRef(false);

  // Charger l'état mémorisé de la période à l'ouverture
  useEffect(() => {
    if (!isOpen || !periodId) return;
    const saved = loadReconciliationState(periodId);
    setOpeningInput(saved.openingBalance !== 0 ? String(saved.openingBalance).replace('.', ',') : '');
    setShowOpeningField(saved.openingBalance !== 0);
    setLastReconciledAt(saved.lastReconciledAt);
    celebratedRef.current = false;
  }, [isOpen, periodId]);

  const { data: periodTransactionsResponse } = useQuery({
    queryKey: ['transactions', 'reconcile', periodId],
    queryFn: () => listTransactions(periodId),
    enabled: isOpen && Boolean(periodId),
    staleTime: 30_000
  });
  const periodTransactions = periodTransactionsResponse?.transactions ?? [];

  const envelopeById = useMemo(() => {
    const map = new Map<string, EnvelopeItem>();
    for (const env of envelopes) {
      map.set(env.id, env);
    }
    return map;
  }, [envelopes]);

  const unpaidEnvelopes = useMemo(
    () =>
      envelopes.filter(
        (env) =>
          (env.pillar === 'income' || env.pillar === 'fixed_charge') &&
          !env.isPaid &&
          env.allocatedAmount > 0
      ),
    [envelopes]
  );

  const unpaidItems: ReconcileUnpaidItem[] = useMemo(
    () =>
      unpaidEnvelopes.map((env) => ({
        id: env.id,
        name: env.name,
        icon: env.icon,
        pillar: env.pillar as 'income' | 'fixed_charge',
        amount: env.allocatedAmount,
        date: env.date
      })),
    [unpaidEnvelopes]
  );

  const recentTransactions: ReconcileTransactionItem[] = useMemo(
    () =>
      periodTransactions.slice(0, 40).map((tx) => {
        const env = envelopeById.get(tx.envelopeId);
        return {
          id: tx.id,
          label: tx.label,
          amount: tx.amount,
          date: tx.date,
          envelopeName: env?.name,
          envelopeIcon: env?.icon,
          type: tx.type
        };
      }),
    [periodTransactions, envelopeById]
  );

  const actualBalance = parseAmountInput(actualInput);
  const openingBalance = parseAmountInput(openingInput) ?? 0;
  const expectedTotal = roundReconcileCurrency(openingBalance + estimatedBalance);
  const gap =
    actualBalance !== null
      ? computeReconciliationGap(actualBalance, estimatedBalance, openingBalance)
      : null;

  const matches = useMemo(
    () => (gap !== null ? findReconciliationMatches(gap, unpaidItems, recentTransactions) : []),
    [gap, unpaidItems, recentTransactions]
  );

  // Célébration douce + mémorisation quand l'écart atteint exactement 0,00 €
  useEffect(() => {
    if (!isOpen || gap !== 0 || actualBalance === null) {
      if (gap !== 0) celebratedRef.current = false;
      return;
    }
    if (celebratedRef.current) return;
    celebratedRef.current = true;
    triggerHaptic('success');
    const nowIso = new Date().toISOString();
    saveReconciliationState(periodId, { openingBalance, lastReconciledAt: nowIso });
    setLastReconciledAt(nowIso);
    onReconciled?.(nowIso);
  }, [isOpen, gap, actualBalance, periodId, openingBalance, onReconciled]);

  const handleOpeningChange = (nextRaw: string) => {
    setOpeningInput(nextRaw);
    const parsed = parseAmountInput(nextRaw) ?? 0;
    saveReconciliationState(periodId, { openingBalance: parsed });
  };

  const handleCheckOff = async (envelopeIds: string[]) => {
    if (isPeriodClosed) return;
    const targets = envelopeIds
      .map((id) => envelopeById.get(id))
      .filter((env): env is EnvelopeItem => Boolean(env && !env.isPaid));
    if (targets.length === 0) return;

    triggerHaptic('light');
    setBusyIds((prev) => {
      const next = { ...prev };
      for (const env of targets) next[env.id] = true;
      return next;
    });

    try {
      for (const env of targets) {
        if (onToggleEnvelopePaid) {
          await onToggleEnvelopePaid(env);
        } else {
          await updateEnvelope(periodId, env.id, { isPaid: true });
        }
      }
      if (!onToggleEnvelopePaid) {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ['period'] }),
          queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
          queryClient.invalidateQueries({ queryKey: ['analytics'] })
        ]);
      }
    } finally {
      setBusyIds((prev) => {
        const next = { ...prev };
        for (const env of targets) delete next[env.id];
        return next;
      });
    }
  };

  const handleSaveBankBalance = async () => {
    if (!budgetId || actualBalance === null || isSavingBalance || isPeriodClosed) return;
    setIsSavingBalance(true);
    setSaveBalanceError(null);
    try {
      await updateCheckingAccountBalance(budgetId, {
        balance: actualBalance,
        ...(periodId ? { periodId } : {})
      });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['net-worth'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
        queryClient.invalidateQueries({ queryKey: ['cashflow-forecast'] })
      ]);
      const nowIso = new Date().toISOString();
      saveReconciliationState(periodId, { openingBalance, lastReconciledAt: nowIso });
      setLastReconciledAt(nowIso);
      triggerHaptic('success');
      onReconciled?.(nowIso);
      onClose();
    } catch (err) {
      setSaveBalanceError(getApiErrorMessage(err, t('reconcileSaveBalanceError')));
    } finally {
      setIsSavingBalance(false);
    }
  };

  const formattedLastReconciled = lastReconciledAt
    ? new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'fr-FR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(lastReconciledAt))
    : null;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('reconcileGuidedTitle')}>
      <div className="space-y-4 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('reconcileSubtitle')}</p>

        {/* Rappel du solde estimé Eparnio */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-700/80 dark:bg-slate-800/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Landmark className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>{t('reconcileEstimatedLabel')}</span>
            </div>
            <span className="text-base font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(expectedTotal)}
            </span>
          </div>

          {formattedLastReconciled && (
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
              {t('reconcileLastVerified', { date: formattedLastReconciled })}
            </p>
          )}

          {/* Option repliable : Solde de départ du mois */}
          <button
            type="button"
            onClick={() => setShowOpeningField((v) => !v)}
            className="mt-2 inline-flex min-h-8 items-center gap-1 text-[11px] font-semibold text-violet-600 hover:underline dark:text-violet-400"
          >
            {showOpeningField ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{t('reconcileOpeningBalanceToggle')}</span>
          </button>

          {showOpeningField && (
            <div className="mt-2">
              <label
                htmlFor="reconcile-opening-balance"
                className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                {t('reconcileOpeningBalanceLabel')}
              </label>
              <input
                id="reconcile-opening-balance"
                type="text"
                inputMode="decimal"
                value={openingInput}
                onChange={(e) => handleOpeningChange(e.target.value)}
                placeholder="0,00"
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}
        </div>

        {/* Saisie du solde réel affiché par la banque */}
        <div>
          <label
            htmlFor="reconcile-actual-balance"
            className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            {t('reconcileActualBalanceLabel')}
          </label>
          <div className="relative">
            <input
              id="reconcile-actual-balance"
              type="text"
              inputMode="decimal"
              value={actualInput}
              onChange={(e) => setActualInput(e.target.value)}
              placeholder={t('reconcileActualBalancePlaceholder')}
              className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-10 text-lg font-extrabold tabular-nums text-slate-900 shadow-sm focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base font-bold text-slate-400"
            >
              €
            </span>
          </div>
        </div>

        {/* Diagnostic en temps réel */}
        {gap !== null && (
          <div
            role="status"
            aria-live="polite"
            data-testid="reconcile-gap-banner"
            className={`rounded-2xl border p-3.5 ${
              gap === 0
                ? 'border-emerald-200 bg-emerald-50/90 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                : gap < 0
                  ? 'border-red-200 bg-red-50/90 text-red-900 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-100'
                  : 'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {gap === 0 ? (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    gap < 0
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold">
                    {gap === 0
                      ? t('reconcileAlignedTitle')
                      : gap < 0
                        ? t('reconcileGapNegativeTitle')
                        : t('reconcileGapPositiveTitle')}
                  </p>
                  <span className="shrink-0 text-sm font-extrabold tabular-nums">
                    {gap > 0 ? `+${formatCurrency(gap)}` : formatCurrency(gap)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] opacity-90">
                  {gap === 0
                    ? t('reconcileAlignedDesc')
                    : gap < 0
                      ? t('reconcileGapNegativeDesc', { amount: formatCurrency(Math.abs(gap)) })
                      : t('reconcileGapPositiveDesc', { amount: formatCurrency(Math.abs(gap)) })}
                </p>
              </div>
            </div>

            {/* Raccourci : saisir la dépense oubliée pré-remplie */}
            {gap < 0 && !isPeriodClosed && onQuickAddExpense && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onClose();
                  onQuickAddExpense(Math.abs(gap));
                }}
                className="mt-3 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-700 active:scale-[0.99]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t('reconcileAddMissingExpenseCta', { amount: formatCurrency(Math.abs(gap)) })}
                </span>
              </button>
            )}

            {/* Mise à jour directe du solde du compte courant */}
            {budgetId && !isPeriodClosed && actualBalance !== null && (
              <div className="mt-2.5 space-y-1.5">
                <button
                  type="button"
                  disabled={isSavingBalance}
                  onClick={() => void handleSaveBankBalance()}
                  className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-violet-600 dark:hover:text-violet-300"
                >
                  <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isSavingBalance
                      ? t('reconcileSavingBalance')
                      : t('reconcileSaveBalanceCta', { amount: formatCurrency(actualBalance) })}
                  </span>
                </button>
                {saveBalanceError && (
                  <p className="text-[11px] font-medium text-red-600 dark:text-red-400">
                    {saveBalanceError}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Pistes probables (correspondances exactes) */}
        {matches.length > 0 && (
          <section aria-label={t('reconcileMatchesTitle')} className="space-y-2">
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('reconcileMatchesTitle')}</span>
            </div>
            <div className="space-y-2">
              {matches.map((match, idx) => {
                const isCheckable =
                  match.kind === 'unpaid_fixed_charge' ||
                  match.kind === 'unpaid_income' ||
                  match.kind === 'unpaid_pair';
                const ids = match.items.map((item) => item.id);
                const isBusy = ids.some((id) => busyIds[id]);
                const title = match.items.map((item) => item.label).join(' + ');

                return (
                  <div
                    key={`${match.kind}-${ids.join('-')}-${idx}`}
                    data-testid="reconcile-match-card"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3 dark:border-violet-800/70 dark:bg-violet-950/30"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                        {match.items[0]?.icon ? `${match.items[0].icon} ` : ''}
                        {title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {match.kind === 'recent_transaction'
                          ? t('reconcileMatchRecentTxHint')
                          : t('reconcileMatchUnpaidHint')}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-xs font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(match.totalAmount)}
                      </span>
                      {isCheckable && !isPeriodClosed && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleCheckOff(ids)}
                          className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t('reconcileCheckOffCta')}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Liste des revenus et charges fixes non pointés */}
        <section aria-label={t('reconcileUnpaidTitle')} className="space-y-2">
          <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('reconcileUnpaidTitle')} ({unpaidEnvelopes.length})
          </h3>

          {unpaidEnvelopes.length === 0 ? (
            <p className="rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
              {t('reconcileNoUnpaidItems')}
            </p>
          ) : (
            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-0.5">
              {unpaidEnvelopes.map((env) => {
                const isBusy = Boolean(busyIds[env.id]);
                const isIncome = env.pillar === 'income';
                return (
                  <div
                    key={env.id}
                    className="flex items-center justify-between gap-2.5 rounded-2xl border border-slate-100 bg-white px-3 py-2 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm dark:bg-slate-800"
                        aria-hidden="true"
                      >
                        {env.icon || (isIncome ? '💵' : '📄')}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                          {env.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isIncome ? t('reconcilePillarIncome') : t('reconcilePillarFixed')}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`text-xs font-extrabold tabular-nums ${
                          isIncome
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {isIncome ? '+' : '-'}
                        {formatCurrency(env.allocatedAmount)}
                      </span>
                      {!isPeriodClosed && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleCheckOff([env.id])}
                          aria-label={t('reconcileCheckOffAria', { name: env.name })}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-400"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/RecurrenceAdvancedFields.tsx`

```tsx
import { Tv } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from '../../i18n';
import type { RecurrenceFrequency } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { computeAnnualizedCost } from '../../utils/subscriptionUtils';
import { RECURRENCE_FREQUENCY_OPTIONS } from './recurrence';

export type RecurrenceLimitMode = 'none' | 'count' | 'end_date';

export interface RecurrenceAdvancedFieldsProps {
  isRecurring: boolean;
  recurrenceFrequency: RecurrenceFrequency;
  onChangeFrequency: (value: RecurrenceFrequency) => void;
  recurrenceLimitMode: RecurrenceLimitMode;
  onChangeLimitMode: (value: RecurrenceLimitMode) => void;
  remainingCountInput: string;
  onChangeRemainingCount: (value: string) => void;
  endDateValue: string;
  minEndDate: string;
  onChangeEndDate: (value: string) => void;
  showSubscriptionToggle?: boolean;
  isSubscription?: boolean;
  onToggleSubscription?: (value: boolean) => void;
  numericAmount?: number;
}

/**
 * Champs avancés de récurrence (fréquence, limite d'occurrences / date de fin, abonnement)
 * partagés entre Dépenses fixes et Revenus dans `CreationFormModal`.
 */
export function RecurrenceAdvancedFields({
  isRecurring,
  recurrenceFrequency,
  onChangeFrequency,
  recurrenceLimitMode,
  onChangeLimitMode,
  remainingCountInput,
  onChangeRemainingCount,
  endDateValue,
  minEndDate,
  onChangeEndDate,
  showSubscriptionToggle = false,
  isSubscription = false,
  onToggleSubscription,
  numericAmount = 0
}: RecurrenceAdvancedFieldsProps) {
  const { t } = useTranslation('transactionsDomain');
  const remainingCountInputId = useId();
  const remainingCountHintId = useId();
  const endDateInputId = useId();
  const endDateHintId = useId();

  const annualizedCost =
    showSubscriptionToggle && isSubscription && numericAmount > 0
      ? computeAnnualizedCost(numericAmount, recurrenceFrequency)
      : 0;

  return (
    <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
      {showSubscriptionToggle && onToggleSubscription && (
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
              <Tv className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-xs font-semibold text-slate-900 dark:text-slate-50">
                Abonnement récurrent
              </span>
              {annualizedCost > 0 && (
                <span
                  data-testid="subscription-annual-badge"
                  className="block text-[11px] font-medium tabular-nums text-violet-600 dark:text-violet-300"
                >
                  ≈ {formatCurrency(annualizedCost)}/an
                </span>
              )}
            </div>
          </div>
          <input
            type="checkbox"
            checked={isSubscription}
            onChange={(e) => onToggleSubscription(e.target.checked)}
            className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
          />
        </label>
      )}

      {isRecurring && (
        <>
          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('frequencyLegend')}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {RECURRENCE_FREQUENCY_OPTIONS.map((option) => {
                const isSelected = recurrenceFrequency === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                      isSelected
                        ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="recurrenceFrequency"
                      value={option.value}
                      checked={isSelected}
                      onChange={() => onChangeFrequency(option.value)}
                      className="sr-only"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('optionalLimitLegend')}
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { value: 'none', label: t('limitNone') },
                  { value: 'count', label: t('limitCount') },
                  { value: 'end_date', label: t('limitEndDate') }
                ] as const
              ).map((modeOption) => {
                const isSelected = recurrenceLimitMode === modeOption.value;
                return (
                  <label
                    key={modeOption.value}
                    className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                      isSelected
                        ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="recurrenceLimitMode"
                      value={modeOption.value}
                      checked={isSelected}
                      onChange={() => onChangeLimitMode(modeOption.value)}
                      className="sr-only"
                    />
                    <span>{modeOption.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {recurrenceLimitMode === 'count' && (
            <div className="space-y-1">
              <label
                htmlFor={remainingCountInputId}
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('remainingInstallmentsLabel')}
              </label>
              <input
                id={remainingCountInputId}
                name="recurrenceRemainingCount"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={3}
                value={remainingCountInput}
                onChange={(event) =>
                  onChangeRemainingCount(event.target.value.replace(/\D+/g, ''))
                }
                aria-describedby={remainingCountHintId}
                placeholder={t('remainingInstallmentsPlaceholder')}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
              />
              <p id={remainingCountHintId} className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('remainingInstallmentsHint')}
              </p>
            </div>
          )}

          {recurrenceLimitMode === 'end_date' && (
            <div className="space-y-1">
              <label
                htmlFor={endDateInputId}
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('recurrenceEndDateLabel')}
              </label>
              <input
                id={endDateInputId}
                name="recurrenceEndDate"
                type="date"
                min={minEndDate}
                value={endDateValue}
                onChange={(event) => onChangeEndDate(event.target.value)}
                aria-describedby={endDateHintId}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
              />
              <p id={endDateHintId} className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('recurrenceEndDateHint')}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/SectionManageHeader.tsx`

```tsx
import { Settings } from 'lucide-react';
import type { EnvelopeItem } from '../../types/budget.types';

/**
 * Trie les postes budgétaires selon leur champ `order` croissant.
 */
export function sortEnvelopesByOrder(items: EnvelopeItem[]): EnvelopeItem[] {
  return [...items].sort((left, right) => left.order - right.order);
}

/**
 * Calcule la nouvelle séquence d'identifiants après déplacement d'un poste vers le haut (-1) ou le bas (+1).
 */
export function buildReorderedIds(
  sortedItems: EnvelopeItem[],
  index: number,
  direction: -1 | 1
): string[] | null {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= sortedItems.length) {
    return null;
  }

  const next = [...sortedItems];
  const [moved] = next.splice(index, 1);
  if (!moved) return null;
  next.splice(targetIndex, 0, moved);
  return next.map((item) => item.id);
}

export interface SectionManageHeaderProps {
  title: string;
  count: number;
  isManageMode: boolean;
  manageButtonLabel: string;
  onToggleManageMode: () => void;
}

/**
 * En-tête de section d'historique avec compteur discret et bouton engrenage ⚙️.
 */
export function SectionManageHeader({
  title,
  count,
  isManageMode,
  manageButtonLabel,
  onToggleManageMode
}: SectionManageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-2 px-1">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">{title}</h2>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600">
          {count}
        </span>
      </div>

      {count > 0 && (
        <button
          type="button"
          onClick={onToggleManageMode}
          aria-label={manageButtonLabel}
          aria-pressed={isManageMode}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
            isManageMode
              ? 'bg-violet-600 text-white shadow-sm'
              : 'bg-white text-slate-600 shadow-card hover:bg-slate-50'
          }`}
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
          {isManageMode ? <span>Terminer</span> : null}
        </button>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/SharedFormFields.tsx`

```tsx
import { Calendar, Check } from 'lucide-react';
import { useId, useState } from 'react';
import { sanitizeTypedAmount } from '../../components/ui/NumericKeypad';
import type { BudgetMember } from '../../types/budget.types';
import { translate } from '../../i18n';
import { formatFullDate } from '../../utils/format';

export const CREATION_COLOR_SWATCHES = [
  '#FCE96A',
  '#075985',
  '#16A34A',
  '#6EE7B7',
  '#38BDF8',
  '#4F46E5',
  '#F472B6',
  '#34D399',
  '#FB923C',
  '#F87171',
  '#E879F9',
  '#FBBF24',
  '#14B8A6',
  '#8B5CF6',
  '#EC4899',
  '#64748B',
  '#EF4444',
  '#F97316',
  '#84CC16',
  '#06B6D4',
  '#3B82F6',
  '#A855F7',
  '#F43F5E',
  '#78716C'
] as const;

export interface AmountHeroFieldProps {
  value: string;
  onChange: (nextValue: string) => void;
  subtitle: string;
  subtitleTone?: 'neutral' | 'emerald' | 'red';
  subtitleTestId?: string;
  useCustomKeypad?: boolean;
}

const SUBTITLE_TONES: Record<NonNullable<AmountHeroFieldProps['subtitleTone']>, string> = {
  neutral: 'text-slate-500',
  emerald: 'text-emerald-600',
  red: 'text-red-600'
};

/**
 * Zone montant Hero centrée au format Finzee avec sous-titre dynamique en direct.
 */
export function AmountHeroField({
  value,
  onChange,
  subtitle,
  subtitleTone = 'neutral',
  subtitleTestId,
  useCustomKeypad = false
}: AmountHeroFieldProps) {
  const inputId = useId();

  return (
    <div className="text-center">
      <label htmlFor={inputId} className="sr-only">
        Montant en euros
      </label>
      <div className="flex items-baseline justify-center gap-1.5">
        <input
          id={inputId}
          type="text"
          inputMode={useCustomKeypad ? 'none' : 'decimal'}
          value={value}
          placeholder="0,00"
          onChange={(event) => onChange(sanitizeTypedAmount(event.target.value))}
          className="w-44 bg-transparent text-center text-4xl font-bold tabular-nums tracking-tight text-slate-900 placeholder:text-slate-300 focus:outline-none sm:text-5xl dark:text-slate-50"
        />
        <span className="text-3xl font-bold text-slate-700" aria-hidden="true">
          €
        </span>
      </div>
      <p
        data-testid={subtitleTestId}
        className={`mt-1 text-xs font-semibold tabular-nums ${SUBTITLE_TONES[subtitleTone]}`}
      >
        {subtitle}
      </p>
    </div>
  );
}

export interface DateCardFieldProps {
  value: string;
  onChange: (nextDate: string) => void;
}

/**
 * Carte blanche sélecteur de date native avec affichage littéral français.
 */
export function DateCardField({ value, onChange }: DateCardFieldProps) {
  const dateInputId = useId();

  return (
    <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Calendar className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <label htmlFor={dateInputId} className="block text-xs font-semibold text-slate-500">
              Date
            </label>
            <p className="text-sm font-semibold text-slate-900">
              {formatFullDate(`${value}T12:00:00.000Z`)}
            </p>
          </div>
        </div>
        <input
          id={dateInputId}
          type="date"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-base font-medium text-slate-700 focus:border-violet-500 focus:outline-none"
        />
      </div>
    </div>
  );
}

export interface MemberPayerSelectorProps {
  label: string;
  members: BudgetMember[];
  selectedMemberId?: string;
  currentUserId?: string;
  onSelect: (userId: string) => void;
}

/**
 * Pastilles de sélection du membre payeur ou contributeur pour les budgets partagés.
 */
export function MemberPayerSelector({
  label,
  members,
  selectedMemberId,
  currentUserId,
  onSelect
}: MemberPayerSelectorProps) {
  if (members.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <p className="mb-2 text-xs font-semibold text-slate-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {members.map((member, index) => {
          const selected = member.userId === selectedMemberId;
          const displayLabel =
            member.userId === currentUserId
              ? 'Moi'
              : member.displayName?.trim() || `Membre ${index + 1}`;
          return (
            <button
              key={member.userId}
              type="button"
              onClick={() => onSelect(member.userId)}
              aria-pressed={selected}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selected
                  ? 'border-violet-600 bg-violet-50 text-violet-700'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: member.color }}
                aria-hidden="true"
              />
              <span>{displayLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface IconAppearanceCardProps {
  icon: string;
  color: string;
  emojis: readonly string[];
  onSelectIcon: (emoji: string) => void;
}

const EXTRA_EMOJIS = [
  '🏠', '🚗', '🛒', '🍽️', '☕', '🎬', '🎮', '✈️', '🏖️', '🎁',
  '💊', '🐾', '📱', '⚡', '💧', '🛡️', '🎓', '💼', '💰', '🐷',
  '👶', '🏋️', '🎵', '📚', '🛠️', '🌿', '💍', '🚕', '🚆', '🏦',
  '🍕', '🍔', '🍷', '🥐', '🚲', '⛽', '🏨', '🎟️', '🎨', '🛋️',
  '🧹', '👕', '👟', '💇', '🦷', '🩺', '📦', '🧾', '💻', '📺',
  '🎧', '🪴', '💐', '🥂'
] as const;

/**
 * Carte blanche de prévisualisation de l'icône cerclée et sélecteur d'emoji dépliable.
 */
export function IconAppearanceCard({
  icon,
  color,
  emojis,
  onSelectIcon
}: IconAppearanceCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const allEmojis = Array.from(new Set([...emojis, ...EXTRA_EMOJIS]));

  return (
    <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] bg-white text-xl shadow-sm dark:bg-slate-800"
            style={{ borderColor: color }}
            aria-hidden="true"
          >
            {icon}
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">Apparence Icône</p>
            <button
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              className="min-h-11 text-left text-xs font-semibold text-violet-600 hover:text-violet-700"
            >
              {isOpen ? 'Fermer la palette d’emojis' : 'Cliquez pour ajouter un emoji'}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="mt-3 grid grid-cols-6 gap-2 border-t border-slate-100 pt-3">
          {allEmojis.map((choice) => {
            const isSelected = icon === choice;
            return (
              <button
                key={choice}
                type="button"
                onClick={() => {
                  onSelectIcon(choice);
                  setIsOpen(false);
                }}
                aria-label={`Choisir l’emoji ${choice}`}
                aria-pressed={isSelected}
                className={`flex min-h-11 items-center justify-center rounded-xl border text-xl transition-transform active:scale-95 ${
                  isSelected
                    ? 'border-slate-900 bg-violet-50'
                    : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export interface ColorSwatchPickerProps {
  selectedColor: string;
  swatches?: readonly string[];
  onSelectColor: (color: string) => void;
}

/**
 * Rangée des 11 pastilles de couleur Finzee pour les enveloppes, revenus, charges et objectifs.
 */
export function ColorSwatchPicker({
  selectedColor,
  swatches = CREATION_COLOR_SWATCHES,
  onSelectColor
}: ColorSwatchPickerProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <p className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-slate-50">
        {translate('common.a11y.iconColorHeading')}
      </p>
      <div className="grid grid-cols-6 gap-1 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
        {swatches.map((swatch) => {
          const isSelected = selectedColor.toLowerCase() === swatch.toLowerCase();
          return (
            <button
              key={swatch}
              type="button"
              onClick={() => onSelectColor(swatch)}
              aria-label={`Choisir la couleur ${swatch}`}
              aria-pressed={isSelected}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform active:scale-95 ${
                  isSelected ? 'ring-2 ring-slate-900 ring-offset-2' : 'ring-1 ring-slate-200'
                }`}
                style={{ backgroundColor: swatch }}
              >
                {isSelected && <Check className="h-4 w-4 text-slate-900" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/SubscriptionsSummaryCard.tsx`

```tsx
import { Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { getLanguage } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { summarizeSubscriptions } from '../../utils/subscriptionUtils';

export interface SubscriptionsSummaryCardProps {
  fixedCharges: EnvelopeItem[];
  plannedIncome?: number;
  isPrivacyMode?: boolean;
}

/**
 * Carte dédiée « Mes Abonnements » : coût mensuel cumulé, coût annuel projeté,
 * part des revenus et simulateur de résiliation sans suppression.
 */
export function SubscriptionsSummaryCard({
  fixedCharges,
  plannedIncome = 0,
  isPrivacyMode = false
}: SubscriptionsSummaryCardProps) {
  const isEn = getLanguage() === 'en';
  const summary = useMemo(
    () => summarizeSubscriptions(fixedCharges, plannedIncome),
    [fixedCharges, plannedIncome]
  );
  const [simulatedCancelIds, setSimulatedCancelIds] = useState<string[]>([]);

  if (summary.count === 0) {
    return (
      <Card className="border-dashed border-slate-200 bg-slate-50/70 text-center dark:border-slate-700 dark:bg-slate-900/60">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {isEn ? 'No subscriptions tagged yet' : 'Aucun abonnement identifié pour le moment'}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {isEn
            ? 'Edit a recurring fixed expense (Netflix, Spotify, gym, telecom…) and toggle "Subscription" to track its annual cost.'
            : 'Modifiez une dépense fixe récurrente (Netflix, Spotify, salle de sport, télécom…) et cochez « Abonnement » pour suivre son coût annuel.'}
        </p>
      </Card>
    );
  }

  const toggleSimulate = (id: string) => {
    setSimulatedCancelIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const simulatedMonthlySavings = summary.items
    .filter((item) => simulatedCancelIds.includes(item.envelope.id))
    .reduce((sum, item) => sum + item.monthlyCost, 0);
  const simulatedAnnualSavings = summary.items
    .filter((item) => simulatedCancelIds.includes(item.envelope.id))
    .reduce((sum, item) => sum + item.annualCost, 0);

  const mask = (value: string) => (isPrivacyMode ? '•••• €' : value);

  return (
    <Card className="space-y-4 border border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/50 dark:border-violet-900/50 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
            {isEn ? 'Subscriptions overview' : 'Vue Abonnements'}
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {mask(formatCurrency(summary.totalAnnual))}
            <span className="ml-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isEn ? '/ year' : '/ an'}
            </span>
          </p>
        </div>
        <div className="rounded-xl bg-white/90 px-3 py-1.5 text-right shadow-sm dark:bg-slate-800/90">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? 'Monthly eq.' : 'Éq. mensuel'}
          </p>
          <p className="text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
            {mask(formatCurrency(summary.totalMonthly))}
          </p>
          {plannedIncome > 0 && (
            <p className="text-[10px] font-medium text-violet-600 dark:text-violet-400">
              {summary.incomeSharePercentage} % {isEn ? 'of income' : 'des revenus'}
            </p>
          )}
        </div>
      </div>

      {/* Simulateur de résiliation rapide */}
      <div className="space-y-2 border-t border-violet-100/80 pt-3 dark:border-violet-900/40">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Sparkles className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
            {isEn ? 'Cancellation savings simulator' : 'Simulateur de résiliation'}
          </p>
          {simulatedCancelIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSimulatedCancelIds([])}
              className="text-[11px] font-semibold text-violet-600 hover:underline dark:text-violet-400"
            >
              {isEn ? 'Reset' : 'Réinitialiser'}
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {summary.items.map(({ envelope, annualCost }) => {
            const isSelected = simulatedCancelIds.includes(envelope.id);
            return (
              <button
                key={envelope.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleSimulate(envelope.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 line-through dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span aria-hidden="true">{envelope.icon}</span>
                <span>{envelope.name}</span>
                <span className="tabular-nums opacity-75">
                  ({mask(formatCurrency(annualCost))}/{isEn ? 'yr' : 'an'})
                </span>
              </button>
            );
          })}
        </div>

        {simulatedAnnualSavings > 0 && (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
          >
            {isEn
              ? `Potential savings: +${mask(formatCurrency(simulatedMonthlySavings))} / mo · +${mask(formatCurrency(simulatedAnnualSavings))} / year`
              : `Économie potentielle : +${mask(formatCurrency(simulatedMonthlySavings))} / mois · +${mask(formatCurrency(simulatedAnnualSavings))} / an`}
          </div>
        )}
      </div>
    </Card>
  );
}
```

---

## `frontend/src/features/budget/WhatIfSimulatorSheet.tsx`

```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { NumericKeypad } from '../../components/ui/NumericKeypad';
import { PillSelect } from '../../components/ui/PillSelect';
import { useTranslation } from '../../i18n';
import type { CashFlowPoint } from '../../services/calendar.service';
import { createEnvelope } from '../../services/envelope.service';
import { createTransaction } from '../../services/transaction.service';
import type { EnvelopeItem } from '../../types/budget.types';
import { simulateWhatIf, type SimulationType } from './whatIfSimulator';

interface WhatIfSimulatorSheetProps {
  isOpen: boolean;
  onClose: () => void;
  periodId: string;
  remainingToLive: number;
  remainingToAllocate: number;
  daysRemaining: number;
  totalIncome: number;
  variableEnvelopes: EnvelopeItem[];
  cashFlowCurve?: CashFlowPoint[];
}

export function WhatIfSimulatorSheet({
  isOpen,
  onClose,
  periodId,
  remainingToLive,
  remainingToAllocate,
  daysRemaining,
  totalIncome,
  variableEnvelopes,
  cashFlowCurve,
}: WhatIfSimulatorSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [amountInput, setAmountInput] = useState('0');
  const [simType, setSimType] = useState<SimulationType>('one_time');
  const [installmentsCount, setInstallmentsCount] = useState(3);
  const [label, setLabel] = useState('');
  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState(
    variableEnvelopes[0]?.id ?? ''
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const numericAmount = useMemo(() => {
    const parsed = Number.parseFloat(amountInput.replace(',', '.'));
    return Number.isFinite(parsed) ? parsed : 0;
  }, [amountInput]);

  const result = useMemo(
    () =>
      simulateWhatIf({
        type: simType,
        amount: numericAmount,
        installmentsCount,
        remainingToLive,
        remainingToAllocate,
        daysRemaining,
        totalIncome,
        cashFlowCurve,
      }),
    [
      simType,
      numericAmount,
      installmentsCount,
      remainingToLive,
      remainingToAllocate,
      daysRemaining,
      totalIncome,
      cashFlowCurve,
    ]
  );

  const saveMutation = useMutation({
    mutationFn: async () => {
      const cleanLabel = label.trim() || t('whatIfDefaultLabel');
      if (simType === 'one_time') {
        const targetEnvId = selectedEnvelopeId || variableEnvelopes[0]?.id;
        if (!targetEnvId) {
          throw new Error(t('whatIfNoEnvelopeError'));
        }
        await createTransaction(periodId, {
          envelopeId: targetEnvId,
          amount: numericAmount,
          label: cleanLabel,
          date: new Date().toISOString(),
        });
      } else {
        await createEnvelope(periodId, {
          pillar: 'fixed_charge',
          name: cleanLabel,
          icon: '📌',
          color: '#8B5CF6',
          allocatedAmount: result.monthlyImpact,
          isRecurring: true,
          recurrenceFrequency: 'monthly',
          recurrenceRemainingCount:
            simType === 'installments' ? installmentsCount : undefined,
          date: new Date().toISOString(),
        });
      }
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['transactions'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
      ]);
      onClose();
    },
    onError: (err: unknown) => {
      setErrorMsg(err instanceof Error ? err.message : t('whatIfSaveError'));
    },
  });

  const feasibilityBadge =
    result.feasibility === 'compatible'
      ? {
          text: t('whatIfFeasibleCompatible'),
          Icon: CheckCircle2,
          classes:
            'border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300',
        }
      : result.feasibility === 'tight'
        ? {
            text: t('whatIfFeasibleTight'),
            Icon: AlertTriangle,
            classes:
              'border-amber-200/70 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300',
          }
        : {
            text: t('whatIfFeasibleRisk'),
            Icon: ShieldAlert,
            classes:
              'border-red-200/70 bg-red-50 text-red-700 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300',
          };
  const FeasibilityIcon = feasibilityBadge.Icon;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('whatIfTitle')}
      errorMessage={errorMsg}
      footer={
        <button
          type="button"
          disabled={numericAmount <= 0 || saveMutation.isPending}
          onClick={() => {
            if (!label.trim()) {
              setErrorMsg('Veuillez saisir un libellé avant d’enregistrer.');
              return;
            }
            setErrorMsg(null);
            saveMutation.mutate();
          }}
          className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-[#1D7DFA] to-[#7C3AED] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-45"
        >
          {saveMutation.isPending ? t('whatIfSaving') : t('whatIfSaveRealButton')}
        </button>
      }
    >
      <div className="space-y-3.5">
        <p className="px-1 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Testez l’impact d’un achat ou d’un abonnement sur votre reste à vivre.{' '}
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Rien n’est enregistré tant que vous ne validez pas.
          </span>
        </p>

        {/* Montant Hero */}
        <div className="rounded-2xl border border-violet-100/80 bg-gradient-to-br from-violet-50/90 to-blue-50/70 px-4 py-3.5 text-center dark:border-slate-700/80 dark:from-slate-800/90 dark:to-slate-900/90">
          <p className="privacy-amount font-display text-4xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
            {numericAmount.toLocaleString('fr-FR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            €
          </p>
          {simType === 'installments' && (
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
              {t('whatIfInstallmentsSummary', {
                monthly: result.monthlyImpact.toFixed(2),
                count: installmentsCount,
              })}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            {[50, 100, 300].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => setAmountInput(String(Math.round((numericAmount + quick) * 100) / 100))}
                className="min-h-8 rounded-full border border-white/80 bg-white/80 px-3 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500"
              >
                +{quick} €
              </button>
            ))}
            {numericAmount > 0 && (
              <button
                type="button"
                onClick={() => setAmountInput('0')}
                className="min-h-8 rounded-full px-2.5 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              >
                Effacer
              </button>
            )}
          </div>
        </div>

        {/* Sélecteur de type */}
        <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800">
          {(
            [
              { key: 'one_time', label: t('whatIfTypeOneTime') },
              { key: 'recurring_fixed', label: t('whatIfTypeRecurring') },
              { key: 'installments', label: t('whatIfTypeInstallments') },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSimType(opt.key)}
              className={`min-h-10 rounded-xl px-2 py-1.5 text-xs font-semibold transition-all ${
                simType === opt.key
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {simType === 'installments' && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[3, 4, 12].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setInstallmentsCount(n)}
                className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  installmentsCount === n
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {n}x
              </button>
            ))}
            <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-1 py-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                aria-label="Diminuer le nombre de mensualités"
                onClick={() => setInstallmentsCount((prev) => Math.max(2, prev - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                −
              </button>
              <span className="min-w-[2.5rem] text-center text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {installmentsCount}x
              </span>
              <button
                type="button"
                aria-label="Augmenter le nombre de mensualités"
                onClick={() => setInstallmentsCount((prev) => Math.min(60, prev + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Badge faisabilité + Avant / Après */}
        <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
          <div
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold ${feasibilityBadge.classes}`}
          >
            <FeasibilityIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feasibilityBadge.text}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('whatIfRemainingToLive')}
              </p>
              <p className="privacy-amount mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {result.remainingToLiveBefore.toFixed(0)} € →{' '}
                <span
                  className={
                    result.remainingToLiveAfter < 0
                      ? 'text-red-500'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }
                >
                  {result.remainingToLiveAfter.toFixed(0)} €
                </span>
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('whatIfDailyBudget')}
              </p>
              <p className="privacy-amount mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {result.dailyBudgetBefore.toFixed(1)} € → {result.dailyBudgetAfter.toFixed(1)} €
              </p>
            </div>
          </div>

          {result.remainingToLiveBefore > 0 && numericAmount > 0 && (
            <div className="space-y-1">
              {(() => {
                const absorbedPercent = Math.min(
                  100,
                  Math.max(0, Math.round((result.monthlyImpact / result.remainingToLiveBefore) * 100))
                );
                const remainingPercent = Math.max(0, 100 - absorbedPercent);
                const isOver = result.remainingToLiveAfter < 0;
                return (
                  <>
                    <div
                      className="flex h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
                      aria-hidden="true"
                    >
                      <div
                        className={`h-full transition-[width] duration-300 motion-reduce:transition-none ${
                          isOver ? 'bg-red-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${remainingPercent}%` }}
                      />
                      <div
                        className="h-full bg-violet-500/80 transition-[width] duration-300 motion-reduce:transition-none"
                        style={{ width: `${absorbedPercent}%` }}
                      />
                    </div>
                    <p className="text-center text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                      {isOver
                        ? 'Dépasse votre reste à vivre actuel'
                        : `Absorbe ${absorbedPercent} % de votre reste à vivre`}
                    </p>
                  </>
                );
              })()}
            </div>
          )}

          {numericAmount > 0 && (totalIncome > 0 || simType !== 'one_time') && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {totalIncome > 0 && (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {Math.round((result.monthlyImpact / totalIncome) * 100)} % des revenus
                </span>
              )}
              {simType !== 'one_time' && (
                <span className="privacy-amount rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                  Soit {Math.round(result.monthlyImpact * 12)} €/an
                </span>
              )}
            </div>
          )}

          {numericAmount > 0 && simType === 'one_time' && (() => {
            const targetEnv =
              variableEnvelopes.find((env) => env.id === selectedEnvelopeId) ??
              variableEnvelopes[0];
            if (!targetEnv) return null;
            const envBudget = targetEnv.allocatedAmount + (targetEnv.rolloverAmount ?? 0);
            const envRemainingBefore = Math.round((envBudget - targetEnv.spentOrPaidAmount) * 100) / 100;
            const envRemainingAfter = Math.round((envRemainingBefore - numericAmount) * 100) / 100;
            const envOver = envRemainingAfter < 0;
            return (
              <div
                className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-xs ${
                  envOver
                    ? 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                    : 'bg-emerald-50/80 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300'
                }`}
              >
                <span className="truncate font-semibold">
                  <span aria-hidden="true">{targetEnv.icon}</span> {targetEnv.name}
                </span>
                <span className="privacy-amount shrink-0 font-bold tabular-nums">
                  {envRemainingBefore.toFixed(0)} € → {envRemainingAfter.toFixed(0)} €
                </span>
              </div>
            );
          })()}

          {result.projectedEndBalanceAfter !== null && (
            <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 tabular-nums">
              {t('whatIfProjectedEndBalancePrefix')}{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                {result.projectedEndBalanceAfter.toFixed(2)} €
              </strong>
            </p>
          )}
        </div>

        {/* Nom & Enveloppe */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-3 shadow-sm space-y-2">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder={t('whatIfLabelPlaceholder')}
            className="w-full text-sm bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 outline-none"
          />
          {simType === 'one_time' && variableEnvelopes.length > 0 && (
            <PillSelect
              label={t('whatIfTargetEnvelopeLabel')}
              value={selectedEnvelopeId}
              onChange={setSelectedEnvelopeId}
              options={variableEnvelopes.map((env) => ({
                value: env.id,
                label: env.name,
                icon: env.icon,
              }))}
            />
          )}
        </div>

        <NumericKeypad value={amountInput} onChange={setAmountInput} />
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/WrappedModal.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { fetchAnnualWrapped } from '../../services/wrapped.service';

interface WrappedModalProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string;
}

const SLIDE_COUNT = 5;

export function WrappedModal({ isOpen, onClose, budgetId }: WrappedModalProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [slideIndex, setSlideIndex] = useState(0);

  const { data: wrapped, isLoading } = useQuery({
    queryKey: ['wrapped', budgetId, selectedYear],
    queryFn: () => fetchAnnualWrapped(budgetId, selectedYear),
    enabled: isOpen && Boolean(budgetId),
  });

  if (!isOpen) return null;

  const availableYears = wrapped?.availableYears?.length
    ? wrapped.availableYears
    : [selectedYear];

  const handleNext = () => setSlideIndex((prev) => Math.min(SLIDE_COUNT - 1, prev + 1));
  const handlePrev = () => setSlideIndex((prev) => Math.max(0, prev - 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3">
      <div className="w-full max-w-md rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 p-[2px] shadow-2xl">
        <div className="rounded-[22px] bg-white dark:bg-slate-900 p-5 min-h-[480px] flex flex-col justify-between">
          {/* Barre de progression Stories */}
          <div className="space-y-3">
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: SLIDE_COUNT }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1 rounded-full transition-colors ${
                    idx <= slideIndex
                      ? 'bg-violet-600 dark:bg-violet-400'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            {/* En-tête + Sélecteur d'année */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {t('wrappedTitle')}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {availableYears.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setSelectedYear(yr);
                      setSlideIndex(0);
                    }}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums transition-colors ${
                      yr === selectedYear
                        ? 'bg-violet-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('wrappedCloseAria')}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Contenu du Slide */}
          <div className="flex-1 flex flex-col justify-center py-6">
            {isLoading ? (
              <div className="text-center text-sm text-slate-500 dark:text-slate-400">
                {t('wrappedLoading', { year: selectedYear })}
              </div>
            ) : !wrapped || wrapped.periodsCount === 0 ? (
              <div className="text-center space-y-2">
                <p className="text-3xl">📅</p>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {t('wrappedEmptyTitle', { year: selectedYear })}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('wrappedEmptyDesc')}
                </p>
              </div>
            ) : (
              <>
                {slideIndex === 0 && (
                  <div className="space-y-4 text-center">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      {t('wrappedSlide1Title', { year: selectedYear })}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-left">
                      <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30">
                        <p className="text-xs text-emerald-700 dark:text-emerald-300">
                          {t('wrappedIncome')}
                        </p>
                        <p className="text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-200">
                          {wrapped.macro.totalIncome.toLocaleString('fr-FR')} €
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-violet-50 dark:bg-violet-900/30">
                        <p className="text-xs text-violet-700 dark:text-violet-300">
                          {t('wrappedFixed')}
                        </p>
                        <p className="text-lg font-bold tabular-nums text-violet-700 dark:text-violet-200">
                          {wrapped.macro.totalFixedCharges.toLocaleString('fr-FR')} €
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/30">
                        <p className="text-xs text-blue-700 dark:text-blue-300">
                          {t('wrappedVariable')}
                        </p>
                        <p className="text-lg font-bold tabular-nums text-blue-700 dark:text-blue-200">
                          {wrapped.macro.totalVariableSpent.toLocaleString('fr-FR')} €
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-900/30">
                        <p className="text-xs text-cyan-700 dark:text-cyan-300">
                          {t('wrappedSavings')}
                        </p>
                        <p className="text-lg font-bold tabular-nums text-cyan-700 dark:text-cyan-200">
                          {wrapped.macro.totalSaved.toLocaleString('fr-FR')} €
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {slideIndex === 1 && (
                  <div className="space-y-4 text-center">
                    <p className="text-4xl">🐷</p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      {t('wrappedSlide2Title', { year: selectedYear })}
                    </h3>
                    <p className="text-4xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                      {wrapped.macro.totalSaved.toLocaleString('fr-FR')} €
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {t('wrappedSavingsRatePrefix')}{' '}
                      <strong className="tabular-nums">{wrapped.macro.savingsRate} %</strong>.
                    </p>
                    {wrapped.patrimoine && (wrapped.patrimoine.totalAssets > 0 || wrapped.patrimoine.totalLiabilities > 0) && (
                      <div className="p-3 rounded-2xl bg-violet-50 dark:bg-violet-900/30">
                        <p className="text-xs text-violet-700 dark:text-violet-300">
                          {t('wrappedCurrentNetWorth')}
                        </p>
                        <p className="text-xl font-bold tabular-nums text-violet-700 dark:text-violet-200">
                          {wrapped.patrimoine.netWorth.toLocaleString('fr-FR')} €
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {slideIndex === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-center text-slate-900 dark:text-slate-100">
                      {t('wrappedSlide3Title')}
                    </h3>
                    {wrapped.highlights.topEnvelopes.length === 0 ? (
                      <p className="text-center text-xs text-slate-500">
                        {t('wrappedNoVariableExpenses')}
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {wrapped.highlights.topEnvelopes.map((env, i) => (
                          <div
                            key={env.name}
                            className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs font-bold text-slate-400">#{i + 1}</span>
                              <span className="text-lg">{env.icon}</span>
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {env.name}
                              </span>
                            </div>
                            <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                              {env.totalSpent.toLocaleString('fr-FR')} €
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {slideIndex === 3 && (
                  <div className="space-y-4 text-center">
                    <p className="text-4xl">🏆</p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      {t('wrappedSlide4Title', { year: selectedYear })}
                    </h3>
                    <div className="space-y-2.5 text-left">
                      {wrapped.highlights.bestMonth && (
                        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {t('wrappedBestMonth')}
                          </p>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            {wrapped.highlights.bestMonth.label} (+
                            {wrapped.highlights.bestMonth.remainingToLive.toLocaleString('fr-FR')}{' '}
                            €)
                          </p>
                        </div>
                      )}
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t('wrappedZeroBasedScore')}
                        </p>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                          {t('wrappedZeroBasedScoreValue', {
                            score: wrapped.highlights.zeroBasedScore,
                            total: wrapped.periodsCount,
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {slideIndex === 4 && (
                  <div className="space-y-4 text-center">
                    <p className="text-4xl">✨</p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      {t('wrappedSlide5Title', { year: selectedYear })}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t('wrappedTrackedMonths', {
                        budgetName: wrapped.budgetName,
                        count: wrapped.periodsCount,
                      })}
                    </p>
                    {wrapped.topTags.length > 0 && (
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {wrapped.topTags.map((tagItem) => (
                          <span
                            key={tagItem.tag}
                            className="px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300"
                          >
                            #{tagItem.tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Navigation Stories */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={slideIndex === 0}
              onClick={handlePrev}
              aria-label={t('wrappedPrevAria')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-30 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('wrappedPrevButton')}
            </button>
            <span className="text-xs text-slate-400 tabular-nums">
              {slideIndex + 1} / {SLIDE_COUNT}
            </span>
            <button
              type="button"
              disabled={slideIndex === SLIDE_COUNT - 1}
              onClick={handleNext}
              aria-label={t('wrappedNextAria')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-violet-600 dark:text-violet-400 disabled:opacity-30 flex items-center gap-1"
            >
              {t('wrappedNextButton')}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/ZeroBasedBanner.tsx`

```tsx
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Wand2
} from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { AnimatedAmount } from '../../components/ui/AnimatedAmount';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

export interface ZeroBasedQuickActions {
  variableEnvelopes?: EnvelopeItem[];
  goals?: SavingsGoalItem[];
  isAutoBalancing?: boolean;
  currentTab?: TabId;
  onAutoBalanceToEnvelope?: (envelope: EnvelopeItem, amount: number) => Promise<void> | void;
  onAutoBalanceToGoal?: (goal: SavingsGoalItem, amount: number) => Promise<void> | void;
  onNavigateToTab?: (tab: TabId) => void;
}

export interface ZeroBasedBannerProps extends ZeroBasedQuickActions {
  remainingToAllocate: number;
  plannedIncome?: number;
  className?: string;
}

/**
 * Bandeau pédagogique d'équilibre Base Zéro affichant le montant restant à attribuer en direct,
 * avec raccourci « Auto-équilibrer à 0 € » (reliquat > 0) et garde-fou de sur-allocation (< 0).
 */
export function ZeroBasedBanner({
  remainingToAllocate,
  plannedIncome = 0,
  className = '',
  variableEnvelopes = [],
  goals = [],
  isAutoBalancing = false,
  currentTab,
  onAutoBalanceToEnvelope,
  onAutoBalanceToGoal,
  onNavigateToTab
}: ZeroBasedBannerProps) {
  const { t, language } = useTranslation('budget');
  const isEn = language?.startsWith('en');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [submittingTargetKey, setSubmittingTargetKey] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const pickerPanelId = useId();

  const isEmpty = Math.abs(plannedIncome) < 0.01 && Math.abs(remainingToAllocate) < 0.01;
  const isBalanced = !isEmpty && Math.abs(remainingToAllocate) < 0.01;
  const isOverAllocated = remainingToAllocate <= -0.01;
  const hasPositiveSurplus = !isEmpty && remainingToAllocate >= 0.01;
  const prevBalancedRef = useRef(isBalanced);

  useEffect(() => {
    const wasBalanced = prevBalancedRef.current;
    prevBalancedRef.current = isBalanced;
    if (!wasBalanced && isBalanced) {
      triggerHaptic('success');
      setIsCelebrating(true);
      const timer = window.setTimeout(() => setIsCelebrating(false), 1600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isBalanced]);

  const roundedSurplus = Math.round(remainingToAllocate * 100) / 100;
  const envelopeTargets = onAutoBalanceToEnvelope ? variableEnvelopes : [];
  const goalTargets = onAutoBalanceToGoal ? goals : [];
  const hasInteractiveTargets = envelopeTargets.length > 0 || goalTargets.length > 0;
  const canShowAutoBalance = hasPositiveSurplus && (hasInteractiveTargets || Boolean(onNavigateToTab));

  useEffect(() => {
    if (!hasPositiveSurplus) {
      setIsPickerOpen(false);
      setActionError(null);
    }
  }, [hasPositiveSurplus]);

  const containerStyle = isOverAllocated
    ? 'border-red-200 bg-red-50/90 text-red-900 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-100'
    : isBalanced
      ? 'border-emerald-200 bg-emerald-50/90 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-100'
      : 'border-violet-100 bg-gradient-to-r from-violet-50/90 to-blue-50/80 text-slate-900 dark:border-violet-900/60 dark:from-violet-950/50 dark:to-blue-950/40 dark:text-slate-100';

  const badgeStyle = isOverAllocated
    ? 'bg-red-100 text-red-700 dark:bg-red-900/60 dark:text-red-300'
    : isBalanced
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
      : 'bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300';

  const statusText = isEmpty
    ? t('zeroBased.emptyStatus')
    : isBalanced
      ? t('zeroBased.balancedStatus')
      : isOverAllocated
        ? t('zeroBased.overAllocatedStatus', {
            amount: formatCurrency(Math.abs(remainingToAllocate))
          })
        : t('zeroBased.pendingStatus');

  const Icon = isOverAllocated ? AlertTriangle : isBalanced ? CheckCircle2 : Sparkles;
  const isBusy = isAutoBalancing || submittingTargetKey !== null;

  const handleAssignToEnvelope = async (envelope: EnvelopeItem) => {
    if (!onAutoBalanceToEnvelope || roundedSurplus <= 0) return;
    setActionError(null);
    setSubmittingTargetKey(`env:${envelope.id}`);
    try {
      await onAutoBalanceToEnvelope(envelope, roundedSurplus);
      setIsPickerOpen(false);
    } catch {
      setActionError(t('zeroBased.assignEnvelopeError'));
    } finally {
      setSubmittingTargetKey(null);
    }
  };

  const handleAssignToGoal = async (goal: SavingsGoalItem) => {
    if (!onAutoBalanceToGoal || roundedSurplus <= 0) return;
    setActionError(null);
    setSubmittingTargetKey(`goal:${goal.id}`);
    try {
      await onAutoBalanceToGoal(goal, roundedSurplus);
      setIsPickerOpen(false);
    } catch {
      setActionError(t('zeroBased.assignGoalError'));
    } finally {
      setSubmittingTargetKey(null);
    }
  };

  const adjustButtons = onNavigateToTab
    ? [
        ...(currentTab !== 'revenus'
          ? [{ tab: 'revenus' as const, label: isEn ? 'Check income' : 'Vérifier les revenus' }]
          : []),
        ...(currentTab !== 'enveloppes'
          ? [{ tab: 'enveloppes' as const, label: t('zeroBased.adjustEnvelopes') }]
          : []),
        ...(currentTab !== 'depenses'
          ? [{ tab: 'depenses' as const, label: t('zeroBased.adjustFixed') }]
          : []),
        ...(currentTab === 'enveloppes' || currentTab === 'depenses'
          ? [{ tab: 'epargne' as const, label: t('zeroBased.adjustSavings') }]
          : [])
      ]
    : [];

  return (
    <div
      role="status"
      aria-live="polite"
      data-celebrating={isCelebrating ? 'true' : undefined}
      className={`rounded-2xl border px-4 py-3 transition-colors ${containerStyle} ${
        isCelebrating ? 'animate-eparnio-celebrate' : ''
      } ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${badgeStyle}`}
            aria-hidden="true"
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-xs font-bold uppercase tracking-wide opacity-80">
                {t('zeroBased.heading')}
              </p>
              {isOverAllocated ? (
                <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-700 dark:bg-red-900/70 dark:text-red-200">
                  {t('zeroBased.overAllocatedBadge')}
                </span>
              ) : null}
            </div>
            <p className="text-xs leading-snug opacity-85">{statusText}</p>
          </div>
        </div>
        <AnimatedAmount
          value={remainingToAllocate}
          className={`shrink-0 text-base font-bold ${
            isOverAllocated
              ? 'text-red-600 dark:text-red-400'
              : isBalanced
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-violet-700 dark:text-violet-300'
          }`}
        />
      </div>

      {canShowAutoBalance ? (
        <div className="mt-2.5">
          <button
            type="button"
            disabled={isBusy}
            aria-expanded={isPickerOpen}
            aria-controls={pickerPanelId}
            onClick={() => {
              setActionError(null);
              setIsPickerOpen((prev) => !prev);
            }}
            className="inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-violet-200 bg-white/95 px-3 py-2 text-xs font-semibold text-violet-700 shadow-sm transition-colors hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-violet-800/70 dark:bg-slate-900/90 dark:text-violet-200 dark:hover:bg-slate-800"
          >
            <span className="inline-flex items-center gap-2">
              <Wand2 className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
              <span>{isEn ? 'Auto-balance to €0' : 'Auto-équilibrer à 0 €'}</span>
            </span>
            {isPickerOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          {isPickerOpen ? (
            <div
              id={pickerPanelId}
              className="mt-2 space-y-2.5 rounded-xl border border-violet-200/80 bg-white/95 p-3 text-slate-900 shadow-sm dark:border-violet-800/60 dark:bg-slate-900/95 dark:text-slate-100"
            >
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {isEn ? 'Assign ' : 'Affecter '}
                <span className="font-bold tabular-nums">{formatCurrency(roundedSurplus)}</span>
                {isEn ? ' in 1 tap:' : ' en 1 tap :'}
              </p>

              {actionError ? (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300"
                >
                  {actionError}
                </p>
              ) : null}

              {envelopeTargets.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {isEn ? 'Variable envelopes' : 'Enveloppes variables'}
                  </p>
                  <div className="space-y-1.5">
                    {envelopeTargets.map((env) => {
                      const nextAllocated =
                        Math.round((env.allocatedAmount + roundedSurplus) * 100) / 100;
                      const isTargetBusy = submittingTargetKey === `env:${env.id}`;
                      return (
                        <button
                          key={env.id}
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            void handleAssignToEnvelope(env);
                          }}
                          className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-left text-xs transition-colors hover:border-violet-300 hover:bg-violet-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-violet-700 dark:hover:bg-slate-800"
                        >
                          <span className="flex min-w-0 items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                            <span aria-hidden="true">{env.icon}</span>
                            <span className="truncate">{env.name}</span>
                          </span>
                          <span className="shrink-0 font-bold tabular-nums text-violet-700 dark:text-violet-300">
                            {isTargetBusy
                              ? 'En cours…'
                              : `${formatCurrency(env.allocatedAmount)} → ${formatCurrency(nextAllocated)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {goalTargets.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {isEn ? 'Savings goals' : 'Objectifs d’épargne'}
                  </p>
                  <div className="space-y-1.5">
                    {goalTargets.map((goal) => {
                      const isTargetBusy = submittingTargetKey === `goal:${goal.id}`;
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            void handleAssignToGoal(goal);
                          }}
                          className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-left text-xs transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-emerald-700 dark:hover:bg-slate-800"
                        >
                          <span className="flex min-w-0 items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                            <span aria-hidden="true">{goal.icon}</span>
                            <span className="truncate">{goal.name}</span>
                          </span>
                          <span className="shrink-0 font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                            {isTargetBusy
                              ? isEn
                                ? 'Saving…'
                                : 'En cours…'
                              : `+ ${formatCurrency(roundedSurplus)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {!hasInteractiveTargets && onNavigateToTab ? (
                <div className="space-y-2">
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {isEn
                      ? 'Create an envelope or savings goal first to assign this surplus.'
                      : 'Créez d’abord une enveloppe ou un objectif d’épargne pour y affecter ce reliquat.'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigateToTab('enveloppes')}
                      className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      {isEn ? 'Open Envelopes' : 'Ouvrir Enveloppes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateToTab('epargne')}
                      className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      {isEn ? 'Open Savings' : 'Ouvrir Épargne'}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {isOverAllocated ? (
        <div className="mt-2.5 rounded-xl border border-red-200/80 bg-white/80 px-3 py-2 text-xs text-red-900 dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-100">
          <p className="font-medium leading-snug">
            {isEn
              ? 'Reduce an envelope, fixed charge, or savings goal — or add income — to get back to €0.'
              : 'Réduisez une enveloppe, une charge fixe ou une épargne (ou ajoutez un revenu) pour revenir à 0 €.'}
          </p>
          {adjustButtons.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {adjustButtons.map((btn) => (
                <button
                  key={btn.tab}
                  type="button"
                  onClick={() => onNavigateToTab?.(btn.tab)}
                  className="inline-flex min-h-11 items-center rounded-xl border border-red-200 bg-white px-3 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-red-800 dark:bg-red-900/40 dark:text-red-200 dark:hover:bg-red-900/70"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
```

---

## `frontend/src/features/budget/calendar/BudgetCalendarView.tsx`

```tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarClock } from 'lucide-react';
import { useState } from 'react';
import { DropdownSelect } from '../../../components/ui/DropdownSelect';
import { useTranslation } from '../../../i18n';
import {
  fetchPeriodCalendar,
  formatDateKeyDDMMYYYY,
  type CalendarDay,
  type CalendarEvent,
  type CalendarPillar,
} from '../../../services/calendar.service';
import { updateEnvelope } from '../../../services/envelope.service';
import { triggerHaptic } from '../../../utils/haptics';
import { CalendarDaySheet } from './CalendarDaySheet';
import { CalendarGrid } from './CalendarGrid';
import { CashFlowProjectionChart } from '../CashFlowProjectionChart';

interface BudgetCalendarViewProps {
  periodId: string;
  onAddExpenseOnDay?: (dateKey: string) => void;
  onDuplicateExpense?: (event: CalendarEvent) => void;
}

const PILLAR_FILTER_KEYS: Array<{ key: CalendarPillar | 'all'; labelKey: string }> = [
  { key: 'all', labelKey: 'calendarPillarAll' },
  { key: 'income', labelKey: 'calendarPillarIncome' },
  { key: 'fixed_charge', labelKey: 'calendarPillarFixed' },
  { key: 'variable_expense', labelKey: 'calendarPillarVariable' },
  { key: 'savings', labelKey: 'calendarPillarSavings' },
  { key: 'asset', labelKey: 'calendarPillarAsset' },
];

export function BudgetCalendarView({
  periodId,
  onAddExpenseOnDay,
  onDuplicateExpense,
}: BudgetCalendarViewProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [activePillarFilter, setActivePillarFilter] = useState<CalendarPillar | 'all'>('all');
  const [activeMemberFilter, setActiveMemberFilter] = useState<string | 'all'>('all');

  const { data: calendar, isLoading, isError } = useQuery({
    queryKey: ['calendar', periodId],
    queryFn: () => fetchPeriodCalendar(periodId),
    enabled: Boolean(periodId),
  });

  const togglePaidMutation = useMutation({
    mutationFn: ({ envelopeId, isPaid }: { envelopeId: string; isPaid: boolean }) =>
      updateEnvelope(periodId, envelopeId, { isPaid }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['calendar', periodId] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
      ]);
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-72 rounded-2xl bg-white dark:bg-slate-800 animate-pulse" />
        <div className="h-52 rounded-2xl bg-white dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  if (isError || !calendar) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center text-sm text-slate-500 dark:text-slate-400">
        {t('calendarLoadError')}
      </div>
    );
  }

  const selectedDay: CalendarDay | null =
    selectedDateKey
      ? calendar.days.find((d) => d.dateKey === selectedDateKey) ?? null
      : null;

  const allEvents = calendar.days.flatMap((d) => d.events);
  const overdueEvents = allEvents.filter((ev) => ev.isOverdue);
  const upcomingEvents = allEvents.filter((ev) => !ev.isPaid && !ev.isOverdue);
  const overdueTotal = overdueEvents.reduce((sum, ev) => sum + ev.amount, 0);
  const upcomingTotal = upcomingEvents.reduce((sum, ev) => sum + ev.amount, 0);

  return (
    <div className="space-y-4">
      {/* Filtre pilier en liste déroulante */}
      <DropdownSelect
        label={t('calendarFilterLabel')}
        value={activePillarFilter}
        onChange={(v) => setActivePillarFilter(v as CalendarPillar | 'all')}
        options={PILLAR_FILTER_KEYS.map((f) => ({
          value: f.key,
          label: t(f.labelKey),
        }))}
      />

      {calendar.members.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {calendar.members.map((m) => (
            <button
              key={m.userId}
              type="button"
              onClick={() => {
                triggerHaptic('light');
                setActiveMemberFilter((prev) => (prev === m.userId ? 'all' : m.userId));
              }}
              className={`px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex items-center gap-1 transition-colors ${
                activeMemberFilter === m.userId
                  ? 'bg-[#7C3AED] text-white shadow-xs dark:bg-violet-500 dark:text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700'
              }`}
            >
              <span>{m.avatarEmoji}</span>
              <span>{m.displayName}</span>
            </button>
          ))}
        </div>
      )}

      {/* Résumé rapide échéances & raccourci Aujourd'hui */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {overdueEvents.length > 0 && (
            <span className="px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 text-xs font-semibold tabular-nums">
              {t('calendarOverdueBadge', {
                count: overdueEvents.length,
                amount: overdueTotal.toFixed(0),
              })}
            </span>
          )}
          {upcomingEvents.length > 0 && (
            <span className="px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-xs font-semibold tabular-nums">
              {t('calendarUpcomingBadge', {
                count: upcomingEvents.length,
                amount: upcomingTotal.toFixed(0),
              })}
            </span>
          )}
        </div>
        {calendar.days.some((d) => d.isToday) && (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setSelectedDateKey(calendar.todayKey);
            }}
            className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold"
          >
            {t('calendarToday')}
          </button>
        )}
      </div>

      {/* Grille Calendrier */}
      <CalendarGrid
        days={calendar.days}
        selectedDateKey={selectedDateKey}
        onSelectDay={(day) => setSelectedDateKey(day.dateKey)}
        activePillarFilter={activePillarFilter}
        activeMemberFilter={activeMemberFilter}
      />

      {/* Courbe de trésorerie projetée */}
      <CashFlowProjectionChart
        budgetId={calendar.budgetId}
        curve={calendar.cashFlowCurve}
        dailyVariablePace={calendar.dailyVariablePace}
      />

      {/* Bandeau Prochaines échéances périodiques (hors cycle) */}
      {calendar.upcomingPeriodic.length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('calendarUpcomingPeriodicTitle')}
            </h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {calendar.upcomingPeriodic.map((item) => (
              <div
                key={`${item.envelopeId}-${item.nextDateKey}`}
                className="py-2 flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span>{item.emoji}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {item.label}
                    </p>
                    <p className="text-slate-400 dark:text-slate-500 tabular-nums">
                      {t('calendarScheduledOn', {
                        date: formatDateKeyDDMMYYYY(item.nextDateKey),
                      })}
                    </p>
                  </div>
                </div>
                <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100 shrink-0">
                  {item.amount.toLocaleString('fr-FR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{' '}
                  €
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tiroir détail du jour */}
      <CalendarDaySheet
        day={selectedDay}
        onClose={() => setSelectedDateKey(null)}
        isToggling={togglePaidMutation.isPending}
        onTogglePaid={(envelopeId, isPaid) =>
          togglePaidMutation.mutate({ envelopeId, isPaid })
        }
        onAddExpenseOnDay={(dateKey) => {
          setSelectedDateKey(null);
          onAddExpenseOnDay?.(dateKey);
        }}
        onDuplicateExpense={
          onDuplicateExpense
            ? (ev) => {
                setSelectedDateKey(null);
                onDuplicateExpense(ev);
              }
            : undefined
        }
      />
    </div>
  );
}
```

---

## `frontend/src/features/budget/calendar/CalendarDaySheet.tsx`

```tsx
import { Check, Copy, Plus, X } from 'lucide-react';
import {
  formatDateKeyLongFr,
  type CalendarDay,
  type CalendarEvent,
} from '../../../services/calendar.service';
import { triggerHaptic } from '../../../utils/haptics';

interface CalendarDaySheetProps {
  day: CalendarDay | null;
  onClose: () => void;
  onTogglePaid: (envelopeId: string, nextIsPaid: boolean) => void;
  onAddExpenseOnDay: (dateKey: string) => void;
  onDuplicateExpense?: (event: CalendarEvent) => void;
  isToggling?: boolean;
}

function getPillarBadgeLabel(ev: CalendarEvent): string {
  switch (ev.pillar) {
    case 'income':
      return 'Revenu';
    case 'fixed_charge':
      return 'Charge fixe';
    case 'savings':
      return 'Épargne';
    case 'asset':
      return 'Patrimoine';
    default:
      return 'Dépense variable';
  }
}

export function CalendarDaySheet({
  day,
  onClose,
  onTogglePaid,
  onAddExpenseOnDay,
  onDuplicateExpense,
  isToggling = false,
}: CalendarDaySheetProps) {
  if (!day) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl p-5 shadow-2xl max-h-[82dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Poignée & En-tête */}
        <div className="w-10 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-4" />
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {formatDateKeyLongFr(day.dateKey)}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {day.events.length === 0
                ? 'Aucune opération ce jour'
                : `${day.events.length} opération${day.events.length > 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Liste des opérations */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {day.events.map((ev) => {
            const isIncome = ev.pillar === 'income';
            const canToggle = ev.kind === 'envelope';

            return (
              <div
                key={ev.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-lg shrink-0 border-2"
                    style={{ borderColor: ev.color }}
                  >
                    {ev.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {ev.label}
                      </p>
                      {ev.isOverdue && (
                        <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 shrink-0">
                          En retard
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{getPillarBadgeLabel(ev)}</span>
                      {ev.paidByUser && (
                        <span
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium text-white"
                          style={{ backgroundColor: ev.paidByUser.color }}
                        >
                          {ev.paidByUser.avatarEmoji} {ev.paidByUser.displayName}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`text-sm font-bold tabular-nums ${
                      isIncome
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {ev.amount.toLocaleString('fr-FR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    €
                  </span>

                  {canToggle && (
                    <button
                      type="button"
                      disabled={isToggling}
                      onClick={() => {
                        triggerHaptic(ev.isPaid ? 'light' : 'success');
                        onTogglePaid(ev.envelopeId, !ev.isPaid);
                      }}
                      aria-label={ev.isPaid ? 'Marquer comme à venir' : 'Pointer comme payé'}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        ev.isPaid
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}

                  {ev.kind === 'transaction' && onDuplicateExpense && (
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light');
                        onDuplicateExpense(ev);
                      }}
                      aria-label={`Dupliquer ${ev.label}`}
                      title="Dupliquer cette dépense"
                      className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-violet-100 hover:text-violet-700 dark:hover:bg-violet-950/60 dark:hover:text-violet-300 flex items-center justify-center transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bouton rapide d'ajout */}
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onAddExpenseOnDay(day.dateKey);
          }}
          className="mt-4 w-full py-3.5 rounded-2xl bg-[#1D7DFA] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
        >
          <Plus className="w-4 h-4" />
          Ajouter une dépense ce jour
        </button>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/calendar/CalendarGrid.tsx`

```tsx
import { translate } from '../../../i18n';
import type { CalendarDay, CalendarEvent, CalendarPillar } from '../../../services/calendar.service';
import { triggerHaptic } from '../../../utils/haptics';

interface CalendarGridProps {
  days: CalendarDay[];
  selectedDateKey: string | null;
  onSelectDay: (day: CalendarDay) => void;
  activePillarFilter: CalendarPillar | 'all';
  activeMemberFilter: string | 'all';
}

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

function getHeatmapBgClass(totalOutflow: number, maxOutflow: number): string {
  if (totalOutflow <= 0 || maxOutflow <= 0) return '';
  const ratio = totalOutflow / maxOutflow;
  if (ratio >= 0.75) return 'bg-blue-500/30 dark:bg-blue-500/35';
  if (ratio >= 0.45) return 'bg-blue-400/20 dark:bg-blue-400/25';
  if (ratio >= 0.2) return 'bg-blue-300/15 dark:bg-blue-300/20';
  return 'bg-blue-200/15 dark:bg-blue-200/10';
}

function formatCompactNet(amount: number): string {
  const rounded = Math.round(amount);
  if (rounded === 0) return '';
  return rounded > 0 ? `+${rounded}€` : `${rounded}€`;
}

export function CalendarGrid({
  days,
  selectedDateKey,
  onSelectDay,
  activePillarFilter,
  activeMemberFilter,
}: CalendarGridProps) {
  if (days.length === 0) return null;

  // Calculer le décalage du premier jour (0 = Lundi .. 6 = Dimanche)
  const [y, m, d] = days[0].dateKey.split('-').map(Number);
  const firstUtcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = Dimanche
  const leadingEmptyCount = (firstUtcDay + 6) % 7;

  const filterDayEvents = (events: CalendarEvent[]) =>
    events.filter((ev) => {
      if (activePillarFilter !== 'all' && ev.pillar !== activePillarFilter) return false;
      if (activeMemberFilter !== 'all' && ev.paidByUserId !== activeMemberFilter) return false;
      return true;
    });

  const maxOutflow = days.reduce((max, day) => {
    const outflow = filterDayEvents(day.events)
      .filter((ev) => ev.pillar !== 'income')
      .reduce((sum, ev) => sum + ev.amount, 0);
    return Math.max(max, outflow);
  }, 0);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-3.5">
      {/* En-tête jours de la semaine */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-center text-[11px] font-semibold text-slate-400 dark:text-slate-500 py-1"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Grille des jours */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: leadingEmptyCount }).map((_, idx) => (
          <div key={`empty-${idx}`} className="min-h-[56px]" />
        ))}

        {days.map((day) => {
          const filteredEvents = filterDayEvents(day.events);

          const dayNumber = Number(day.dateKey.split('-')[2]);
          const isSelected = selectedDateKey === day.dateKey;
          const hasOverdue = filteredEvents.some((ev) => ev.isOverdue);
          const hasIncome = filteredEvents.some((ev) => ev.pillar === 'income');
          const hasUpcoming = filteredEvents.some((ev) => !ev.isPaid && !ev.isOverdue);
          const totalOutflow = filteredEvents
            .filter((ev) => ev.pillar !== 'income')
            .reduce((sum, ev) => sum + ev.amount, 0);

          const heatmapClass = getHeatmapBgClass(totalOutflow, maxOutflow);

          const netAmount = filteredEvents.reduce((acc, ev) => {
            return acc + (ev.pillar === 'income' ? ev.amount : -ev.amount);
          }, 0);
          const compactNet = formatCompactNet(netAmount);

          return (
            <button
              key={day.dateKey}
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onSelectDay(day);
              }}
              aria-label={`Jour ${day.dateKey}`}
              className={`min-h-[56px] rounded-xl p-1 flex flex-col items-center justify-between transition-colors ${
                isSelected
                  ? 'bg-violet-100 dark:bg-violet-900/50 ring-2 ring-violet-600 dark:ring-violet-400'
                  : day.isToday
                    ? `${heatmapClass || 'bg-blue-50/70 dark:bg-blue-900/30'} ring-1 ring-blue-500`
                    : hasOverdue
                      ? 'bg-orange-50/70 dark:bg-orange-950/30 ring-1 ring-orange-400'
                      : heatmapClass || 'hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              <div className="w-full flex items-center justify-between px-0.5">
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    day.isToday
                      ? 'text-blue-600 dark:text-blue-400 font-bold'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {dayNumber}
                </span>
                <div className="flex items-center gap-0.5">
                  {hasIncome && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  {hasUpcoming && (
                    <span className="w-1.5 h-1.5 rounded-full border border-dashed border-violet-500" />
                  )}
                </div>
              </div>

              {/* Solde net compact du jour */}
              <span
                className={`text-[9px] font-bold tabular-nums leading-none truncate max-w-full ${
                  netAmount > 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : netAmount < 0
                      ? 'text-slate-600 dark:text-slate-300'
                      : 'text-transparent'
                }`}
              >
                {compactNet || '0'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Légende compacte */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-3 h-2.5 rounded bg-blue-400/30" /> {translate('common.a11y.calendarSpendIntensity')}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500" /> Revenu
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full border border-dashed border-violet-500" /> À venir
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded border border-orange-400 bg-orange-50/70 dark:bg-orange-950/30" /> {translate('common.a11y.calendarOverdue')}
        </span>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/closing/MonthClosingNextMonthStep.tsx`

```tsx
import { Lock, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import {
  formatAmountToKeypadString,
  sanitizeTypedAmount
} from '../../../components/ui/NumericKeypad';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';
import type {
  EnvelopeDecisionState,
  NextMonthRowState,
  VariableEnvelopeStatus
} from './closingUtils';

export interface MonthClosingNextMonthStepProps {
  formId: string;
  nextMonthLabel: string;
  nextMonthSummary: {
    plannedIncome: number;
    plannedOutflows: number;
    remainingToAllocate: number;
  };
  carryoverCandidates: EnvelopeItem[];
  surplusEnvelopes: VariableEnvelopeStatus[];
  decisions: Record<string, EnvelopeDecisionState>;
  nextRows: Record<string, NextMonthRowState>;
  isSubmitting: boolean;
  errorMessage: string | null;
  onUpdateRow: (envelopeId: string, nextRow: NextMonthRowState) => void;
  onPrev: () => void;
  suggestedCalibrationCount?: number;
  calibrationApplied?: boolean;
  onApplySuggestedCalibration?: () => void;
}

export function MonthClosingNextMonthStep({
  formId,
  nextMonthLabel,
  nextMonthSummary,
  carryoverCandidates,
  surplusEnvelopes,
  decisions,
  nextRows,
  isSubmitting,
  errorMessage,
  onUpdateRow,
  onPrev,
  suggestedCalibrationCount = 0,
  calibrationApplied = false,
  onApplySuggestedCalibration
}: MonthClosingNextMonthStepProps) {
  const { t, language } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      {suggestedCalibrationCount > 0 && onApplySuggestedCalibration && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span className="truncate font-semibold text-emerald-900 dark:text-emerald-200">
              {calibrationApplied
                ? language === 'en'
                  ? 'Suggested calibration applied'
                  : 'Calibrage suggéré appliqué'
                : language === 'en'
                  ? `${suggestedCalibrationCount} ceiling(s) suggested from history`
                  : `${suggestedCalibrationCount} plafond(s) suggéré(s) selon l’historique`}
            </span>
          </div>
          {!calibrationApplied && (
            <button
              type="button"
              onClick={onApplySuggestedCalibration}
              className="min-h-9 shrink-0 rounded-xl bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              {language === 'en' ? 'Apply' : 'Appliquer'}
            </button>
          )}
        </div>
      )}
      <div className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50/90 to-blue-50/80 p-3 dark:border-violet-900/60 dark:from-violet-950/50 dark:to-blue-950/40">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-800 dark:text-slate-100">
            {t('closingNextMonthPreview', { month: nextMonthLabel })}
          </span>
          <span
            className={`font-bold tabular-nums ${
              Math.abs(nextMonthSummary.remainingToAllocate) < 0.01
                ? 'text-emerald-700 dark:text-emerald-400'
                : nextMonthSummary.remainingToAllocate < 0
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-violet-700 dark:text-violet-300'
            }`}
          >
            {t('closingRemainingToAllocate', {
              amount: formatCurrency(nextMonthSummary.remainingToAllocate)
            })}
          </span>
        </div>
        <p className="mt-1 text-[11px] tabular-nums text-slate-600 dark:text-slate-300">
          {t('closingNextMonthFlows', {
            income: formatCurrency(nextMonthSummary.plannedIncome),
            outflows: formatCurrency(nextMonthSummary.plannedOutflows)
          })}
        </p>
      </div>

      {carryoverCandidates.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
          {t('closingNoCarryover')}
        </div>
      ) : (
        <div className="space-y-2">
          {carryoverCandidates.map((item) => {
            const rowState = nextRows[item.id] ?? {
              include: true,
              amountInput: formatAmountToKeypadString(item.allocatedAmount)
            };
            const surplusInfo = surplusEnvelopes.find((entry) => entry.envelope.id === item.id);
            const willRollover =
              surplusInfo && decisions[item.id]?.action === 'rollover_next_month';
            const rowCheckboxId = `${formId}-include-${item.id}`;
            const rowAmountId = `${formId}-amount-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border px-3 py-2.5 transition-colors ${
                  rowState.include
                    ? 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900'
                    : 'border-slate-100 bg-slate-50 opacity-65 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={rowCheckboxId}
                    className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2.5"
                  >
                    <input
                      id={rowCheckboxId}
                      type="checkbox"
                      checked={rowState.include}
                      onChange={(event) =>
                        onUpdateRow(item.id, {
                          ...rowState,
                          include: event.target.checked
                        })
                      }
                      className="h-5 w-5 shrink-0 rounded border-slate-300 text-violet-600 focus:ring-violet-500 dark:border-slate-600 dark:bg-slate-800"
                    />
                    <span aria-hidden="true">{item.icon}</span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                        {item.name}
                      </p>
                      {willRollover && surplusInfo ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {t('closingRolledOverTag', {
                            amount: formatCurrency(surplusInfo.remaining)
                          })}
                        </span>
                      ) : item.isRecurring ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          {t('closingRecurringTag')}
                        </span>
                      ) : null}
                    </div>
                  </label>

                  <div className="flex shrink-0 items-center gap-1">
                    <label htmlFor={rowAmountId} className="sr-only">
                      {t('closingAmountForAria', { name: item.name })}
                    </label>
                    <input
                      id={rowAmountId}
                      type="text"
                      inputMode="decimal"
                      disabled={!rowState.include}
                      value={rowState.amountInput}
                      onChange={(event) =>
                        onUpdateRow(item.id, {
                          ...rowState,
                          amountInput: sanitizeTypedAmount(event.target.value)
                        })
                      }
                      className="min-h-11 w-24 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-right text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                    />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      €
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {errorMessage && (
        <p
          role="alert"
          className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/60 dark:text-red-300"
        >
          {errorMessage}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2 pt-1">
        <Button
          type="button"
          variant="secondary"
          enterKeyHint="previous"
          disabled={isSubmitting}
          onClick={onPrev}
        >
          {t('closingPrevButton')}
        </Button>
        <Button
          type="submit"
          variant="primary"
          enterKeyHint="done"
          disabled={isSubmitting}
        >
          <Lock className="h-4 w-4" aria-hidden="true" />
          {isSubmitting
            ? t('closingSubmitting')
            : t('closingConfirmButton', { month: nextMonthLabel })}
        </Button>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/closing/MonthClosingSummaryStep.tsx`

```tsx
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { formatCurrency } from '../../../utils/format';
import type { VariableEnvelopeStatus } from './closingUtils';

export interface MonthClosingSummaryStepProps {
  keptCount: number;
  variableStatuses: VariableEnvelopeStatus[];
  netVariableSavings: number;
  savingsRate: number;
  onNext: () => void;
}

export function MonthClosingSummaryStep({
  keptCount,
  variableStatuses,
  netVariableSavings,
  savingsRate,
  onNext
}: MonthClosingSummaryStepProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t('closingEnvelopesKept')}
          </p>
          <p className="mt-1 text-base font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {keptCount} / {variableStatuses.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t('closingNetSavings')}
          </p>
          <p
            className={`mt-1 text-sm font-bold tabular-nums ${
              netVariableSavings >= 0
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {formatCurrency(netVariableSavings)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/70">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t('closingSavingsRate')}
          </p>
          <p className="mt-1 text-base font-bold tabular-nums text-violet-700 dark:text-violet-300">
            {savingsRate} %
          </p>
        </div>
      </div>

      {variableStatuses.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {t('closingNoVariableEnvelopes')}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('closingEnvelopesSummaryHeading')}
          </p>
          <ul className="space-y-2">
            {variableStatuses.map(({ envelope, remaining, isKept }) => (
              <li
                key={envelope.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span aria-hidden="true" className="text-lg">
                    {envelope.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {envelope.name}
                    </p>
                    <p
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                        isKept
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {isKept ? (
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{isKept ? t('closingStatusKept') : t('closingStatusExceeded')}</span>
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-sm font-bold tabular-nums ${
                    remaining >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {remaining >= 0 ? `+ ${formatCurrency(remaining)}` : formatCurrency(remaining)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Button
        type="button"
        variant="primary"
        fullWidth
        enterKeyHint="next"
        onClick={onNext}
      >
        {t('closingNextButton')}
      </Button>
    </div>
  );
}
```

---

## `frontend/src/features/budget/closing/MonthClosingSurplusStep.tsx`

```tsx
import { PiggyBank } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import type { CloseEnvelopeAction } from '../../../services/period.service';
import type { SavingsGoalItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';
import type { EnvelopeDecisionState, VariableEnvelopeStatus } from './closingUtils';

export interface MonthClosingSurplusStepProps {
  formId: string;
  surplusEnvelopes: VariableEnvelopeStatus[];
  surplusSummary: {
    rollover: number;
    savings: number;
    reset: number;
  };
  decisions: Record<string, EnvelopeDecisionState>;
  goals: SavingsGoalItem[];
  errorMessage: string | null;
  onDecisionActionChange: (envelopeId: string, action: CloseEnvelopeAction) => void;
  onDecisionGoalChange: (envelopeId: string, goalId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MonthClosingSurplusStep({
  formId,
  surplusEnvelopes,
  surplusSummary,
  decisions,
  goals,
  errorMessage,
  onDecisionActionChange,
  onDecisionGoalChange,
  onPrev,
  onNext
}: MonthClosingSurplusStepProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      {surplusEnvelopes.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
          {t('closingNoSurplus')}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-violet-100 bg-violet-50/70 p-2.5 text-center text-[11px] dark:border-violet-900/60 dark:bg-violet-950/40">
            <div>
              <p className="text-slate-500 dark:text-slate-400">
                {t('closingSurplusRolledOver')}
              </p>
              <p className="font-bold tabular-nums text-violet-700 dark:text-violet-300">
                {formatCurrency(surplusSummary.rollover)}
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">
                {t('closingSurplusSaved')}
              </p>
              <p className="font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                {formatCurrency(surplusSummary.savings)}
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">
                {t('closingSurplusReset')}
              </p>
              <p className="font-bold tabular-nums text-slate-700 dark:text-slate-200">
                {formatCurrency(surplusSummary.reset)}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {surplusEnvelopes.map(({ envelope, remaining }) => {
              const currentDecision = decisions[envelope.id] ?? {
                action: 'reset_zero' as CloseEnvelopeAction,
                goalId: goals[0]?.id ?? ''
              };
              return (
                <fieldset
                  key={envelope.id}
                  className="space-y-2 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <legend className="sr-only">
                    {t('closingAssignSurplusLegend', { name: envelope.name })}
                  </legend>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-50">
                      <span aria-hidden="true">{envelope.icon}</span>
                      <span className="truncate">{envelope.name}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      + {formatCurrency(remaining)}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        {
                          id: 'rollover_next_month',
                          label: t('closingActionRollover'),
                          disabled: false
                        },
                        {
                          id: 'transfer_to_goal',
                          label: t('closingActionSave'),
                          disabled: goals.length === 0
                        },
                        {
                          id: 'reset_zero',
                          label: t('closingActionReset'),
                          disabled: false
                        }
                      ] as const
                    ).map((option) => {
                      const selected = currentDecision.action === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex min-h-11 items-center justify-center rounded-xl border px-2 text-center text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                            option.disabled
                              ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-500'
                              : selected
                                ? 'cursor-pointer border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                                : 'cursor-pointer border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`decision-${envelope.id}`}
                            value={option.id}
                            disabled={option.disabled}
                            checked={selected}
                            onChange={() => onDecisionActionChange(envelope.id, option.id)}
                            className="sr-only"
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>

                  {goals.length === 0 && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t('closingCreateGoalHint')}
                    </p>
                  )}

                  {currentDecision.action === 'transfer_to_goal' && goals.length > 0 && (
                    <div>
                      <label
                        htmlFor={`${formId}-goal-${envelope.id}`}
                        className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        <PiggyBank className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>{t('closingTargetGoalLabel', { name: envelope.name })}</span>
                      </label>
                      <select
                        id={`${formId}-goal-${envelope.id}`}
                        value={currentDecision.goalId}
                        onChange={(event) =>
                          onDecisionGoalChange(envelope.id, event.target.value)
                        }
                        className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        {goals.map((goal) => (
                          <option key={goal.id} value={goal.id}>
                            {goal.icon} {goal.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>
        </>
      )}

      {errorMessage && (
        <p
          role="alert"
          className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/60 dark:text-red-300"
        >
          {errorMessage}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="secondary"
          enterKeyHint="previous"
          onClick={onPrev}
        >
          {t('closingPrevButton')}
        </Button>
        <Button
          type="button"
          variant="primary"
          enterKeyHint="next"
          onClick={onNext}
        >
          {t('closingNextButton')}
        </Button>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/closing/closingUtils.ts`

```ts
import type { CloseEnvelopeAction } from '../../../services/period.service';
import type { EnvelopeItem } from '../../../types/budget.types';

export interface EnvelopeDecisionState {
  action: CloseEnvelopeAction;
  goalId: string;
}

export interface NextMonthRowState {
  include: boolean;
  amountInput: string;
}

export interface VariableEnvelopeStatus {
  envelope: EnvelopeItem;
  available: number;
  remaining: number;
  isKept: boolean;
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function isNextMonthCandidate(
  item: EnvelopeItem,
  nextYear: number,
  nextMonth: number
): boolean {
  if (item.pillar === 'variable_envelope') {
    return true;
  }
  if (!item.isRecurring) {
    return false;
  }
  const freq = item.recurrenceFrequency ?? 'monthly';
  if (freq !== 'monthly') {
    return false;
  }
  if (typeof item.recurrenceRemainingCount === 'number' && item.recurrenceRemainingCount <= 1) {
    return false;
  }
  if (item.recurrenceEndDate) {
    const sourceDate = new Date(item.date);
    const daysInNext = new Date(Date.UTC(nextYear, nextMonth, 0)).getUTCDate();
    const day = Math.min(sourceDate.getUTCDate(), daysInNext);
    const targetMs = Date.UTC(nextYear, nextMonth - 1, day, 12, 0, 0, 0);
    const end = new Date(item.recurrenceEndDate);
    const endOfDayUtc = Date.UTC(
      end.getUTCFullYear(),
      end.getUTCMonth(),
      end.getUTCDate(),
      23,
      59,
      59,
      999
    );
    if (targetMs > endOfDayUtc) {
      return false;
    }
  }
  return true;
}
```

---

## `frontend/src/features/budget/creation/CreationFormFooter.tsx`

```tsx
import { Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { formatCurrency } from '../../../utils/format';

export interface CreationFormFooterProps {
  isEditing: boolean;
  isSubmitting: boolean;
  numericAmount: number;
  hasDelete: boolean;
  isConfirmingDelete: boolean;
  onStartDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

export function CreationFormFooter({
  isEditing,
  isSubmitting,
  numericAmount,
  hasDelete,
  isConfirmingDelete,
  onStartDelete,
  onCancelDelete,
  onConfirmDelete
}: CreationFormFooterProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="sticky bottom-0 z-10 -mx-3.5 space-y-2 border-t border-slate-200/70 bg-white/95 px-3.5 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
        {isSubmitting
          ? t('savingButton')
          : `${isEditing ? t('saveButton') : t('addButton')}${
              numericAmount > 0 ? ` · ${formatCurrency(numericAmount)}` : ''
            }`}
      </Button>

      {isEditing && hasDelete && (
        <div>
          {!isConfirmingDelete ? (
            <Button
              type="button"
              variant="danger"
              fullWidth
              disabled={isSubmitting}
              onClick={onStartDelete}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {t('deleteButton')}
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isSubmitting}
                onClick={onCancelDelete}
              >
                {t('cancelButton')}
              </Button>
              <Button
                type="button"
                variant="danger"
                fullWidth
                disabled={isSubmitting}
                onClick={onConfirmDelete}
              >
                {t('confirmDeleteButton')}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/creation/creationFormConfig.ts`

```ts
import type { PillarType } from '../../../types/budget.types';

export type FormPillar = Extract<PillarType, 'income' | 'fixed_charge' | 'variable_envelope'>;

export interface PillarFormConfig {
  defaultIcon: string;
  defaultColor: string;
  headerIcons: readonly [string, string, string];
  emojis: readonly string[];
  createTitleKey: string;
  editTitleKey: string;
  namePlaceholderKey: string;
  recurringLabelKey: string;
  memberLabelKey: string;
  showScheduleCards: boolean;
}

export const PILLAR_FORM_CONFIG: Record<FormPillar, PillarFormConfig> = {
  income: {
    defaultIcon: '💵',
    defaultColor: '#16A34A',
    headerIcons: ['💵', '💰', '🏦'],
    emojis: ['💵', '💰', '🏦', '💼', '🎁', '📈', '🧾', '🤝'],
    createTitleKey: 'incomeCreateTitle',
    editTitleKey: 'incomeEditTitle',
    namePlaceholderKey: 'incomeNamePlaceholder',
    recurringLabelKey: 'incomeRecurringLabel',
    memberLabelKey: 'incomeMemberLabel',
    showScheduleCards: true
  },
  fixed_charge: {
    defaultIcon: '💡',
    defaultColor: '#4F46E5',
    headerIcons: ['🏠', '🚗', '📱'],
    emojis: ['🏠', '⚡', '💧', '📱', '🚗', '🍿', '🛡️', '💡', '🔥', '💳', '🎓', '🏋️'],
    createTitleKey: 'fixedChargeCreateTitle',
    editTitleKey: 'fixedChargeEditTitle',
    namePlaceholderKey: 'fixedChargeNamePlaceholder',
    recurringLabelKey: 'fixedChargeRecurringLabel',
    memberLabelKey: 'fixedChargeMemberLabel',
    showScheduleCards: true
  },
  variable_envelope: {
    defaultIcon: '🛒',
    defaultColor: '#16A34A',
    headerIcons: ['🛒', '🍽️', '🛍️'],
    emojis: ['🛒', '🍽️', '🛍️', '⛽', '🎉', '🐶', '💅', '🏥', '🎁', '☕', '🚌', '🖤'],
    createTitleKey: 'envelopeCreateTitle',
    editTitleKey: 'envelopeEditTitle',
    namePlaceholderKey: 'envelopeNamePlaceholder',
    recurringLabelKey: '',
    memberLabelKey: 'envelopeMemberLabel',
    showScheduleCards: false
  }
};

export interface CreationFormPreset {
  name: string;
  icon: string;
  color: string;
  isRecurring?: boolean;
}
```

---

## `frontend/src/features/budget/export/ExportActionsCard.tsx`

```tsx
import { Download, FileSpreadsheet, FileText, ShieldCheck, Upload } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../../../components/ui/Card';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';

type ExportKind = 'csv' | 'pdf' | 'annualPdf' | 'json';

export interface ExportActionsCardProps {
  variant?: 'card' | 'embedded';
  title?: string;
  subtitle?: string;
  onExportCsv?: () => Promise<string | void> | string | void;
  onExportPdf?: () => Promise<string | void> | string | void;
  onExportAnnualPdf?: () => Promise<string | void> | string | void;
  onExportJson?: () => Promise<string | void> | string | void;
  onImportJson?: () => void;
}

/**
 * Carte sobre regroupant les actions d'export CSV (Excel), Bilan PDF mensuel/annuel
 * et Sauvegarde complète JSON, compatible modes clair et sombre.
 */
export function ExportActionsCard({
  variant = 'card',
  title,
  subtitle,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  onExportJson,
  onImportJson
}: ExportActionsCardProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const resolvedTitle = title ?? t('exportDefaultTitle');
  const resolvedSubtitle = subtitle ?? t('exportDefaultSubtitle');
  const [busyKind, setBusyKind] = useState<ExportKind | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!onExportCsv && !onExportPdf && !onExportAnnualPdf && !onExportJson && !onImportJson) {
    return null;
  }

  const handleRun = async (
    kind: ExportKind,
    defaultSuccessLabel: string,
    handler?: () => Promise<string | void> | string | void
  ) => {
    if (!handler || busyKind !== null) return;
    setBusyKind(kind);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const filename = await handler();
      setStatusMessage(
        typeof filename === 'string' && filename
          ? t('exportFileDownloaded', { filename })
          : defaultSuccessLabel
      );
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, t('exportErrorFallback')));
    } finally {
      setBusyKind(null);
    }
  };

  const hasReports = Boolean(onExportCsv || onExportPdf || onExportAnnualPdf);
  const hasBackup = Boolean(onExportJson || onImportJson);

  const content = (
    <div className="space-y-3.5">
      <div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">{resolvedTitle}</h3>
        </div>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{resolvedSubtitle}</p>
      </div>

      {hasReports ? (
        <div className="space-y-2">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {t('exportReportsHeading')}
          </p>
        {onExportCsv ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('csv', t('exportCsvReady'), onExportCsv);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <FileSpreadsheet
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'csv' ? t('exportCsvBusy') : t('exportCsvButton')}
              </span>
            </span>
          </button>
        ) : null}

        {onExportPdf ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('pdf', t('exportPdfReady'), onExportPdf);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <FileText
                className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'pdf' ? t('exportPdfBusy') : t('exportPdfButton')}
              </span>
            </span>
          </button>
        ) : null}

        {onExportAnnualPdf ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('annualPdf', t('exportAnnualPdfReady'), onExportAnnualPdf);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <FileText
                className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'annualPdf' ? t('exportAnnualPdfBusy') : t('exportAnnualPdfButton')}
              </span>
            </span>
          </button>
        ) : null}
        </div>
      ) : null}

      {hasBackup ? (
        <div className="space-y-2">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {t('exportBackupHeading')}
          </p>
          {onExportJson ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('json', t('exportJsonReady'), onExportJson);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <Download
                className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'json' ? t('exportJsonBusy') : t('exportJsonButton')}
              </span>
            </span>
          </button>
        ) : null}

        {onImportJson ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={onImportJson}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <Upload
                className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                aria-hidden="true"
              />
              <span>{t('exportImportJsonButton')}</span>
            </span>
          </button>
        ) : null}
        </div>
      ) : null}

      {statusMessage ? (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          {statusMessage}
        </p>
      ) : null}

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );

  if (variant === 'embedded') {
    return (
      <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        {content}
      </div>
    );
  }

  return <Card>{content}</Card>;
}
```

---

## `frontend/src/features/budget/export/JsonImportSheet.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, CheckCircle2, FileJson, Upload } from 'lucide-react';
import { type ChangeEvent, useEffect, useState } from 'react';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';
import {
  importJsonBackupCreateNew,
  importJsonBackupReplaceExisting,
  previewJsonBackupImport,
  type JsonImportPreview,
  type JsonImportResponse
} from '../../../services/export.service';
import type { BudgetSpace } from '../../../types/budget.types';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 Mo

export interface JsonImportSheetProps {
  isOpen: boolean;
  onClose: () => void;
  activeBudget?: BudgetSpace | null;
  canReplaceActiveBudget?: boolean;
  onBudgetRestored?: (budget: BudgetSpace) => void;
}

type ImportStep = 'select' | 'preview' | 'success';
type ImportMode = 'create_new' | 'replace_existing';

/**
 * Tiroir guidé Mobile-First en 3 étapes pour restaurer une sauvegarde JSON Eparnio
 * (création d'un nouvel espace ou remplacement sécurisé de l'espace actif).
 */
export function JsonImportSheet({
  isOpen,
  onClose,
  activeBudget = null,
  canReplaceActiveBudget = false,
  onBudgetRestored
}: JsonImportSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [step, setStep] = useState<ImportStep>('select');
  const [rawBackup, setRawBackup] = useState<unknown>(null);
  const [fileName, setFileName] = useState<string>('');
  const [preview, setPreview] = useState<JsonImportPreview | null>(null);
  const [mode, setMode] = useState<ImportMode>('create_new');
  const [customName, setCustomName] = useState<string>('');
  const [replaceConfirmed, setReplaceConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [importResult, setImportResult] = useState<JsonImportResponse | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep('select');
    setRawBackup(null);
    setFileName('');
    setPreview(null);
    setMode('create_new');
    setCustomName('');
    setReplaceConfirmed(false);
    setIsLoading(false);
    setErrorMessage(null);
    setImportResult(null);
  }, [isOpen]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMessage(t('jsonImportMaxSizeError'));
      return;
    }

    setIsLoading(true);
    try {
      const text = await file.text();
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        setErrorMessage(t('jsonImportInvalidJsonError'));
        return;
      }

      if (
        !parsed ||
        typeof parsed !== 'object' ||
        Array.isArray(parsed) ||
        !('schemaVersion' in parsed)
      ) {
        setErrorMessage(t('jsonImportMissingSchemaError'));
        return;
      }

      const previewData = await previewJsonBackupImport(parsed);
      setRawBackup(parsed);
      setFileName(file.name);
      setPreview(previewData);
      setCustomName(t('jsonImportRestoredSuffix', { name: previewData.budgetName }));
      setStep('preview');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('jsonImportReadError')));
    } finally {
      setIsLoading(false);
      event.target.value = '';
    }
  };

  const handleConfirmImport = async () => {
    if (!rawBackup || isLoading) return;
    if (mode === 'replace_existing' && (!activeBudget || !replaceConfirmed)) {
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    try {
      const result =
        mode === 'replace_existing' && activeBudget
          ? await importJsonBackupReplaceExisting(
              activeBudget.id,
              rawBackup,
              customName.trim() || undefined
            )
          : await importJsonBackupCreateNew(rawBackup, customName.trim() || undefined);

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['budgets'] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({ queryKey: ['net-worth'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);

      setImportResult(result);
      setStep('success');
      onBudgetRestored?.(result.budget);
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('jsonImportRestoreError')));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('jsonImportTitle')}
    >
      <div className="space-y-4 pb-2">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {step === 'select'
            ? t('jsonImportStep1')
            : step === 'preview'
              ? t('jsonImportStep2')
              : t('jsonImportStep3')}
        </p>
        {step === 'select' ? (
          <div className="space-y-3">
            <label
              htmlFor="eparnio-json-backup-input"
              className="flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-5 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-blue-500 dark:hover:bg-slate-800"
            >
              <Upload
                className="h-7 w-7 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isLoading ? t('jsonImportAnalyzing') : t('jsonImportChooseFile')}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t('jsonImportFileHint')}
              </span>
              <input
                id="eparnio-json-backup-input"
                type="file"
                accept="application/json,.json"
                disabled={isLoading}
                onChange={(e) => {
                  void handleFileChange(e);
                }}
                className="sr-only"
              />
            </label>
          </div>
        ) : null}

        {step === 'preview' && preview ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="flex items-center gap-2">
                <FileJson
                  className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                  {preview.budgetName}
                </p>
                <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                  v{preview.schemaVersion}
                </span>
              </div>
              {fileName ? (
                <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                  {t('jsonImportFileLabel', { fileName })}
                </p>
              ) : null}

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-white px-2.5 py-2 dark:bg-slate-900/70">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t('jsonImportStatMonths')}
                  </span>
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    {preview.periodsCount}
                  </p>
                </div>
                <div className="rounded-xl bg-white px-2.5 py-2 dark:bg-slate-900/70">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t('jsonImportStatEnvelopes')}
                  </span>
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    {preview.envelopesCount}
                  </p>
                </div>
                <div className="rounded-xl bg-white px-2.5 py-2 dark:bg-slate-900/70">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t('jsonImportStatTransactions')}
                  </span>
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    {preview.transactionsCount}
                  </p>
                </div>
                <div className="rounded-xl bg-white px-2.5 py-2 dark:bg-slate-900/70">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t('jsonImportStatSavingsNetWorth')}
                  </span>
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    {preview.goalsCount} · {preview.assetsCount}
                  </p>
                </div>
              </div>

              {preview.warnings.length > 0 ? (
                <ul className="mt-2.5 space-y-1 text-xs text-amber-700 dark:text-amber-300">
                  {preview.warnings.map((w) => (
                    <li key={w}>• {w}</li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="json-import-custom-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('jsonImportCustomNameLabel')}
              </label>
              <input
                id="json-import-custom-name"
                type="text"
                maxLength={80}
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder={t('jsonImportRestoredSuffix', { name: preview.budgetName })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="space-y-2" role="radiogroup" aria-label={t('jsonImportModeAria')}>
              <button
                type="button"
                role="radio"
                aria-checked={mode === 'create_new'}
                onClick={() => {
                  setMode('create_new');
                  setReplaceConfirmed(false);
                }}
                className={`flex w-full flex-col rounded-2xl border p-3 text-left transition-colors ${
                  mode === 'create_new'
                    ? 'border-blue-500 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t('jsonImportModeCreateTitle')}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                    {t('jsonImportRecommendedBadge')}
                  </span>
                </div>
                <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t('jsonImportModeCreateDesc')}
                </span>
              </button>

              {canReplaceActiveBudget && activeBudget ? (
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'replace_existing'}
                  onClick={() => setMode('replace_existing')}
                  className={`flex w-full flex-col rounded-2xl border p-3 text-left transition-colors ${
                    mode === 'replace_existing'
                      ? 'border-red-500 bg-red-50/70 dark:border-red-400 dark:bg-red-950/40'
                      : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t('jsonImportModeReplaceTitle', { name: activeBudget.name })}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {t('jsonImportModeReplaceDesc')}
                  </span>
                </button>
              ) : null}
            </div>

            {mode === 'replace_existing' && activeBudget ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-3 dark:border-red-900/70 dark:bg-red-950/50">
                <div className="flex items-start gap-2">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-medium text-red-800 dark:text-red-200">
                    {t('jsonImportReplaceWarning', { name: activeBudget.name })}
                  </p>
                </div>
                <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-xs font-semibold text-red-900 dark:text-red-100">
                  <input
                    type="checkbox"
                    checked={replaceConfirmed}
                    onChange={(e) => setReplaceConfirmed(e.target.checked)}
                    className="h-4 w-4 rounded border-red-400 text-red-600 focus:ring-red-500"
                  />
                  <span>{t('jsonImportReplaceConfirmCheckbox')}</span>
                </label>
              </div>
            ) : null}

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                disabled={isLoading}
                onClick={() => setStep('select')}
                className="flex-1"
              >
                {t('jsonImportChangeFileButton')}
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={
                  isLoading || (mode === 'replace_existing' && !replaceConfirmed)
                }
                onClick={() => {
                  void handleConfirmImport();
                }}
                className="flex-1"
              >
                {isLoading ? t('jsonImportRestoring') : t('jsonImportRestoreNowButton')}
              </Button>
            </div>
          </div>
        ) : null}

        {step === 'success' && importResult ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
              <CheckCircle2
                className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-50">
                {t('jsonImportSuccessTitle')}
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {t('jsonImportSuccessDesc', {
                  name: importResult.budget.name,
                  periods: importResult.summary.periodsCount,
                  envelopes: importResult.summary.envelopesCount,
                  transactions: importResult.summary.transactionsCount
                })}
              </p>
            </div>
            <Button type="button" variant="primary" onClick={onClose} className="w-full">
              {t('jsonImportGoToBudgetButton')}
            </Button>
          </div>
        ) : null}

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300"
          >
            {errorMessage}
          </p>
        ) : null}
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/fixed-charges/FixedChargesBulkCheckSheet.tsx`

```tsx
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';

export interface FixedChargesBulkCheckSheetProps {
  isOpen: boolean;
  onClose: () => void;
  dueUnpaidItems: EnvelopeItem[];
  selectedBulkIds: string[];
  selectedBulkTotal: number;
  activeBalance?: number;
  isBulkSubmitting: boolean;
  onToggleSelectId: (id: string) => void;
  onConfirm: () => void;
}

export function FixedChargesBulkCheckSheet({
  isOpen,
  onClose,
  dueUnpaidItems,
  selectedBulkIds,
  selectedBulkTotal,
  activeBalance,
  isBulkSubmitting,
  onToggleSelectId,
  onConfirm
}: FixedChargesBulkCheckSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Pointer les charges échues">
      <div className="space-y-4">
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Sélectionnez les charges fixes déjà prélevées sur votre compte pour mettre à jour votre
          solde estimé en 1 tap.
        </p>

        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {dueUnpaidItems.map((item) => {
            const checked = selectedBulkIds.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleSelectId(item.id)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
                  {formatCurrency(item.allocatedAmount)}
                </span>
              </label>
            );
          })}
        </div>

        {activeBalance !== undefined && (
          <div className="rounded-2xl bg-slate-50 p-3 text-xs dark:bg-slate-800/70">
            <p className="font-semibold text-slate-600 dark:text-slate-300">
              Solde estimé en compte
            </p>
            <p className="mt-1 font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(activeBalance)} → {formatCurrency(activeBalance - selectedBulkTotal)}
            </p>
          </div>
        )}

        <div className="flex gap-2">
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
            Annuler
          </Button>
          <Button
            type="button"
            className="flex-1"
            disabled={selectedBulkIds.length === 0 || isBulkSubmitting}
            onClick={onConfirm}
          >
            {isBulkSubmitting ? 'Pointage…' : `Confirmer (${selectedBulkIds.length})`}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/fixed-charges/FixedChargesEmptyState.tsx`

```tsx
import { Plus } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyStateIllustration } from '../../../components/ui/EmptyStateIllustration';
import { useTranslation } from '../../../i18n';
import type { FixedChargeQuickPreset } from '../FixedChargesList';

interface FixedChargeEmptyPresetDef {
  key: 'rent' | 'electricity' | 'mobile' | 'internet';
  icon: string;
  color: string;
  isRecurring: boolean;
}

const FIXED_CHARGE_EMPTY_PRESETS: readonly FixedChargeEmptyPresetDef[] = [
  { key: 'rent', icon: '🏠', color: '#8B5CF6', isRecurring: true },
  { key: 'electricity', icon: '⚡', color: '#F59E0B', isRecurring: true },
  { key: 'mobile', icon: '📱', color: '#3B82F6', isRecurring: true },
  { key: 'internet', icon: '🌐', color: '#06B6D4', isRecurring: true }
];

export interface FixedChargesEmptyStateProps {
  onAddFixedCharge: () => void;
  onAddFixedChargePreset?: (preset: FixedChargeQuickPreset) => void;
}

export function FixedChargesEmptyState({
  onAddFixedCharge,
  onAddFixedChargePreset
}: FixedChargesEmptyStateProps) {
  const { t: tCommon } = useTranslation('common');

  return (
    <Card className="text-center">
      <EmptyStateIllustration variant="fixed_charges" className="mx-auto mb-2 h-24 w-28" />
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
        Aucune dépense fixe enregistrée sur cette période.
      </p>
      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
        Ajoutez votre loyer, vos factures, abonnements ou mensualités de crédit.
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {FIXED_CHARGE_EMPTY_PRESETS.map((preset) => {
          const presetName = tCommon(`fixedChargePresets.${preset.key}`);
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() =>
                onAddFixedChargePreset
                  ? onAddFixedChargePreset({
                      name: presetName,
                      icon: preset.icon,
                      color: preset.color,
                      isRecurring: preset.isRecurring
                    })
                  : onAddFixedCharge()
              }
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:bg-violet-950/50"
            >
              <span aria-hidden="true">{preset.icon}</span>
              <span>{presetName}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4">
        <Button type="button" variant="primary" onClick={onAddFixedCharge}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Saisir ma première dépense fixe
        </Button>
      </div>
    </Card>
  );
}
```

---

## `frontend/src/features/budget/fixed-charges/FixedChargesScheduleView.tsx`

```tsx
import { useMemo } from 'react';
import { Card } from '../../../components/ui/Card';
import { CheckableListCard } from '../../../components/ui/CheckableListCard';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency, formatFullDate, toDateInputValue } from '../../../utils/format';

export interface FixedChargesScheduleViewProps {
  sortedItems: EnvelopeItem[];
  searchQuery: string;
  paidCount: number;
  includePaidInSchedule: boolean;
  onToggleIncludePaid: () => void;
  onShowPaid: () => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
}

export function FixedChargesScheduleView({
  sortedItems,
  searchQuery,
  paidCount,
  includePaidInSchedule,
  onToggleIncludePaid,
  onShowPaid,
  onEditFixedCharge,
  onTogglePaid
}: FixedChargesScheduleViewProps) {
  const scheduleGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const candidates = sortedItems
      .filter((item) => {
        if (!includePaidInSchedule && item.isPaid) return false;
        if (query && !item.name.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => {
        const diff = new Date(a.date).getTime() - new Date(b.date).getTime();
        return diff !== 0 ? diff : a.order - b.order;
      });

    const grouped = new Map<string, { dateKey: string; items: EnvelopeItem[]; subtotal: number }>();
    for (const item of candidates) {
      const dateKey = toDateInputValue(item.date);
      const existing = grouped.get(dateKey);
      if (existing) {
        existing.items.push(item);
        existing.subtotal = Math.round((existing.subtotal + item.allocatedAmount) * 100) / 100;
      } else {
        grouped.set(dateKey, {
          dateKey,
          items: [item],
          subtotal: Math.round(item.allocatedAmount * 100) / 100
        });
      }
    }

    return Array.from(grouped.values());
  }, [includePaidInSchedule, searchQuery, sortedItems]);

  const scheduleTotal = useMemo(
    () =>
      Math.round(
        scheduleGroups.reduce((acc, group) => acc + group.subtotal, 0) * 100
      ) / 100,
    [scheduleGroups]
  );

  const scheduleItemsCount = useMemo(
    () => scheduleGroups.reduce((acc, group) => acc + group.items.length, 0),
    [scheduleGroups]
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {includePaidInSchedule ? 'Toutes les échéances' : 'Prélèvements à venir'} ({scheduleItemsCount})
          </p>
          <p className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(scheduleTotal)}
          </p>
        </div>
        {paidCount > 0 && (
          <button
            type="button"
            aria-pressed={includePaidInSchedule}
            onClick={onToggleIncludePaid}
            className={`inline-flex min-h-11 items-center rounded-xl border px-3 text-xs font-semibold transition-colors ${
              includePaidInSchedule
                ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-300'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            Inclure payées ({paidCount})
          </button>
        )}
      </div>

      {scheduleGroups.length === 0 ? (
        <Card className="space-y-2.5 text-center">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Aucun prélèvement à venir sur ce cycle.
          </p>
          {paidCount > 0 && !includePaidInSchedule ? (
            <button
              type="button"
              onClick={onShowPaid}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-50 px-4 text-xs font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/60"
            >
              Afficher les charges déjà payées ({paidCount})
            </button>
          ) : null}
        </Card>
      ) : (
        <div className="space-y-4">
          {scheduleGroups.map((group) => (
            <div key={group.dateKey} className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-violet-600 dark:bg-violet-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {formatFullDate(`${group.dateKey}T12:00:00.000Z`)}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    ({group.items.length}{' '}
                    {group.items.length > 1 ? 'prélèvements' : 'prélèvement'})
                  </span>
                </div>
                <span className="text-xs font-bold tabular-nums text-slate-800 dark:text-slate-100">
                  {formatCurrency(group.subtotal)}
                </span>
              </div>

              <div className="space-y-2 border-l-2 border-violet-200 pl-3 dark:border-violet-800/70">
                {group.items.map((item) => (
                  <CheckableListCard
                    key={item.id}
                    item={item}
                    isManageMode={false}
                    onEdit={onEditFixedCharge}
                    onTogglePaid={onTogglePaid}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/fixed-charges/FixedChargesSummaryCard.tsx`

```tsx
import { Card } from '../../../components/ui/Card';
import { RingGauge } from '../../../components/ui/RingGauge';
import { useTranslation } from '../../../i18n';
import type { BudgetPeriodSummary } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';

export type ChargeFilter = 'all' | 'upcoming' | 'paid';

export interface FixedChargesSummaryCardProps {
  summary: BudgetPeriodSummary;
  activeBalance?: number;
  paidTotal: number;
  upcomingTotal: number;
  isBreakdownOpen: boolean;
  onToggleBreakdown: () => void;
  filter: ChargeFilter;
  onFilterChange: (filter: ChargeFilter) => void;
}

export function FixedChargesSummaryCard({
  summary,
  activeBalance,
  paidTotal,
  upcomingTotal,
  isBreakdownOpen,
  onToggleBreakdown,
  filter,
  onFilterChange
}: FixedChargesSummaryCardProps) {
  const { t } = useTranslation('budget');

  return (
    <Card>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-500">{t('fixedCharges.total')}</p>
          <p className="mt-0.5 text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(summary.plannedFixedCharges)}
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleBreakdown}
          aria-expanded={isBreakdownOpen}
          className="inline-flex min-h-11 items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/50"
        >
          <span>{isBreakdownOpen ? t('fixedCharges.hide') : t('fixedCharges.showAll')}</span>
        </button>
      </div>

      {isBreakdownOpen && (
        <div className="mb-4 space-y-2.5 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white p-2.5 shadow-sm dark:bg-slate-900">
              <p className="text-slate-500 dark:text-slate-400">{t('fixedCharges.paid')}</p>
              <p className="mt-0.5 font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {formatCurrency(paidTotal)}
              </p>
            </div>
            <div className="rounded-xl bg-white p-2.5 shadow-sm dark:bg-slate-900">
              <p className="text-slate-500 dark:text-slate-400">
                {t('fixedCharges.remainingToPay')}
              </p>
              <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(upcomingTotal)}
              </p>
            </div>
          </div>
          <div className="flex gap-1.5" role="group" aria-label={t('fixedCharges.filterAria')}>
            {(
              [
                { id: 'all', label: 'Toutes' },
                { id: 'upcoming', label: 'À venir' },
                { id: 'paid', label: 'Payées' }
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={filter === option.id}
                onClick={() => onFilterChange(option.id)}
                className={`min-h-11 flex-1 rounded-xl px-2 text-xs font-semibold transition-colors ${
                  filter === option.id
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <RingGauge
        value={summary.remainingToLive}
        max={Math.max(summary.plannedIncome, Math.abs(summary.remainingToLive), 1)}
        label="Reste à dépenser"
      />

      {typeof activeBalance === 'number' && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-800/70">
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-50">
              Solde estimé en compte
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Payées : {formatCurrency(paidTotal)} · À venir : {formatCurrency(upcomingTotal)}
            </p>
          </div>
          <span
            className={`shrink-0 text-sm font-bold tabular-nums ${
              activeBalance < 0
                ? 'text-red-600 dark:text-red-400'
                : 'text-blue-700 dark:text-blue-300'
            }`}
          >
            {formatCurrency(activeBalance)}
          </span>
        </div>
      )}
    </Card>
  );
}
```

---

## `frontend/src/features/budget/patrimoine/AssetHistoryView.tsx`

```tsx
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Calendar,
  Check,
  Search,
  SlidersHorizontal,
  Trash2,
  X
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from '../../../i18n';
import type { AssetAccountDTO, AssetOperationDTO } from '../../../services/netWorth.service';
import { formatCurrency } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';

type OperationFilter = 'all' | 'in' | 'out' | 'transfer';
type DateRangePreset = 'all' | 'this_month' | '3_months' | 'this_year' | 'custom';

function getDateBounds(
  preset: DateRangePreset,
  customFrom: string,
  customTo: string
): { startMs: number | null; endMs: number | null } {
  const now = new Date();
  if (preset === 'all') return { startMs: null, endMs: null };
  if (preset === 'this_month') {
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
    return { startMs: start.getTime(), endMs: end.getTime() };
  }
  if (preset === '3_months') {
    const start = new Date(now.getFullYear(), now.getMonth() - 2, 1, 0, 0, 0, 0);
    return { startMs: start.getTime(), endMs: null };
  }
  if (preset === 'this_year') {
    const start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
    const end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
    return { startMs: start.getTime(), endMs: end.getTime() };
  }
  const startMs = customFrom ? new Date(`${customFrom}T00:00:00`).getTime() : null;
  const endMs = customTo ? new Date(`${customTo}T23:59:59.999`).getTime() : null;
  return {
    startMs: startMs !== null && !Number.isNaN(startMs) ? startMs : null,
    endMs: endMs !== null && !Number.isNaN(endMs) ? endMs : null
  };
}

export interface AssetHistoryViewProps {
  account: AssetAccountDTO;
  isDeleting?: boolean;
  onBack: () => void;
  onDeleteOperation: (assetId: string, operationId: string) => void;
}

function isIncomingOp(type: AssetOperationDTO['type']): boolean {
  return type === 'add' || type === 'transfer_in';
}

function isTransferOp(type: AssetOperationDTO['type']): boolean {
  return type === 'transfer_in' || type === 'transfer_out';
}

function getOpVisuals(type: AssetOperationDTO['type']) {
  switch (type) {
    case 'add':
      return {
        Icon: ArrowDownLeft,
        badgeClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
        amountClass: 'text-emerald-600 dark:text-emerald-400',
        prefix: '+'
      };
    case 'withdraw':
      return {
        Icon: ArrowUpRight,
        badgeClass: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400',
        amountClass: 'text-rose-600 dark:text-rose-400',
        prefix: '−'
      };
    case 'transfer_in':
      return {
        Icon: ArrowLeftRight,
        badgeClass: 'bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400',
        amountClass: 'text-emerald-600 dark:text-emerald-400',
        prefix: '+'
      };
    case 'transfer_out':
      return {
        Icon: ArrowLeftRight,
        badgeClass: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400',
        amountClass: 'text-rose-600 dark:text-rose-400',
        prefix: '−'
      };
    case 'set':
    default:
      return {
        Icon: SlidersHorizontal,
        badgeClass: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
        amountClass: 'text-amber-600 dark:text-amber-400',
        prefix: '='
      };
  }
}

/**
 * Mini courbe sparkline SVG de l'évolution du solde sur les opérations récentes.
 */
function BalanceSparkline({
  operations,
  color
}: {
  operations: AssetOperationDTO[];
  color: string;
}) {
  const points = useMemo(() => {
    if (operations.length < 2) return null;
    const chronological = [...operations]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-24);

    const values = chronological.map((op) => op.balanceAfter);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const width = 260;
    const height = 44;
    const padY = 5;

    const coords = values.map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const y = height - padY - ((val - min) / range) * (height - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const linePath = `M ${coords.join(' L ')}`;
    const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;
    return { linePath, areaPath, width, height };
  }, [operations]);

  if (!points) return null;

  const gradientId = `spark-${color.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <div className="mt-3 overflow-hidden rounded-xl bg-slate-50/70 px-2 pt-2 dark:bg-slate-800/40">
      <svg
        viewBox={`0 0 ${points.width} ${points.height}`}
        className="h-11 w-full overflow-visible"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>
        <path d={points.areaPath} fill={`url(#${gradientId})`} />
        <path
          d={points.linePath}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Vue plein écran redesignée de l'historique d'un compte patrimoine.
 */
export function AssetHistoryView({
  account,
  isDeleting = false,
  onBack,
  onDeleteOperation
}: AssetHistoryViewProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const locale = isEn ? 'en-US' : 'fr-FR';

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<OperationFilter>('all');
  const [datePreset, setDatePreset] = useState<DateRangePreset>('all');
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const operations = useMemo(() => account.operations ?? [], [account.operations]);

  const dateFilteredOperations = useMemo(() => {
    const { startMs, endMs } = getDateBounds(datePreset, customFrom, customTo);
    if (startMs === null && endMs === null) return operations;
    return operations.filter((op) => {
      const ts = new Date(op.date).getTime();
      if (startMs !== null && ts < startMs) return false;
      if (endMs !== null && ts > endMs) return false;
      return true;
    });
  }, [operations, datePreset, customFrom, customTo]);

  const counts = useMemo(() => {
    let incoming = 0;
    let outgoing = 0;
    let transfers = 0;
    for (const op of dateFilteredOperations) {
      if (isIncomingOp(op.type)) incoming += 1;
      else if (op.type === 'withdraw' || op.type === 'transfer_out') outgoing += 1;
      if (isTransferOp(op.type)) transfers += 1;
    }
    return { all: dateFilteredOperations.length, in: incoming, out: outgoing, transfer: transfers };
  }, [dateFilteredOperations]);

  const filteredOperations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dateFilteredOperations.filter((op) => {
      if (filter === 'in' && !isIncomingOp(op.type)) return false;
      if (filter === 'out' && op.type !== 'withdraw' && op.type !== 'transfer_out') return false;
      if (filter === 'transfer' && !isTransferOp(op.type)) return false;
      if (q) {
        const matchLabel = op.label.toLowerCase().includes(q);
        const matchCounterparty = (op.counterpartyName ?? '').toLowerCase().includes(q);
        if (!matchLabel && !matchCounterparty) return false;
      }
      return true;
    });
  }, [dateFilteredOperations, filter, search]);

  const totals = useMemo(() => {
    let totalIn = 0;
    let totalOut = 0;
    for (const op of filteredOperations) {
      if (isIncomingOp(op.type)) totalIn += op.amount;
      else if (op.type === 'withdraw' || op.type === 'transfer_out') totalOut += op.amount;
    }
    return {
      totalIn: Math.round(totalIn * 100) / 100,
      totalOut: Math.round(totalOut * 100) / 100
    };
  }, [filteredOperations]);

  const groupedByMonth = useMemo(() => {
    const groups: Array<{ key: string; label: string; items: AssetOperationDTO[] }> = [];
    const map = new Map<string, AssetOperationDTO[]>();

    for (const op of filteredOperations) {
      const date = new Date(op.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const existing = map.get(key);
      if (existing) {
        existing.push(op);
      } else {
        const list = [op];
        map.set(key, list);
        const rawLabel = date.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
        const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
        groups.push({ key, label, items: list });
      }
    }
    return groups;
  }, [filteredOperations, locale]);

  const filterPills: Array<{ key: OperationFilter; label: string; count: number }> = [
    { key: 'all', label: isEn ? 'All' : 'Tout', count: counts.all },
    { key: 'in', label: isEn ? 'Inflows' : 'Entrées', count: counts.in },
    { key: 'out', label: isEn ? 'Outflows' : 'Sorties', count: counts.out },
    { key: 'transfer', label: isEn ? 'Transfers' : 'Virements', count: counts.transfer }
  ];

  const datePresets: Array<{ key: DateRangePreset; label: string }> = [
    { key: 'all', label: isEn ? 'All dates' : 'Toutes dates' },
    { key: 'this_month', label: isEn ? 'This month' : 'Ce mois' },
    { key: '3_months', label: isEn ? '3 months' : '3 mois' },
    { key: 'this_year', label: isEn ? 'This year' : 'Cette année' },
    { key: 'custom', label: isEn ? 'Custom' : 'Plage' }
  ];

  const accentColor = account.color || '#7C3AED';
  const hasActiveFilters =
    search.trim().length > 0 || filter !== 'all' || datePreset !== 'all';

  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col bg-eparnio-bg text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      {/* Header fixe */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 bg-eparnio-bg/85 px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md dark:bg-slate-950/85">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onBack();
          }}
          aria-label={t('patrimoineBackAria')}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <h1 className="flex min-w-0 items-center gap-2 truncate px-2 text-base font-bold text-slate-900 dark:text-slate-50">
          <span aria-hidden="true" className="text-lg">
            {account.icon}
          </span>
          <span className="truncate">{account.name}</span>
        </h1>

        <div className="h-11 w-11 shrink-0" aria-hidden="true" />
      </header>

      {/* Contenu scrollable */}
      <div className="flex-1 overflow-y-auto px-4 pb-8 pt-2">
        {/* Carte Hero Solde + Sparkline + Entrées/Sorties */}
        <section className="rounded-3xl border border-slate-100/80 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {isEn ? 'Current balance' : 'Solde actuel'}
              </p>
              <p className="privacy-amount mt-0.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(account.currentBalance)}
              </p>
            </div>
            <span
              className="inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums"
              style={{
                backgroundColor: `${accentColor}1A`,
                color: accentColor
              }}
            >
              {operations.length}{' '}
              {isEn
                ? operations.length <= 1
                  ? 'operation'
                  : 'operations'
                : operations.length <= 1
                  ? 'opération'
                  : 'opérations'}
            </span>
          </div>

          <BalanceSparkline operations={dateFilteredOperations} color={accentColor} />

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl bg-emerald-50/70 px-3 py-2 dark:bg-emerald-950/30">
              <p className="text-[11px] font-medium text-emerald-700/80 dark:text-emerald-300/80">
                {isEn ? 'Inflows' : 'Entrées'}
              </p>
              <p className="privacy-amount mt-0.5 text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                +{formatCurrency(totals.totalIn)}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/70 px-3 py-2 dark:bg-rose-950/30">
              <p className="text-[11px] font-medium text-rose-700/80 dark:text-rose-300/80">
                {isEn ? 'Outflows' : 'Sorties'}
              </p>
              <p className="privacy-amount mt-0.5 text-sm font-bold tabular-nums text-rose-700 dark:text-rose-300">
                −{formatCurrency(totals.totalOut)}
              </p>
            </div>
          </div>
        </section>

        {/* Recherche + Pilules de filtre */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('patrimoineHistorySearchPlaceholder')}
              className="w-full bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={isEn ? 'Clear search' : 'Effacer la recherche'}
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Filtre par plage de dates */}
          <div className="space-y-2">
            <div
              role="group"
              aria-label={isEn ? 'Date range' : 'Plage de dates'}
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
            >
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              {datePresets.map((preset) => {
                const isActive = datePreset === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      triggerHaptic('light');
                      setDatePreset(preset.key);
                    }}
                    className={`inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#7C3AED] text-white shadow-sm dark:bg-violet-500 dark:text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {datePreset === 'custom' ? (
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-100 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <label className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    {isEn ? 'From' : 'Du'}
                  </span>
                  <input
                    type="date"
                    value={customFrom}
                    max={customTo || undefined}
                    onChange={(e) => setCustomFrom(e.target.value)}
                    className="min-h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-900 outline-none focus:border-[#7C3AED] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    {isEn ? 'To' : 'Au'}
                  </span>
                  <input
                    type="date"
                    value={customTo}
                    min={customFrom || undefined}
                    onChange={(e) => setCustomTo(e.target.value)}
                    className="min-h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-900 outline-none focus:border-[#7C3AED] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </label>
              </div>
            ) : null}
          </div>

          <div
            role="group"
            aria-label={isEn ? 'Filter operations' : 'Filtrer les opérations'}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {filterPills.map((pill) => {
              const isActive = filter === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    triggerHaptic('light');
                    setFilter(pill.key);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-sm'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                  }`}
                >
                  <span>{pill.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Liste groupée par mois */}
        <div className="mt-4 space-y-4">
          {groupedByMonth.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-5 py-8 text-center dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {hasActiveFilters
                  ? isEn
                    ? 'No matching operations'
                    : 'Aucune opération correspondante'
                  : isEn
                    ? 'No operations recorded yet'
                    : 'Aucune opération enregistrée'}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {hasActiveFilters
                  ? isEn
                    ? 'Try adjusting your search or filter.'
                    : 'Essaie de modifier ta recherche ou ton filtre.'
                  : isEn
                    ? 'Deposits, withdrawals and transfers will appear here.'
                    : 'Tes dépôts, retraits et virements apparaîtront ici.'}
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setFilter('all');
                    setDatePreset('all');
                    setCustomFrom('');
                    setCustomTo('');
                  }}
                  className="mt-3 inline-flex items-center rounded-full bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#7C3AED] transition-colors hover:bg-violet-100 dark:bg-violet-950/50 dark:text-violet-300"
                >
                  {isEn ? 'Reset filters' : 'Réinitialiser les filtres'}
                </button>
              ) : null}
            </div>
          ) : (
            groupedByMonth.map((group) => (
              <section key={group.key} className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {group.label}
                  </h2>
                  <span className="text-[11px] font-semibold tabular-nums text-slate-400">
                    {group.items.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {group.items.map((op) => {
                    const { Icon, badgeClass, amountClass, prefix } = getOpVisuals(op.type);
                    const isConfirming = Boolean(op.id) && confirmDeleteId === op.id;

                    return (
                      <div
                        key={op.id || op.date}
                        className="flex items-center gap-3 rounded-2xl border border-slate-100/70 bg-white p-3.5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900"
                      >
                        <div
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${badgeClass}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {op.label}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                            <span>
                              {new Date(op.date).toLocaleDateString(locale, {
                                day: 'numeric',
                                month: 'short'
                              })}
                            </span>
                            {op.counterpartyName ? (
                              <span className="max-w-[140px] truncate rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {op.counterpartyName}
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <div className="text-right">
                            <p
                              className={`privacy-amount text-sm font-bold tabular-nums ${amountClass}`}
                            >
                              {prefix}
                              {formatCurrency(op.amount)}
                            </p>
                            <p className="privacy-amount text-[11px] tabular-nums text-slate-400">
                              {t('patrimoineBalanceDisplay', {
                                amount: op.balanceAfter.toFixed(2)
                              })}
                            </p>
                          </div>

                          {op.id ? (
                            isConfirming ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={isDeleting}
                                  aria-label={t('patrimoineDeleteOpAria', { label: op.label })}
                                  onClick={() => {
                                    triggerHaptic('warning');
                                    setConfirmDeleteId(null);
                                    onDeleteOperation(account.id, op.id);
                                  }}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm transition-transform active:scale-95 disabled:opacity-50"
                                >
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  aria-label={isEn ? 'Cancel' : 'Annuler'}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                                >
                                  <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={isDeleting}
                                aria-label={t('patrimoineDeleteOpAria', { label: op.label })}
                                onClick={() => {
                                  triggerHaptic('light');
                                  setConfirmDeleteId(op.id);
                                }}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            )
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/patrimoine/BudgetPatrimoineView.tsx`

```tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { History, Landmark, Pencil, Plus, Settings } from 'lucide-react';
import { AssetHistoryView } from './AssetHistoryView';
import { PatrimoineNetWorthChart } from './PatrimoineNetWorthChart';
import { useEffect, useRef, useState } from 'react';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { DropdownSelect } from '../../../components/ui/DropdownSelect';
import { NumericKeypad } from '../../../components/ui/NumericKeypad';
import { useTranslation } from '../../../i18n';
import {
  createAssetAccount,
  deleteAssetAccount,
  deleteAssetOperation,
  fetchBudgetNetWorth,
  recordAssetOperation,
  updateAssetAccount,
  type AssetAccountDTO,
  type AssetCategory,
} from '../../../services/netWorth.service';
import type { SavingsGoalItem } from '../../../types/budget.types';
import { triggerHaptic } from '../../../utils/haptics';

interface BudgetPatrimoineViewProps {
  budgetId: string;
  activePeriodId?: string;
  goals?: SavingsGoalItem[];
  addAccountTrigger?: number;
}

const CATEGORY_OPTION_KEYS: Array<{ key: AssetCategory; labelKey: string; icon: string }> = [
  { key: 'cash', labelKey: 'patrimoineCategoryCash', icon: '🏦' },
  { key: 'investment', labelKey: 'patrimoineCategoryInvestment', icon: '📈' },
  { key: 'real_estate', labelKey: 'patrimoineCategoryRealEstate', icon: '🏠' },
  { key: 'crypto', labelKey: 'patrimoineCategoryCrypto', icon: '₿' },
  { key: 'liability', labelKey: 'patrimoineCategoryLiability', icon: '💳' },
];

export function BudgetPatrimoineView({
  budgetId,
  activePeriodId,
  goals = [],
  addAccountTrigger = 0,
}: BudgetPatrimoineViewProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [editingAccount, setEditingAccount] = useState<AssetAccountDTO | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<AssetCategory | 'all'>('all');
  const [fullHistoryAccount, setFullHistoryAccount] = useState<AssetAccountDTO | null>(null);
  const [editMode, setEditMode] = useState<'add' | 'withdraw' | 'set'>('add');
  const [sheetTab, setSheetTab] = useState<'operation' | 'settings'>('operation');
  const [opLabel, setOpLabel] = useState('');
  const [counterpartyType, setCounterpartyType] = useState<
    'external' | 'asset' | 'savings_goal' | 'budget_period'
  >('external');
  const [counterpartyId, setCounterpartyId] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [amountInput, setAmountInput] = useState('0');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<AssetCategory>('cash');
  const [sheetError, setSheetError] = useState<string | null>(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const isEn = language?.startsWith('en');

  useEffect(() => {
    setIsConfirmingDelete(false);
  }, [editingAccount?.id, isAddOpen]);

  const lastAddTriggerRef = useRef(addAccountTrigger);

  useEffect(() => {
    if (addAccountTrigger > lastAddTriggerRef.current) {
      setAmountInput('0');
      setSheetError(null);
      setIsAddOpen(true);
    }
    lastAddTriggerRef.current = addAccountTrigger;
  }, [addAccountTrigger]);

  const { data: netWorth, isLoading } = useQuery({
    queryKey: ['net-worth', budgetId],
    queryFn: () => fetchBudgetNetWorth(budgetId),
    enabled: Boolean(budgetId),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const parsed = Number.parseFloat(amountInput.replace(',', '.')) || 0;
      const cat = CATEGORY_OPTION_KEYS.find((c) => c.key === newCategory);
      return createAssetAccount(budgetId, {
        name: newName.trim() || (cat ? t(cat.labelKey) : t('patrimoineDefaultAccountName')),
        category: newCategory,
        icon: cat?.icon || '🏦',
        currentBalance: parsed,
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] });
      setIsAddOpen(false);
      setNewName('');
      setAmountInput('0');
      setSheetError(null);
    },
    onError: (err) => {
      setSheetError(
        err instanceof Error
          ? err.message
          : isEn
            ? 'Unable to save this account.'
            : 'Impossible d’enregistrer ce compte.'
      );
    },
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!editingAccount) return;
      const parsed = Number.parseFloat(amountInput.replace(',', '.')) || 0;
      const trimmedName = newName.trim();
      if (
        (trimmedName && trimmedName !== editingAccount.name) ||
        newCategory !== editingAccount.category
      ) {
        const cat = CATEGORY_OPTION_KEYS.find((c) => c.key === newCategory);
        await updateAssetAccount(budgetId, editingAccount.id, {
          name: trimmedName || editingAccount.name,
          category: newCategory,
          ...(cat ? { icon: cat.icon } : {}),
        });
      }
      if (parsed > 0 || editMode === 'set') {
        await recordAssetOperation(budgetId, editingAccount.id, {
          mode: editMode,
          amount: parsed,
          label: opLabel.trim() || undefined,
          counterpartyType,
          counterpartyId: counterpartyId || undefined,
          periodId: counterpartyType === 'budget_period' ? activePeriodId : undefined,
        });
      }
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
      ]);
      setEditingAccount(null);
      setOpLabel('');
      setCounterpartyType('external');
      setCounterpartyId('');
      setAmountInput('0');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => {
      if (!editingAccount) return Promise.resolve();
      return deleteAssetAccount(budgetId, editingAccount.id);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] });
      setIsConfirmingDelete(false);
      setEditingAccount(null);
      setNewName('');
      setAmountInput('0');
    },
  });

  const deleteOpMutation = useMutation({
    mutationFn: ({ assetId, operationId }: { assetId: string; operationId: string }) =>
      deleteAssetOperation(budgetId, assetId, operationId),
    onSuccess: async (updatedAsset) => {
      setFullHistoryAccount(updatedAsset);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
      ]);
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-36 rounded-2xl bg-white dark:bg-slate-800 animate-pulse" />
        <div className="h-48 rounded-2xl bg-white dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  if (!netWorth) return null;

  return (
    <div className="space-y-4">
      {/* Carte Hero Patrimoine Net */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Landmark className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('patrimoineTitle')}
          </h3>
        </div>

        <p
          className={`text-3xl font-bold tabular-nums ${
            netWorth.netWorth >= 0
              ? 'text-slate-900 dark:text-slate-100'
              : 'text-red-500 dark:text-red-400'
          }`}
        >
          {netWorth.netWorth.toLocaleString('fr-FR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{' '}
          €
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/30">
            <p className="text-emerald-700 dark:text-emerald-300">{t('patrimoineAssets')}</p>
            <p className="font-bold tabular-nums text-emerald-700 dark:text-emerald-200">
              {netWorth.totalAssets.toLocaleString('fr-FR')} €
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-900/30">
            <p className="text-red-700 dark:text-red-300">{t('patrimoineLiabilities')}</p>
            <p className="font-bold tabular-nums text-red-700 dark:text-red-200">
              {netWorth.totalLiabilities.toLocaleString('fr-FR')} €
            </p>
          </div>
        </div>
      </div>

      {/* Courbe d'évolution */}
      <PatrimoineNetWorthChart
        history={netWorth.history}
        title={t('patrimoineEvolutionTitle')}
        seriesLabel={t('patrimoineNetWorthSeries')}
      />

      {/* Filtre par catégorie */}
      <DropdownSelect
        label={t('patrimoineFilterCategoryLabel')}
        value={categoryFilter}
        onChange={(v) => setCategoryFilter(v as AssetCategory | 'all')}
        options={[
          { value: 'all', label: t('patrimoineAllCategories'), icon: '📋' },
          ...CATEGORY_OPTION_KEYS.map((c) => ({
            value: c.key,
            label: t(c.labelKey),
            icon: c.icon,
          })),
        ]}
      />

      {/* Liste des comptes */}
      {netWorth.accounts.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-sm p-6 text-center space-y-3">
          <p className="text-3xl">🏦</p>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('patrimoineEmptyTitle')}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('patrimoineEmptyDesc')}
          </p>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setAmountInput('0');
              setIsAddOpen(true);
            }}
            className="px-4 py-2.5 rounded-2xl bg-violet-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            {t('patrimoineAddFirstAccount')}
          </button>
        </div>
      ) : (
      <div className="space-y-2.5">
        {netWorth.accounts
          .filter((acc) => categoryFilter === 'all' || acc.category === categoryFilter)
          .map((acc) => {
            const catItem = CATEGORY_OPTION_KEYS.find((c) => c.key === acc.category);
            const catLabel = catItem ? t(catItem.labelKey) : acc.category;
            return (
          <button
            key={acc.id}
            type="button"
            aria-label={t('patrimoineEditAccountAria', { name: acc.name })}
            onClick={() => {
              triggerHaptic('light');
              setEditingAccount(acc);
              setSheetTab('operation');
              setEditMode('add');
              setNewName(acc.name);
              setNewCategory(acc.category);
              setAmountInput('0');
            }}
            className="w-full text-left bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-sm p-3.5 flex items-center justify-between gap-3 active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-lg shrink-0">
                {acc.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {acc.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {catLabel}
                  {acc.linkedGoals.length > 0 && (
                    <span className="text-violet-600 dark:text-violet-400">
                      {' '}
                      {t('patrimoineLinkedGoals', {
                        goals: acc.linkedGoals.map((g) => g.name).join(', '),
                      })}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`text-sm font-bold tabular-nums ${
                  acc.category === 'liability'
                    ? 'text-red-500 dark:text-red-400'
                    : 'text-slate-900 dark:text-slate-100'
                }`}
              >
                {acc.category === 'liability' ? '-' : ''}
                {acc.currentBalance.toLocaleString('fr-FR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{' '}
                €
              </span>
              <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center">
                <Pencil className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
            );
          })}
      </div>
      )}

      {/* BottomSheet Ajout / Mise à jour */}
      <BottomSheet
        isOpen={isAddOpen || Boolean(editingAccount)}
        onClose={() => {
          setIsAddOpen(false);
          setEditingAccount(null);
          setSheetError(null);
        }}
        title={editingAccount ? editingAccount.name : t('patrimoineNewAccountTitle')}
        errorMessage={sheetError}
        headerActions={
          editingAccount ? (
            <>
              <button
                type="button"
                aria-label={t('patrimoineViewHistoryAria')}
                onClick={() => {
                  triggerHaptic('light');
                  setFullHistoryAccount(editingAccount);
                  setEditingAccount(null);
                }}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <History className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label={t('patrimoineAccountSettingsAria')}
                onClick={() => {
                  triggerHaptic('light');
                  setSheetTab((prev) => (prev === 'settings' ? 'operation' : 'settings'));
                }}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition-colors ${
                  sheetTab === 'settings'
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Settings className="h-5 w-5" />
              </button>
            </>
          ) : undefined
        }
        footer={
          <div className="space-y-2">
            <button
              type="button"
              disabled={createMutation.isPending || updateMutation.isPending}
              onClick={() => {
                setSheetError(null);
                const parsed = Number.parseFloat(amountInput.replace(',', '.'));
                if (!editingAccount) {
                  if (!newName.trim()) {
                    setSheetError(
                      isEn ? 'Please enter an account name.' : 'Veuillez saisir un nom de compte.'
                    );
                    return;
                  }
                  if (Number.isNaN(parsed) || parsed < 0) {
                    setSheetError(
                      isEn
                        ? 'Please enter a valid balance (≥ 0 €).'
                        : 'Veuillez saisir un solde valide (≥ 0 €).'
                    );
                    return;
                  }
                  triggerHaptic('success');
                  createMutation.mutate();
                  return;
                }
                if (sheetTab === 'settings' && !newName.trim()) {
                  setSheetError(
                    isEn ? 'Please enter an account name.' : 'Veuillez saisir un nom de compte.'
                  );
                  return;
                }
                if (sheetTab === 'operation') {
                  if (Number.isNaN(parsed) || parsed < 0) {
                    setSheetError(
                      isEn
                        ? 'Please enter a valid amount (≥ 0 €).'
                        : 'Veuillez saisir un montant valide (≥ 0 €).'
                    );
                    return;
                  }
                  if (editMode !== 'set' && parsed <= 0) {
                    setSheetError(
                      isEn
                        ? 'Please enter an amount greater than 0 €.'
                        : 'Veuillez saisir un montant supérieur à 0 €.'
                    );
                    return;
                  }
                }
                triggerHaptic('success');
                updateMutation.mutate();
              }}
              className="w-full py-3.5 rounded-2xl bg-[#1D7DFA] text-white font-semibold text-sm"
            >
              {t('patrimoineSave')}
            </button>

            {editingAccount && (
              !isConfirmingDelete ? (
                <button
                  type="button"
                  disabled={deleteMutation.isPending}
                  onClick={() => {
                    triggerHaptic('warning');
                    setIsConfirmingDelete(true);
                  }}
                  className="w-full py-2.5 rounded-2xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold text-xs"
                >
                  {t('patrimoineDeleteAccount')}
                </button>
              ) : (
                <div className="space-y-1.5">
                  <p className="text-center text-[11px] font-medium text-red-600 dark:text-red-400">
                    {isEn
                      ? `Delete “${editingAccount.name}” permanently?`
                      : `Supprimer définitivement « ${editingAccount.name} » ?`}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={deleteMutation.isPending}
                      onClick={() => setIsConfirmingDelete(false)}
                      className="flex-1 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs"
                    >
                      {isEn ? 'Cancel' : 'Annuler'}
                    </button>
                    <button
                      type="button"
                      disabled={deleteMutation.isPending}
                      onClick={() => {
                        triggerHaptic('warning');
                        deleteMutation.mutate();
                      }}
                      className="flex-1 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold text-xs"
                    >
                      {deleteMutation.isPending
                        ? t('patrimoineDeleting')
                        : isEn
                          ? 'Confirm'
                          : 'Confirmer'}
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        }
      >
        <div className="space-y-3">

            {(!editingAccount || sheetTab === 'operation') && (
              <p className="text-center text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {amountInput} €
              </p>
            )}

            {editingAccount && sheetTab === 'operation' && (
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-1.5 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-2xl">
                  {(
                    [
                      { key: 'add', label: t('patrimoineModeAdd'), activeClass: 'bg-emerald-500 text-white shadow-sm' },
                      { key: 'withdraw', label: t('patrimoineModeWithdraw'), activeClass: 'bg-red-500 text-white shadow-sm' },
                      { key: 'set', label: t('patrimoineModeSet'), activeClass: 'bg-violet-600 text-white shadow-sm' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => {
                        if (editMode !== m.key) triggerHaptic('light');
                        setEditMode(m.key);
                      }}
                      className={`py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        editMode === m.key
                          ? m.activeClass
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-center text-slate-500 dark:text-slate-400 tabular-nums">
                  {t('patrimoineNewBalancePrefix')}{' '}
                  <strong>
                    {(editMode === 'add'
                      ? editingAccount.currentBalance +
                        (Number.parseFloat(amountInput.replace(',', '.')) || 0)
                      : editMode === 'withdraw'
                        ? Math.max(
                            0,
                            editingAccount.currentBalance -
                              (Number.parseFloat(amountInput.replace(',', '.')) || 0)
                          )
                        : Number.parseFloat(amountInput.replace(',', '.')) || 0
                    ).toLocaleString('fr-FR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    €
                  </strong>
                </p>
              </div>
            )}

            <div className="space-y-3">
              {editingAccount ? (
                sheetTab === 'settings' ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder={t('patrimoineAccountNamePlaceholder')}
                      className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-eparnio-violet focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                    />
                    <DropdownSelect
                      label={t('patrimoineCategoryLabel')}
                      value={newCategory}
                      onChange={(v) => setNewCategory(v as AssetCategory)}
                      options={CATEGORY_OPTION_KEYS.map((c) => ({
                        value: c.key,
                        label: t(c.labelKey),
                        icon: c.icon,
                      }))}
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={opLabel}
                      onChange={(e) => setOpLabel(e.target.value)}
                      placeholder={t('patrimoineOpLabelPlaceholder')}
                      className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-eparnio-violet focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                    />
                      {editMode !== 'set' && (
                        <div className="space-y-2">
                          <DropdownSelect
                            label={
                              editMode === 'add'
                                ? t('patrimoineSourceLabel')
                                : t('patrimoineDestinationLabel')
                            }
                            value={counterpartyType}
                            onChange={(v) => {
                              setCounterpartyType(
                                v as
                                  | 'external'
                                  | 'asset'
                                  | 'savings_goal'
                                  | 'budget_period'
                              );
                              setCounterpartyId('');
                            }}
                            options={[
                              { value: 'external', label: t('patrimoineCounterpartyExternal'), icon: '🌐' },
                              { value: 'asset', label: t('patrimoineCounterpartyAsset'), icon: '🏦' },
                              ...(goals.length > 0
                                ? [{ value: 'savings_goal', label: t('patrimoineCounterpartySavingsGoal'), icon: '🐷' }]
                                : []),
                              ...(activePeriodId
                                ? [
                                    {
                                      value: 'budget_period',
                                      label:
                                        editMode === 'add'
                                          ? t('patrimoineCounterpartyBudgetRemaining')
                                          : t('patrimoineCounterpartyBudgetMonth'),
                                      icon: '📅',
                                    },
                                  ]
                                : []),
                            ]}
                          />

                          {counterpartyType === 'asset' && (
                            <DropdownSelect
                              label={t('patrimoineCounterpartyAccountLabel')}
                              emptyOptionLabel={t('patrimoineCounterpartyAccountEmpty')}
                              value={counterpartyId}
                              onChange={setCounterpartyId}
                              options={netWorth.accounts
                                .filter((a) => a.id !== editingAccount.id)
                                .map((a) => ({
                                  value: a.id,
                                  label: a.name,
                                  icon: a.icon,
                                  sublabel: `${a.currentBalance.toFixed(0)} €`,
                                }))}
                            />
                          )}

                          {counterpartyType === 'savings_goal' && (
                            <DropdownSelect
                              label={t('patrimoineCounterpartyGoalLabel')}
                              emptyOptionLabel={t('patrimoineCounterpartyGoalEmpty')}
                              value={counterpartyId}
                              onChange={setCounterpartyId}
                              options={goals.map((g) => ({
                                value: g.id,
                                label: g.name,
                                icon: g.icon,
                                sublabel: `${g.currentAmount.toFixed(0)} €`,
                              }))}
                            />
                          )}
                        </div>
                      )}
                    </div>
                )
              ) : (
                <>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={t('patrimoineNewAccountPlaceholder')}
                    className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-eparnio-violet focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                  />
                  <DropdownSelect
                    label={t('patrimoineCategoryLabel')}
                    value={newCategory}
                    onChange={(v) => setNewCategory(v as AssetCategory)}
                    options={CATEGORY_OPTION_KEYS.map((c) => ({
                      value: c.key,
                      label: t(c.labelKey),
                      icon: c.icon,
                    }))}
                  />
                </>
              )}
            </div>

            <NumericKeypad value={amountInput} onChange={setAmountInput} />
        </div>
      </BottomSheet>

      {/* Page plein écran Historique complet */}
      {fullHistoryAccount && (
        <AssetHistoryView
          account={fullHistoryAccount}
          isDeleting={deleteOpMutation.isPending}
          onBack={() => setFullHistoryAccount(null)}
          onDeleteOperation={(assetId, operationId) => {
            deleteOpMutation.mutate({ assetId, operationId });
          }}
        />
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/recurrence.ts`

```ts
import type { EnvelopeItem, RecurrenceFrequency } from '../../types/budget.types';
import { formatShortDate } from '../../utils/format';

export const RECURRENCE_FREQUENCY_OPTIONS: readonly {
  value: RecurrenceFrequency;
  label: string;
  cardTitle: string;
}[] = [
  { value: 'monthly', label: 'Mensuel', cardTitle: 'Ajouter chaque mois' },
  { value: 'quarterly', label: 'Trimestriel', cardTitle: 'Ajouter tous les 3 mois' },
  { value: 'semiannual', label: 'Semestriel', cardTitle: 'Ajouter tous les 6 mois' },
  { value: 'yearly', label: 'Annuel', cardTitle: 'Ajouter chaque année' }
] as const;

export function getRecurrenceFrequencyLabel(frequency?: RecurrenceFrequency): string {
  const match = RECURRENCE_FREQUENCY_OPTIONS.find((item) => item.value === frequency);
  return match?.label ?? 'Mensuel';
}

/**
 * Retourne les badges discrets décrivant la fréquence et l'éventuelle fin de récurrence d'un poste.
 */
export function getRecurrenceBadges(
  item: Pick<
    EnvelopeItem,
    'isRecurring' | 'recurrenceFrequency' | 'recurrenceEndDate' | 'recurrenceRemainingCount'
  >
): string[] {
  if (!item.isRecurring) {
    return [];
  }

  const badges: string[] = [];
  if (item.recurrenceFrequency && item.recurrenceFrequency !== 'monthly') {
    badges.push(getRecurrenceFrequencyLabel(item.recurrenceFrequency));
  }

  if (typeof item.recurrenceRemainingCount === 'number' && item.recurrenceRemainingCount >= 1) {
    badges.push(
      item.recurrenceRemainingCount === 1
        ? '1 mensualité restante'
        : `${item.recurrenceRemainingCount} mensualités restantes`
    );
  } else if (item.recurrenceEndDate) {
    badges.push(`Jusqu’au ${formatShortDate(item.recurrenceEndDate)}`);
  }

  return badges;
}
```

---

## `frontend/src/features/budget/rules/PayeeRuleCard.tsx`

```tsx
import { ArrowDown, ArrowUp, Pencil, Trash2 } from 'lucide-react';
import type { PayeeRule } from '../../../utils/applyPayeeRules';
import { formatCurrency } from '../../../utils/format';

export function formatAmountRuleBadge(rule: PayeeRule, isEn: boolean): string | null {
  const cond = rule.amountCondition ?? 'any';
  if (cond === 'any') return null;
  if (cond === 'exact' && rule.amountMin !== undefined) {
    return `= ${formatCurrency(rule.amountMin)}`;
  }
  if (cond === 'min' && rule.amountMin !== undefined) {
    return `≥ ${formatCurrency(rule.amountMin)}`;
  }
  if (cond === 'max' && rule.amountMax !== undefined) {
    return `≤ ${formatCurrency(rule.amountMax)}`;
  }
  if (cond === 'between' && rule.amountMin !== undefined && rule.amountMax !== undefined) {
    return isEn
      ? `${formatCurrency(rule.amountMin)} – ${formatCurrency(rule.amountMax)}`
      : `${formatCurrency(rule.amountMin)} à ${formatCurrency(rule.amountMax)}`;
  }
  return null;
}

export interface PayeeRuleCardProps {
  rule: PayeeRule;
  isEn: boolean;
  isMatchedInTester: boolean;
  canReorder: boolean;
  isFirst: boolean;
  isLast: boolean;
  isBusy: boolean;
  findEnvelopeIcon: (envelopeName: string) => string;
  onToggleActive: (rule: PayeeRule) => void;
  onEdit: (rule: PayeeRule) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: (ruleId: string) => void;
}

export function PayeeRuleCard({
  rule,
  isEn,
  isMatchedInTester,
  canReorder,
  isFirst,
  isLast,
  isBusy,
  findEnvelopeIcon,
  onToggleActive,
  onEdit,
  onMoveUp,
  onMoveDown,
  onDelete
}: PayeeRuleCardProps) {
  const amountBadge = formatAmountRuleBadge(rule, isEn);

  return (
    <li
      className={`rounded-2xl border p-3 transition-colors ${
        isMatchedInTester
          ? 'border-emerald-400 bg-emerald-50/60 dark:border-emerald-600 dark:bg-emerald-950/30'
          : rule.isActive
            ? 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900'
            : 'border-slate-200/60 bg-slate-50/60 opacity-60 dark:border-slate-800/60 dark:bg-slate-900/40'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1.5">
          {/* Ligne SI */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              {isEn ? 'IF' : 'SI'}
            </span>
            {rule.pattern ? (
              <span className="rounded-lg bg-violet-50 px-2 py-0.5 font-semibold text-violet-800 dark:bg-violet-950/50 dark:text-violet-200">
                « {rule.pattern} »
              </span>
            ) : null}
            {amountBadge ? (
              <span className="rounded-lg bg-blue-50 px-2 py-0.5 font-bold tabular-nums text-blue-700 dark:bg-blue-950/50 dark:text-blue-200">
                {amountBadge}
              </span>
            ) : null}
            {rule.transactionType !== 'all' ? (
              <span className="rounded-lg bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {rule.transactionType === 'income'
                  ? isEn
                    ? 'Income'
                    : 'Revenu'
                  : isEn
                    ? 'Expense'
                    : 'Dépense'}
              </span>
            ) : null}
          </div>

          {/* Ligne ALORS */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              {isEn ? 'THEN' : 'ALORS'}
            </span>
            {rule.targetEnvelopeName ? (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                <span aria-hidden="true">{findEnvelopeIcon(rule.targetEnvelopeName)}</span>
                {rule.targetEnvelopeName}
              </span>
            ) : null}
            {rule.renameLabel ? (
              <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                → {rule.renameLabel}
              </span>
            ) : null}
            {rule.addTags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
            {rule.autoExcludeFromImport ? (
              <span className="rounded-lg bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">
                {isEn ? 'Excluded' : 'Exclu import'}
              </span>
            ) : null}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            role="switch"
            aria-checked={rule.isActive}
            aria-label={isEn ? 'Toggle rule' : 'Activer ou désactiver la règle'}
            onClick={() => onToggleActive(rule)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              rule.isActive ? 'bg-[#7C3AED]' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                rule.isActive ? 'translate-x-4.5' : 'translate-x-1'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onEdit(rule)}
            aria-label={isEn ? 'Edit rule' : 'Modifier la règle'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-violet-600 dark:hover:bg-slate-800"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {canReorder ? (
            <>
              <button
                type="button"
                disabled={isFirst || isBusy}
                onClick={onMoveUp}
                aria-label={isEn ? 'Move up' : 'Monter'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={isLast || isBusy}
                onClick={onMoveDown}
                aria-label={isEn ? 'Move down' : 'Descendre'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => onDelete(rule.id)}
            aria-label={isEn ? 'Delete rule' : 'Supprimer la règle'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
}
```

---

## `frontend/src/features/budget/rules/PayeeRulesSheet.tsx`

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Search
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';
import {
  createPayeeRule,
  deletePayeeRule,
  fetchPayeeRules,
  reorderPayeeRules,
  updatePayeeRule
} from '../../../services/payeeRule.service';
import {
  applyPayeeRules,
  type EnvelopeMatchCandidate,
  type PayeeAmountCondition,
  type PayeeMatchType,
  type PayeeRule,
  type PayeeRuleTransactionType
} from '../../../utils/applyPayeeRules';

export interface PayeeRulesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  availableEnvelopes?: EnvelopeMatchCandidate[];
}

import { PayeeRuleCard } from './PayeeRuleCard';
import { PayeeRuleTester } from './PayeeRuleTester';

/**
 * Hub Mobile-First de gestion des Règles d'Auto-Catégorisation (Payee Rules) :
 * cartes SI → ALORS, critères libellé + montant + type, édition en place,
 * options avancées repliées et testeur en direct (libellé + montant).
 */
export function PayeeRulesSheet({
  isOpen,
  onClose,
  budgetId,
  availableEnvelopes = []
}: PayeeRulesSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const queryClient = useQueryClient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Formulaire : Bloc 1 (Quand ?)
  const [pattern, setPattern] = useState('');
  const [matchType, setMatchType] = useState<PayeeMatchType>('contains');
  const [transactionType, setTransactionType] = useState<PayeeRuleTransactionType>('all');
  const [amountCondition, setAmountCondition] = useState<PayeeAmountCondition>('any');
  const [amountMinInput, setAmountMinInput] = useState('');
  const [amountMaxInput, setAmountMaxInput] = useState('');

  // Formulaire : Bloc 2 (Alors faire…)
  const [targetEnvelopeName, setTargetEnvelopeName] = useState('');
  const [renameLabel, setRenameLabel] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [autoExcludeFromImport, setAutoExcludeFromImport] = useState(false);

  // Recherche & Testeur en direct
  const [searchQuery, setSearchQuery] = useState('');
  const [testLabel, setTestLabel] = useState('');
  const [testAmountInput, setTestAmountInput] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const rulesQuery = useQuery({
    queryKey: ['payee-rules', budgetId],
    queryFn: () => fetchPayeeRules(budgetId!),
    enabled: isOpen && Boolean(budgetId)
  });

  const rules = rulesQuery.data ?? [];

  const filteredRules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rules;
    return rules.filter(
      (r) =>
        r.pattern.toLowerCase().includes(q) ||
        (r.targetEnvelopeName ?? '').toLowerCase().includes(q) ||
        (r.renameLabel ?? '').toLowerCase().includes(q) ||
        r.addTags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [rules, searchQuery]);

  const parsedTestAmount = useMemo(() => {
    const cleaned = testAmountInput.replace(',', '.').trim();
    if (!cleaned) return undefined;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : undefined;
  }, [testAmountInput]);

  const testResult = useMemo(() => {
    if (!testLabel.trim() && parsedTestAmount === undefined) return null;
    return applyPayeeRules(testLabel, 'expense', rules, availableEnvelopes, parsedTestAmount);
  }, [testLabel, parsedTestAmount, rules, availableEnvelopes]);

  const resetForm = () => {
    setEditingRuleId(null);
    setPattern('');
    setMatchType('contains');
    setTransactionType('all');
    setAmountCondition('any');
    setAmountMinInput('');
    setAmountMaxInput('');
    setTargetEnvelopeName('');
    setRenameLabel('');
    setTagsInput('');
    setAutoExcludeFromImport(false);
    setShowAdvanced(false);
    setErrorMessage(null);
  };

  const openCreateForm = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEditForm = (rule: PayeeRule) => {
    setEditingRuleId(rule.id);
    setPattern(rule.pattern ?? '');
    setMatchType(rule.matchType ?? 'contains');
    setTransactionType(rule.transactionType ?? 'all');
    setAmountCondition(rule.amountCondition ?? 'any');
    setAmountMinInput(rule.amountMin !== undefined ? String(rule.amountMin) : '');
    setAmountMaxInput(rule.amountMax !== undefined ? String(rule.amountMax) : '');
    setTargetEnvelopeName(rule.targetEnvelopeName ?? '');
    setRenameLabel(rule.renameLabel ?? '');
    setTagsInput((rule.addTags ?? []).join(', '));
    setAutoExcludeFromImport(Boolean(rule.autoExcludeFromImport));
    setShowAdvanced(
      Boolean(rule.renameLabel) || (rule.addTags?.length ?? 0) > 0 || Boolean(rule.autoExcludeFromImport)
    );
    setErrorMessage(null);
    setIsFormOpen(true);
  };

  const handleSave = async () => {
    if (!budgetId) return;

    const trimmedPattern = pattern.trim();
    if (!trimmedPattern && amountCondition === 'any') {
      setErrorMessage(
        isEn
          ? 'Enter a label pattern or choose an amount condition.'
          : 'Saisis un libellé ou choisis une condition sur le montant.'
      );
      return;
    }

    const parseNum = (raw: string): number | undefined => {
      const cleaned = raw.replace(',', '.').trim();
      if (!cleaned) return undefined;
      const n = Number(cleaned);
      return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : undefined;
    };

    const parsedMin = parseNum(amountMinInput);
    const parsedMax = parseNum(amountMaxInput);

    if ((amountCondition === 'exact' || amountCondition === 'min') && parsedMin === undefined) {
      setErrorMessage(
        isEn ? 'Please enter a valid amount.' : 'Veuillez saisir un montant valide.'
      );
      return;
    }
    if (amountCondition === 'max' && parsedMax === undefined) {
      setErrorMessage(
        isEn ? 'Please enter a valid maximum amount.' : 'Veuillez saisir un montant maximum valide.'
      );
      return;
    }
    if (
      amountCondition === 'between' &&
      (parsedMin === undefined || parsedMax === undefined || parsedMin > parsedMax)
    ) {
      setErrorMessage(
        isEn
          ? 'Please enter a valid min/max range (min ≤ max).'
          : 'Veuillez saisir une fourchette valide (min ≤ max).'
      );
      return;
    }

    const addTags = tagsInput
      .split(/[\s,;]+/)
      .map((tag) => tag.replace(/^#+/, '').trim())
      .filter(Boolean);

    if (
      !targetEnvelopeName.trim() &&
      !renameLabel.trim() &&
      addTags.length === 0 &&
      !autoExcludeFromImport
    ) {
      setErrorMessage(
        isEn
          ? 'Choose at least one action (envelope, rename, tag, or exclude).'
          : 'Choisis au moins une action (enveloppe, renommage, tag ou exclusion).'
      );
      return;
    }

    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (editingRuleId) {
        await updatePayeeRule(budgetId, editingRuleId, {
          pattern: trimmedPattern,
          matchType,
          transactionType,
          amountCondition,
          amountMin:
            amountCondition === 'exact' || amountCondition === 'min' || amountCondition === 'between'
              ? (parsedMin ?? null)
              : null,
          amountMax:
            amountCondition === 'max' || amountCondition === 'between'
              ? (parsedMax ?? null)
              : null,
          targetEnvelopeName: targetEnvelopeName.trim() || null,
          renameLabel: renameLabel.trim() || null,
          addTags,
          autoExcludeFromImport
        });
      } else {
        await createPayeeRule(budgetId, {
          pattern: trimmedPattern,
          matchType,
          transactionType,
          amountCondition,
          ...(amountCondition === 'exact' || amountCondition === 'min' || amountCondition === 'between'
            ? { amountMin: parsedMin }
            : {}),
          ...(amountCondition === 'max' || amountCondition === 'between'
            ? { amountMax: parsedMax }
            : {}),
          ...(targetEnvelopeName.trim() ? { targetEnvelopeName: targetEnvelopeName.trim() } : {}),
          ...(renameLabel.trim() ? { renameLabel: renameLabel.trim() } : {}),
          addTags,
          autoExcludeFromImport
        });
      }
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
      resetForm();
      setIsFormOpen(false);
    } catch (err) {
      setErrorMessage(
        getApiErrorMessage(
          err,
          editingRuleId ? t('payeeRulesUpdateError') : t('payeeRulesCreateError')
        )
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleToggleActive = async (rule: PayeeRule) => {
    if (!budgetId) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await updatePayeeRule(budgetId, rule.id, { isActive: !rule.isActive });
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesUpdateError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async (ruleId: string) => {
    if (!budgetId) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await deletePayeeRule(budgetId, ruleId);
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesDeleteError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    if (!budgetId) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= rules.length) return;
    const reordered = [...rules];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);

    setIsBusy(true);
    try {
      await reorderPayeeRules(
        budgetId,
        reordered.map((r) => r.id)
      );
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesReorderError')));
    } finally {
      setIsBusy(false);
    }
  };

  const findEnvelopeIcon = (name?: string) => {
    if (!name) return '✉️';
    const match = availableEnvelopes.find(
      (e) => e.name.toLowerCase() === name.toLowerCase()
    );
    return match?.icon ?? '✉️';
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('payeeRulesTitle')}>
      <div className="space-y-4 pb-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('payeeRulesIntro')}</p>

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {errorMessage}
          </p>
        ) : null}

        {/* Formulaire en 2 blocs : Quand ? / Alors faire… */}
        {isFormOpen ? (
          <div className="space-y-3 rounded-2xl border border-violet-200 bg-violet-50/40 p-3.5 dark:border-violet-800/60 dark:bg-violet-950/20">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
                {editingRuleId
                  ? isEn
                    ? 'Edit rule'
                    : 'Modifier la règle'
                  : isEn
                    ? 'New rule'
                    : 'Nouvelle règle'}
              </p>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setIsFormOpen(false);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400"
              >
                {isEn ? 'Cancel' : 'Annuler'}
              </button>
            </div>

            {/* BLOC 1 — QUAND ? */}
            <div className="space-y-2.5 rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {isEn ? '1. When (IF)' : '1. Quand (SI)'}
              </p>

              {/* Type de transaction */}
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={isEn ? 'Transaction type' : 'Type de transaction'}>
                {(
                  [
                    { id: 'all', fr: 'Toutes', en: 'All' },
                    { id: 'expense', fr: 'Dépense', en: 'Expense' },
                    { id: 'income', fr: 'Revenu', en: 'Income' }
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={transactionType === item.id}
                    onClick={() => setTransactionType(item.id)}
                    className={`rounded-xl py-1.5 text-xs font-semibold transition-colors ${
                      transactionType === item.id
                        ? 'bg-[#7C3AED] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {isEn ? item.en : item.fr}
                  </button>
                ))}
              </div>

              {/* Libellé (optionnel si montant défini) */}
              <div className="space-y-1.5">
                <input
                  type="text"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Label contains… (optional if amount set)'
                      : 'Libellé (ex. Carrefour, Netflix… optionnel si montant)'
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                {pattern.trim() ? (
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'contains', fr: 'Contient', en: 'Contains' },
                        { id: 'starts_with', fr: 'Commence par', en: 'Starts with' },
                        { id: 'exact', fr: 'Exact', en: 'Exact' }
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMatchType(m.id)}
                        className={`rounded-lg py-1 text-[11px] font-semibold transition-colors ${
                          matchType === m.id
                            ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200'
                            : 'bg-slate-50 text-slate-500 hover:bg-slate-100 dark:bg-slate-800/60 dark:text-slate-400'
                        }`}
                      >
                        {isEn ? m.en : m.fr}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Condition sur le montant */}
              <div className="space-y-1.5">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {isEn ? 'Amount condition' : 'Condition sur le montant'}
                </span>
                <div className="grid grid-cols-5 gap-1">
                  {(
                    [
                      { id: 'any', fr: 'Aucun', en: 'Any' },
                      { id: 'exact', fr: '= Exact', en: '= Exact' },
                      { id: 'min', fr: '≥ Min', en: '≥ Min' },
                      { id: 'max', fr: '≤ Max', en: '≤ Max' },
                      { id: 'between', fr: 'Entre', en: 'Range' }
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={amountCondition === c.id}
                      onClick={() => setAmountCondition(c.id)}
                      className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                        amountCondition === c.id
                          ? 'bg-[#1D7DFA] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {isEn ? c.en : c.fr}
                    </button>
                  ))}
                </div>

                {amountCondition !== 'any' ? (
                  <div className="flex items-center gap-2 pt-0.5">
                    {amountCondition === 'exact' ||
                    amountCondition === 'min' ||
                    amountCondition === 'between' ? (
                      <input
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        min="0"
                        value={amountMinInput}
                        onChange={(e) => setAmountMinInput(e.target.value)}
                        placeholder={
                          amountCondition === 'exact'
                            ? isEn
                              ? 'Amount (€)'
                              : 'Montant (€)'
                            : isEn
                              ? 'Min (€)'
                              : 'Min (€)'
                        }
                        aria-label={isEn ? 'Minimum or exact amount' : 'Montant minimum ou exact'}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    ) : null}
                    {amountCondition === 'between' ? (
                      <span className="text-xs font-semibold text-slate-400">–</span>
                    ) : null}
                    {amountCondition === 'max' || amountCondition === 'between' ? (
                      <input
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        min="0"
                        value={amountMaxInput}
                        onChange={(e) => setAmountMaxInput(e.target.value)}
                        placeholder={isEn ? 'Max (€)' : 'Max (€)'}
                        aria-label={isEn ? 'Maximum amount' : 'Montant maximum'}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>

            {/* BLOC 2 — ALORS FAIRE… */}
            <div className="space-y-2.5 rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {isEn ? '2. Then do (THEN)' : '2. Alors faire (ALORS)'}
              </p>

              {/* Sélecteur visuel d'enveloppe */}
              {availableEnvelopes.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {availableEnvelopes.map((env) => {
                    const isSelected =
                      targetEnvelopeName.toLowerCase() === env.name.toLowerCase();
                    return (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() =>
                          setTargetEnvelopeName(isSelected ? '' : env.name)
                        }
                        className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-violet-500 bg-violet-50 text-violet-800 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span aria-hidden="true">{env.icon ?? '✉️'}</span>
                        <span>{env.name}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <input
                  type="text"
                  value={targetEnvelopeName}
                  onChange={(e) => setTargetEnvelopeName(e.target.value)}
                  placeholder={t('payeeRulesTargetEnvelopePlaceholder')}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              )}

              {/* Options avancées repliées par défaut */}
              <button
                type="button"
                onClick={() => setShowAdvanced((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <span>
                  {isEn
                    ? 'Advanced options (rename, tags, exclude)'
                    : 'Options avancées (renommer, tags, exclure)'}
                </span>
                {showAdvanced ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              {showAdvanced ? (
                <div className="space-y-2 border-t border-slate-100 pt-2 dark:border-slate-800">
                  <input
                    type="text"
                    value={renameLabel}
                    onChange={(e) => setRenameLabel(e.target.value)}
                    placeholder={t('payeeRulesRenamePlaceholder')}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder={t('payeeRulesTagsPlaceholder')}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={autoExcludeFromImport}
                      onChange={(e) => setAutoExcludeFromImport(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                    />
                    <span>{t('payeeRulesAutoExcludeLabel')}</span>
                  </label>
                </div>
              ) : null}
            </div>

            <Button fullWidth disabled={isBusy} onClick={() => void handleSave()}>
              {editingRuleId
                ? isEn
                  ? 'Save changes'
                  : 'Enregistrer les modifications'
                : t('payeeRulesSaveButton')}
            </Button>
          </div>
        ) : (
          <Button fullWidth variant="violet" onClick={openCreateForm}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('payeeRulesNewRuleButton')}
          </Button>
        )}

        {/* Testeur en direct (Libellé + Montant) */}
        {rules.length > 0 ? (
          <PayeeRuleTester
            isEn={Boolean(isEn)}
            t={t}
            testLabel={testLabel}
            testAmountInput={testAmountInput}
            parsedTestAmount={parsedTestAmount}
            testResult={testResult}
            findEnvelopeIcon={findEnvelopeIcon}
            onTestLabelChange={setTestLabel}
            onTestAmountChange={setTestAmountInput}
          />
        ) : null}

        {/* Recherche rapide si >= 3 règles */}
        {rules.length >= 3 ? (
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search rules…' : 'Filtrer les règles…'}
              className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        ) : null}

        {/* Liste des règles en cartes SI → ALORS */}
        {rulesQuery.isLoading ? (
          <p className="py-4 text-center text-xs text-slate-400">{t('payeeRulesLoading')}</p>
        ) : filteredRules.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-200 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {t('payeeRulesEmpty')}
          </p>
        ) : (
          <ul className="space-y-2">
            {filteredRules.map((rule) => {
              const originalIndex = rules.findIndex((r) => r.id === rule.id);
              return (
                <PayeeRuleCard
                  key={rule.id}
                  rule={rule}
                  isEn={isEn}
                  isMatchedInTester={testResult?.matchedRule.id === rule.id}
                  canReorder={!searchQuery.trim() && rules.length > 1}
                  isFirst={originalIndex <= 0}
                  isLast={originalIndex >= rules.length - 1}
                  isBusy={isBusy}
                  findEnvelopeIcon={findEnvelopeIcon}
                  onToggleActive={(r) => void handleToggleActive(r)}
                  onEdit={openEditForm}
                  onMoveUp={() => void handleMove(originalIndex, -1)}
                  onMoveDown={() => void handleMove(originalIndex, 1)}
                  onDelete={(id) => void handleDelete(id)}
                />
              );
            })}
          </ul>
        )}
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/search/QuickActionsSection.tsx`

```tsx
import {
  Award,
  Bell,
  Calendar,
  ChevronRight,
  CreditCard,
  Download,
  EyeOff,
  FileText,
  Layers,
  Lock,
  PieChart,
  PiggyBank,
  Plus,
  Share2,
  Sparkles,
  Upload,
  User,
  Users,
  Wallet
} from 'lucide-react';
import type { QuickPaletteAction, QuickPaletteActionIcon } from './quickActions';

export interface QuickActionsSectionProps {
  heading: string;
  actions: QuickPaletteAction[];
  activeIndex?: number;
  compact?: boolean;
  onSelectAction: (action: QuickPaletteAction) => void;
}

function renderActionIcon(icon: QuickPaletteActionIcon) {
  const cls = 'h-4 w-4';
  switch (icon) {
    case 'plus':
      return <Plus className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'lock':
      return <Lock className={cls} aria-hidden="true" />;
    case 'upload':
      return <Upload className={cls} aria-hidden="true" />;
    case 'download':
      return <Download className={cls} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={cls} aria-hidden="true" />;
    case 'pie-chart':
      return <PieChart className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'credit-card':
      return <CreditCard className={cls} aria-hidden="true" />;
    case 'piggy-bank':
      return <PiggyBank className={cls} aria-hidden="true" />;
    case 'eye-off':
      return <EyeOff className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'bell':
      return <Bell className={cls} aria-hidden="true" />;
    case 'user':
      return <User className={cls} aria-hidden="true" />;
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
  }
}

export function QuickActionsSection({
  heading,
  actions,
  activeIndex = -1,
  compact = false,
  onSelectAction
}: QuickActionsSectionProps) {
  if (actions.length === 0) {
    return null;
  }

  return (
    <div>
      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-slate-400">
        {heading}
      </p>
      <div className={compact ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
        {actions.map((action, index) => {
          const isHighlighted = index === activeIndex;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onSelectAction(action)}
              aria-selected={isHighlighted ? true : undefined}
              className={`flex w-full items-center gap-2.5 rounded-2xl border p-3 text-left shadow-card transition-all active:scale-[0.98] ${
                isHighlighted
                  ? 'border-violet-400 bg-violet-50/80 ring-1 ring-violet-300 dark:border-violet-500 dark:bg-violet-950/50 dark:ring-violet-700'
                  : 'border-slate-100 bg-white hover:border-violet-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-800'
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
                {renderActionIcon(action.icon)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {action.title}
                </span>
                {!compact ? (
                  <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {action.description}
                  </span>
                ) : null}
              </span>
              {!compact ? (
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/search/SearchIdleHub.tsx`

```tsx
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
```

---

## `frontend/src/features/budget/search/SearchResultsList.tsx`

```tsx
import { Copy } from 'lucide-react';
import type { GlobalSearchItem } from '../../../services/search.service';
import { formatCurrency } from '../../../utils/format';
import {
  getMemberLabel,
  highlightMatch,
  type SearchBudgetMember
} from './searchUtils';

export interface SearchResultGroup {
  label: string;
  items: GlobalSearchItem[];
}

export interface SearchResultsListProps {
  groupedResults: SearchResultGroup[];
  query: string;
  isSharedBudget: boolean;
  memberMap: Map<string, SearchBudgetMember>;
  onSelectItem: (item: GlobalSearchItem) => void;
  onDuplicateItem?: (item: GlobalSearchItem) => void;
}

export function SearchResultsList({
  groupedResults,
  query,
  isSharedBudget,
  memberMap,
  onSelectItem,
  onDuplicateItem
}: SearchResultsListProps) {
  return (
    <>
      {groupedResults.map((group) => (
        <section key={group.label} className="space-y-1.5">
          <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {group.label}
          </h3>
          <div className="space-y-1.5">
            {group.items.map((item) => {
              const member = item.memberId ? memberMap.get(item.memberId) : undefined;
              const formattedDate = new Date(item.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              });
              const canDuplicate = item.kind === 'transaction' && Boolean(onDuplicateItem);
              return (
                <div
                  key={`${item.kind}-${item.id}`}
                  className="flex w-full items-center gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-card transition-transform dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left active:scale-[0.99]"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                      style={{ borderColor: item.envelopeColor }}
                      aria-hidden="true"
                    >
                      {item.envelopeIcon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                          {highlightMatch(item.title, query)}
                        </p>
                        {isSharedBudget && member ? (
                          <span
                            className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                            style={{ backgroundColor: member.color }}
                            title={getMemberLabel(member)}
                          >
                            {getMemberLabel(member).charAt(0).toUpperCase()}
                          </span>
                        ) : null}
                      </div>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {item.envelopeName} · {formattedDate}
                      </p>
                      {item.notes ? (
                        <p className="mt-0.5 truncate text-[11px] italic text-slate-400 dark:text-slate-500">
                          « {highlightMatch(item.notes, query)} »
                        </p>
                      ) : null}
                      {item.tags && item.tags.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <span
                      className={`shrink-0 text-sm font-bold tabular-nums ${
                        item.kind === 'income'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {item.kind === 'income' ? '+' : ''}
                      {formatCurrency(item.amount)}
                    </span>
                  </button>
                  {canDuplicate && onDuplicateItem ? (
                    <button
                      type="button"
                      onClick={() => onDuplicateItem(item)}
                      aria-label={`Dupliquer ${item.title}`}
                      title="Dupliquer cette dépense"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-violet-100 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-violet-950/60 dark:hover:text-violet-300"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
```

---

## `frontend/src/features/budget/search/quickActions.ts`

```ts
export type QuickPaletteActionCategory = 'action' | 'tool' | 'export' | 'navigation';

export type QuickPaletteActionIcon =
  | 'plus'
  | 'sparkles'
  | 'lock'
  | 'upload'
  | 'download'
  | 'file-text'
  | 'users'
  | 'calendar'
  | 'wallet'
  | 'pie-chart'
  | 'award'
  | 'credit-card'
  | 'piggy-bank'
  | 'eye-off'
  | 'layers'
  | 'bell'
  | 'user'
  | 'share';

export interface QuickPaletteAction {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  category: QuickPaletteActionCategory;
  icon: QuickPaletteActionIcon;
  isAvailable?: boolean;
  onRun: () => void;
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtre localement et instantanément les actions rapides de la palette (insensible aux accents et à la casse).
 */
export function filterQuickActions(
  actions: QuickPaletteAction[],
  query: string,
  limit = 4
): QuickPaletteAction[] {
  const available = actions.filter((action) => action.isAvailable !== false);
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return available.slice(0, limit);
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return available.slice(0, limit);
  }

  const scored: Array<{ action: QuickPaletteAction; score: number }> = [];

  for (const action of available) {
    const titleNorm = normalizeSearchText(action.title);
    const descNorm = normalizeSearchText(action.description);
    const keywordsNorm = normalizeSearchText(action.keywords.join(' '));
    const haystack = `${titleNorm} ${descNorm} ${keywordsNorm}`;

    const allMatch = tokens.every((token) => haystack.includes(token));
    if (!allMatch) {
      continue;
    }

    let score = 1;
    if (titleNorm.startsWith(normalizedQuery)) {
      score += 4;
    } else if (titleNorm.includes(normalizedQuery)) {
      score += 2;
    } else if (keywordsNorm.includes(normalizedQuery)) {
      score += 1;
    }

    scored.push({ action, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.action);
}
```

---

## `frontend/src/features/budget/search/searchUtils.tsx`

```tsx
import { Fragment } from 'react';
import type { GlobalSearchFilterType } from '../../../services/search.service';

export interface SearchBudgetMember {
  userId: string;
  firstName?: string;
  displayName?: string;
  color: string;
}

export function getMemberLabel(member?: SearchBudgetMember): string {
  return member?.displayName?.trim() || member?.firstName?.trim() || 'Membre';
}

export const FILTER_OPTION_KEYS: { id: GlobalSearchFilterType; labelKey: string }[] = [
  { id: 'all', labelKey: 'searchFilterAll' },
  { id: 'variable_expense', labelKey: 'searchFilterVariable' },
  { id: 'fixed_charge', labelKey: 'searchFilterFixed' },
  { id: 'income', labelKey: 'searchFilterIncome' },
  { id: 'notes', labelKey: 'searchFilterNotes' }
];

export const MONTH_NAME_KEYS = [
  'searchMonth1',
  'searchMonth2',
  'searchMonth3',
  'searchMonth4',
  'searchMonth5',
  'searchMonth6',
  'searchMonth7',
  'searchMonth8',
  'searchMonth9',
  'searchMonth10',
  'searchMonth11',
  'searchMonth12'
];

function getRecentStorageKey(budgetId: string): string {
  return `eparnio_recent_searches_${budgetId}`;
}

export function readRecentSearches(budgetId: string): string[] {
  try {
    const raw = localStorage.getItem(getRecentStorageKey(budgetId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string').slice(0, 5)
      : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(budgetId: string, term: string): string[] {
  const trimmed = term.trim();
  if (!trimmed) return readRecentSearches(budgetId);
  const existing = readRecentSearches(budgetId).filter(
    (item) => item.toLowerCase() !== trimmed.toLowerCase()
  );
  const next = [trimmed, ...existing].slice(0, 5);
  try {
    localStorage.setItem(getRecentStorageKey(budgetId), JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function clearRecentSearches(budgetId: string): void {
  try {
    localStorage.removeItem(getRecentStorageKey(budgetId));
  } catch {
    // Ignore storage errors
  }
}

export function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  const lowerQuery = trimmed.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === lowerQuery ? (
      <mark
        key={idx}
        className="rounded bg-violet-100 px-0.5 text-violet-900 dark:bg-violet-900/70 dark:text-violet-100"
      >
        {part}
      </mark>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}
```

---

## `frontend/src/features/budget/settings/BudgetDangerZone.tsx`

```tsx
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

export interface BudgetDangerZoneProps {
  budgetName: string;
  confirmDelete: boolean;
  isSaving: boolean;
  onRequestDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

export function BudgetDangerZone({
  budgetName,
  confirmDelete,
  isSaving,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete
}: BudgetDangerZoneProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-2 rounded-2xl border border-red-200/80 bg-red-50/50 p-3.5 dark:border-red-900/50 dark:bg-red-950/20">
      <div className="flex items-center gap-1.5">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
        <p className="text-[11px] font-bold uppercase tracking-wider text-red-700 dark:text-red-300">
          {t('settingsDangerZoneHeading')}
        </p>
      </div>
      <p className="text-xs text-red-700/80 dark:text-red-300/80">
        {t('settingsDangerZoneHint')}
      </p>
      {confirmDelete ? (
        <div className="space-y-2 pt-1">
          <p className="text-xs font-semibold text-red-700 dark:text-red-300">
            {t('settingsConfirmDeletePrompt', { name: budgetName })}
          </p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={onCancelDelete}
            >
              {t('settingsCancel')}
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              disabled={isSaving}
              onClick={onConfirmDelete}
            >
              {t('settingsConfirmDeleteButton')}
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="danger" fullWidth onClick={onRequestDelete}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          {t('settingsDeleteSpaceButton')}
        </Button>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/budget/settings/BudgetDataSection.tsx`

```tsx
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../../../types/budget.types';
import {
  downloadBudgetCsv,
  downloadBudgetJsonBackup,
  downloadPeriodPdfReport
} from '../../../utils/exportReport';
import { ExportActionsCard } from '../export/ExportActionsCard';

export interface BudgetDataSectionProps {
  budget: BudgetSpace;
  activePeriod?: BudgetPeriod | null;
  activeAnalytics?: PeriodAnalytics | null;
  activeEnvelopes: EnvelopeItem[];
  activeGoals: SavingsGoalItem[];
  isAdvancedMode: boolean;
  onOpenJsonImport: () => void;
}

export function BudgetDataSection({
  budget,
  activePeriod,
  activeAnalytics,
  activeEnvelopes,
  activeGoals,
  isAdvancedMode,
  onOpenJsonImport
}: BudgetDataSectionProps) {
  return (
    <ExportActionsCard
      variant="embedded"
      onExportCsv={() =>
        downloadBudgetCsv(budget.id, {
          budgetName: budget.name,
          ...(activePeriod && activePeriod.budgetId === budget.id
            ? { periodId: activePeriod.id, periodLabel: activePeriod.label }
            : {})
        })
      }
      onExportPdf={
        activePeriod && activeAnalytics && activePeriod.budgetId === budget.id
          ? () =>
              downloadPeriodPdfReport({
                budgetName: budget.name,
                periodLabel: activePeriod.label,
                analytics: activeAnalytics,
                envelopes: activeEnvelopes,
                goals: activeGoals
              })
          : undefined
      }
      onExportJson={() => downloadBudgetJsonBackup(budget.id, budget.name)}
      onImportJson={isAdvancedMode ? onOpenJsonImport : undefined}
    />
  );
}
```

---

## `frontend/src/features/budget/settings/BudgetGeneralForm.tsx`

```tsx
import type { FormEvent } from 'react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import type { BudgetType } from '../../../types/budget.types';

export interface BudgetGeneralFormProps {
  mode: 'edit' | 'create';
  name: string;
  type: BudgetType;
  budgetStartDay: number;
  cyclePreviewText: string;
  error: string | null;
  isSaving: boolean;
  isDirty: boolean;
  onNameChange: (value: string) => void;
  onTypeChange: (value: BudgetType) => void;
  onBudgetStartDayChange: (value: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function BudgetGeneralForm({
  mode,
  name,
  type,
  budgetStartDay,
  cyclePreviewText,
  error,
  isSaving,
  isDirty,
  onNameChange,
  onTypeChange,
  onBudgetStartDayChange,
  onSubmit
}: BudgetGeneralFormProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      className="space-y-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
    >
      <div>
        <label
          htmlFor="budget-space-name"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {t('settingsSpaceNameLabel')}
        </label>
        <input
          id="budget-space-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder={t('settingsSpaceNamePlaceholder')}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder:text-slate-500"
        />
      </div>

      {mode === 'create' ? (
        <fieldset>
          <legend className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            {t('settingsSpaceTypeLegend')}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <label
              className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold ${
                type === 'personal'
                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <input
                type="radio"
                name="budgetType"
                value="personal"
                checked={type === 'personal'}
                onChange={() => onTypeChange('personal')}
                className="sr-only"
              />
              {t('settingsTypePersonal')}
            </label>
            <label
              className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold ${
                type === 'shared'
                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <input
                type="radio"
                name="budgetType"
                value="shared"
                checked={type === 'shared'}
                onChange={() => onTypeChange('shared')}
                className="sr-only"
              />
              {t('settingsTypeShared')}
            </label>
          </div>
        </fieldset>
      ) : null}

      <div>
        <label
          htmlFor="budget-space-start-day"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {t('settingsStartDayLabel')}
        </label>
        <input
          id="budget-space-start-day"
          name="budgetStartDay"
          type="number"
          inputMode="numeric"
          min={1}
          max={31}
          required
          value={budgetStartDay}
          onChange={(e) => onBudgetStartDayChange(Number(e.target.value))}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[1, 25, 27, 28].map((presetDay) => {
            const isActive = budgetStartDay === presetDay;
            return (
              <button
                key={presetDay}
                type="button"
                onClick={() => onBudgetStartDayChange(presetDay)}
                className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-500'
                }`}
              >
                {presetDay === 1 ? t('settingsQuickStartDayFirst') : String(presetDay)}
              </button>
            );
          })}
        </div>
        {Number.isInteger(budgetStartDay) && budgetStartDay >= 1 && budgetStartDay <= 31 ? (
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {cyclePreviewText}
          </p>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}

      <Button type="submit" fullWidth disabled={isSaving || (mode === 'edit' && !isDirty)}>
        {isSaving
          ? t('settingsValidating')
          : mode === 'create'
            ? t('settingsCreateSpaceButton')
            : t('settingsSaveChangesButton')}
      </Button>
    </form>
  );
}
```

---

## `frontend/src/features/budget/settings/BudgetMembersSection.tsx`

```tsx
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
```

---

## `frontend/src/features/budget/settings/BudgetSmartToolsSection.tsx`

```tsx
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
```

---

## `frontend/src/features/budget/templates/BudgetTemplatesSheet.tsx`

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Camera,
  Copy,
  Layers,
  Pencil,
  Plus,
  Trash2
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';
import {
  applyBudgetTemplate,
  createBudgetTemplate,
  deleteBudgetTemplate,
  fetchBudgetTemplates,
  updateBudgetTemplate,
  type ApplyTemplateResult,
  type BudgetTemplate,
  type BudgetTemplateItem
} from '../../../services/budgetTemplate.service';

const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR'
});

function formatEuro(amount: number): string {
  return euroFormatter.format(amount);
}

import {
  TemplateEnvelopeCombobox,
  type AvailableTemplateEnvelope
} from './TemplateEnvelopeCombobox';
import { TemplatePreviewSection } from './TemplatePreviewSection';
import { TemplateSnapshotForm } from './TemplateSnapshotForm';

export type { AvailableTemplateEnvelope };

export interface BudgetTemplatesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  activePeriodId?: string | null;
  activePeriodLabel?: string;
  availableEnvelopes?: AvailableTemplateEnvelope[];
}

type SheetView = 'list' | 'snapshot' | 'edit' | 'preview';

const TEMPLATE_ICONS = ['🎭', '🌿', '❄️', '✈️', '🎉', '🛡️', '📚', '💼'];

/**
 * Tiroir Mobile-First de gestion et d'application des Scénarios / Modèles de Budget
 * (Mois Normal, Mois Serré, Vacances...) avec aperçu Avant/Après obligatoire.
 */
export function BudgetTemplatesSheet({
  isOpen,
  onClose,
  budgetId,
  activePeriodId = null,
  activePeriodLabel,
  availableEnvelopes = []
}: BudgetTemplatesSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const queryClient = useQueryClient();
  const [view, setView] = useState<SheetView>('list');
  const [editingTemplate, setEditingTemplate] = useState<BudgetTemplate | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const currentMonthTotal = availableEnvelopes.reduce(
    (sum, env) => sum + (env.allocatedAmount || 0),
    0
  );
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🎭');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<BudgetTemplateItem[]>([]);
  const [previewResult, setPreviewResult] = useState<ApplyTemplateResult | null>(null);
  const [selectedTemplateForApply, setSelectedTemplateForApply] = useState<BudgetTemplate | null>(
    null
  );
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const templatesQuery = useQuery({
    queryKey: ['budget-templates', budgetId],
    queryFn: () => fetchBudgetTemplates(budgetId!),
    enabled: isOpen && Boolean(budgetId)
  });

  useEffect(() => {
    if (!isOpen) return;
    setView('list');
    setEditingTemplate(null);
    setPreviewResult(null);
    setSelectedTemplateForApply(null);
    setErrorMessage(null);
    setSuccessMessage(null);
  }, [isOpen]);

  const handleOpenSnapshot = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setName('');
    setIcon('🌿');
    setDescription('');
    setView('snapshot');
  };

  const handleOpenEdit = (tpl: BudgetTemplate | null) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setEditingTemplate(tpl);
    if (tpl) {
      setName(tpl.name);
      setIcon(tpl.icon);
      setDescription(tpl.description ?? '');
      setItems(tpl.items.map((item) => ({ ...item })));
    } else {
      setName('');
      setIcon('🎭');
      setDescription('');
      setItems([
        {
          pillar: 'variable_envelope',
          name: t('templatesDefaultItemName'),
          icon: '🛒',
          color: '#22C55E',
          allocatedAmount: 300
        }
      ]);
    }
    setView('edit');
  };

  const handleSaveSnapshot = async () => {
    if (!budgetId || !activePeriodId) return;
    if (!name.trim()) {
      setErrorMessage(t('templatesNameRequiredError'));
      return;
    }

    setIsBusy(true);
    setErrorMessage(null);
    try {
      await createBudgetTemplate(budgetId, {
        name: name.trim(),
        icon,
        description: description.trim() || undefined,
        sourcePeriodId: activePeriodId
      });
      await queryClient.invalidateQueries({ queryKey: ['budget-templates', budgetId] });
      setSuccessMessage(t('templatesSnapshotSuccess', { name: name.trim() }));
      setView('list');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesCreateError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleSaveForm = async () => {
    if (!budgetId) return;
    if (!name.trim()) {
      setErrorMessage(t('templatesNameRequiredError'));
      return;
    }

    const sanitizedItems = items
      .filter((item) => item.name.trim().length > 0)
      .map((item, idx) => ({
        ...item,
        name: item.name.trim(),
        allocatedAmount: Math.max(0, Number(item.allocatedAmount) || 0),
        order: idx
      }));

    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (editingTemplate) {
        await updateBudgetTemplate(budgetId, editingTemplate.id, {
          name: name.trim(),
          icon,
          description: description.trim() || null,
          items: sanitizedItems
        });
      } else {
        await createBudgetTemplate(budgetId, {
          name: name.trim(),
          icon,
          description: description.trim() || undefined,
          items: sanitizedItems
        });
      }
      await queryClient.invalidateQueries({ queryKey: ['budget-templates', budgetId] });
      setView('list');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesSaveError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async (tpl: BudgetTemplate) => {
    if (!budgetId) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await deleteBudgetTemplate(budgetId, tpl.id);
      await queryClient.invalidateQueries({ queryKey: ['budget-templates', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesDeleteError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleOpenPreview = async (tpl: BudgetTemplate) => {
    if (!activePeriodId) {
      setErrorMessage(t('templatesNoActivePeriodError'));
      return;
    }
    setIsBusy(true);
    setErrorMessage(null);
    setSelectedTemplateForApply(tpl);
    try {
      const result = await applyBudgetTemplate(activePeriodId, tpl.id, true);
      setPreviewResult(result);
      setView('preview');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesPreviewError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleConfirmApply = async () => {
    if (!activePeriodId || !selectedTemplateForApply) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await applyBudgetTemplate(activePeriodId, selectedTemplateForApply.id, false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] })
      ]);
      setSuccessMessage(t('templatesApplySuccess', { name: selectedTemplateForApply.name }));
      setView('list');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesApplyError')));
    } finally {
      setIsBusy(false);
    }
  };

  const templates = templatesQuery.data ?? [];

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={
        view === 'list'
          ? t('templatesTitleList')
          : view === 'snapshot'
            ? t('templatesTitleSnapshot')
            : view === 'edit'
              ? editingTemplate
                ? t('templatesTitleEdit')
                : t('templatesTitleNew')
              : t('templatesTitlePreview', { name: selectedTemplateForApply?.name ?? '' })
      }
    >
      <div className="space-y-4 pb-2">
        {view === 'list' ? (
          <>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('templatesListIntro')}
            </p>

            <div className="flex flex-col gap-2">
              {activePeriodId ? (
                <Button
                  type="button"
                  variant="primary"
                  fullWidth
                  disabled={isBusy}
                  onClick={handleOpenSnapshot}
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  {t('templatesSaveMonthButton')}
                </Button>
              ) : null}
              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isBusy}
                onClick={() => handleOpenEdit(null)}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('templatesCreateFromScratchButton')}
              </Button>
            </div>

            {templatesQuery.isLoading ? (
              <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                {t('templatesLoading')}
              </p>
            ) : templates.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-5 text-center dark:border-slate-700 dark:bg-slate-800/40">
                <Layers
                  className="mx-auto h-6 w-6 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {t('templatesEmptyTitle')}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t('templatesEmptyDesc')}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {templates.map((tpl) => {
                  const deltaVsCurrent =
                    currentMonthTotal > 0
                      ? Math.round((tpl.totalAllocatedAmount - currentMonthTotal) * 100) / 100
                      : 0;
                  const visibleItems = tpl.items.slice(0, 4);
                  const hiddenCount = Math.max(0, tpl.items.length - visibleItems.length);
                  const isConfirmingDelete = pendingDeleteId === tpl.id;

                  return (
                    <div
                      key={tpl.id}
                      className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-900"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-lg dark:bg-violet-950/60">
                            {tpl.icon}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                              {tpl.name}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                              <span className="tabular-nums">
                                {t('templatesItemsSummary', {
                                  count: tpl.items.length,
                                  amount: formatEuro(tpl.totalAllocatedAmount)
                                })}
                              </span>
                              {currentMonthTotal > 0 && Math.abs(deltaVsCurrent) >= 1 ? (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                                    deltaVsCurrent < 0
                                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                  }`}
                                >
                                  {deltaVsCurrent > 0 ? '+' : ''}
                                  {formatEuro(deltaVsCurrent)} {isEn ? 'vs now' : 'vs ce mois'}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-0.5">
                          <button
                            type="button"
                            aria-label={
                              isEn ? `Duplicate ${tpl.name}` : `Dupliquer ${tpl.name}`
                            }
                            onClick={() => {
                              setEditingTemplate(null);
                              setName(`${tpl.name}${isEn ? ' (copy)' : ' (copie)'}`.slice(0, 60));
                              setIcon(tpl.icon);
                              setItems(
                                tpl.items.map((item) => ({
                                  ...item
                                }))
                              );
                              setErrorMessage(null);
                              setView('edit');
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-violet-600 dark:text-slate-400 dark:hover:bg-slate-800"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={t('templatesEditAria', { name: tpl.name })}
                            onClick={() => handleOpenEdit(tpl)}
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-violet-600 dark:text-slate-400 dark:hover:bg-slate-800"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          {isConfirmingDelete ? (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setPendingDeleteId(null);
                                void handleDelete(tpl);
                              }}
                              className="rounded-xl bg-red-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-red-700"
                            >
                              {isEn ? 'Confirm' : 'Supprimer ?'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              aria-label={t('templatesDeleteAria', { name: tpl.name })}
                              disabled={isBusy}
                              onClick={() => setPendingDeleteId(tpl.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-xl text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Aperçu rapide des enveloppes du scénario */}
                      {visibleItems.length > 0 ? (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {visibleItems.map((item, idx) => (
                            <span
                              key={`${tpl.id}-chip-${idx}`}
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                            >
                              <span aria-hidden="true">{item.icon || '✉️'}</span>
                              <span className="max-w-[96px] truncate">{item.name}</span>
                              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                                {formatEuro(item.allocatedAmount)}
                              </span>
                            </span>
                          ))}
                          {hiddenCount > 0 ? (
                            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                              +{hiddenCount}
                            </span>
                          ) : null}
                        </div>
                      ) : null}

                      {activePeriodId ? (
                        <div className="mt-3">
                          <Button
                            type="button"
                            variant="violet"
                            fullWidth
                            disabled={isBusy}
                            onClick={() => {
                              setPendingDeleteId(null);
                              void handleOpenPreview(tpl);
                            }}
                          >
                            {activePeriodLabel
                              ? t('templatesApplyOnPeriodButton', { period: activePeriodLabel })
                              : t('templatesApplyButton')}
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : null}

        {view === 'snapshot' ? (
          <TemplateSnapshotForm
            isEn={isEn}
            name={name}
            setName={setName}
            icon={icon}
            setIcon={setIcon}
            templateIcons={TEMPLATE_ICONS}
            isBusy={isBusy}
            onBack={() => setView('list')}
            onSave={() => {
              void handleSaveSnapshot();
            }}
          />
        ) : null}

        {view === 'edit' ? (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="tpl-edit-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('templatesNameLabel')}
              </label>
              <input
                id="tpl-edit-name"
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('templatesEditPlaceholder')}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('templatesItemsCount', { count: items.length })}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setItems((prev) => [
                      ...prev,
                      {
                        pillar: 'variable_envelope',
                        name: '',
                        icon: '💡',
                        color: '#38BDF8',
                        allocatedAmount: 0
                      }
                    ])
                  }
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400"
                >
                  {t('templatesAddItemButton')}
                </button>
              </div>
              {availableEnvelopes.length > 0 ? (
                <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-700 dark:bg-slate-800/40">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {t('templatesPickFromMonthLabel')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {availableEnvelopes.map((env) => {
                      const alreadyAdded = items.some(
                        (it) =>
                          it.pillar === env.pillar &&
                          it.name.trim().toLowerCase() === env.name.trim().toLowerCase()
                      );
                      return (
                        <button
                          key={env.id}
                          type="button"
                          disabled={alreadyAdded}
                          onClick={() =>
                            setItems((prev) => [
                              ...prev.filter((p) => p.name.trim().length > 0),
                              {
                                pillar: env.pillar,
                                name: env.name,
                                icon: env.icon,
                                color: env.color,
                                allocatedAmount: env.allocatedAmount,
                                ...(env.linkedGoalId ? { linkedGoalId: env.linkedGoalId } : {})
                              }
                            ])
                          }
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            alreadyAdded
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 opacity-70 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500'
                          }`}
                        >
                          {env.icon} {env.name} {alreadyAdded ? '✓' : '+'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {items.map((item, idx) => (
                <div
                  key={`${item.pillar}-${idx}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <TemplateEnvelopeCombobox
                    value={item.name}
                    placeholder={t('templatesItemNamePlaceholder')}
                    ariaLabel={t('templatesItemNameAria', { index: idx + 1 })}
                    availableEnvelopes={availableEnvelopes}
                    onChangeName={(val) => {
                      const matched = availableEnvelopes.find(
                        (env) => env.name.toLowerCase() === val.trim().toLowerCase()
                      );
                      setItems((prev) =>
                        prev.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                name: val,
                                ...(matched
                                  ? {
                                      pillar: matched.pillar,
                                      icon: matched.icon,
                                      color: matched.color,
                                      ...(matched.linkedGoalId
                                        ? { linkedGoalId: matched.linkedGoalId }
                                        : {})
                                    }
                                  : {})
                              }
                            : p
                        )
                      );
                    }}
                    onSelectEnvelope={(env) => {
                      setItems((prev) =>
                        prev.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                name: env.name,
                                pillar: env.pillar,
                                icon: env.icon,
                                color: env.color,
                                ...(env.linkedGoalId ? { linkedGoalId: env.linkedGoalId } : {})
                              }
                            : p
                        )
                      );
                    }}
                  />
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    aria-label={t('templatesItemAmountAria', { index: idx + 1 })}
                    value={item.allocatedAmount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setItems((prev) =>
                        prev.map((p, i) =>
                          i === idx ? { ...p, allocatedAmount: Number.isFinite(val) ? val : 0 } : p
                        )
                      );
                    }}
                    className="min-h-11 w-24 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-right text-xs font-semibold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    aria-label={t('templatesRemoveItemAria', { index: idx + 1 })}
                    onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => setView('list')}
              >
                {t('templatesCancelButton')}
              </Button>
              <Button
                type="button"
                variant="primary"
                className="flex-1"
                disabled={isBusy}
                onClick={() => {
                  void handleSaveForm();
                }}
              >
                {isBusy ? t('templatesSavingButton') : t('templatesSaveButton')}
              </Button>
            </div>
          </div>
        ) : null}

        {view === 'preview' && previewResult ? (
          <TemplatePreviewSection
            previewResult={previewResult}
            formatEuro={formatEuro}
            isBusy={isBusy}
            onBack={() => setView('list')}
            onConfirmApply={() => {
              void handleConfirmApply();
            }}
          />
        ) : null}

        {successMessage ? (
          <p
            role="status"
            className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            {successMessage}
          </p>
        ) : null}

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300"
          >
            {errorMessage}
          </p>
        ) : null}
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/budget/templates/TemplateEnvelopeCombobox.tsx`

```tsx
import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export interface AvailableTemplateEnvelope {
  id: string;
  pillar: 'variable_envelope' | 'savings';
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  linkedGoalId?: string;
}

export interface TemplateEnvelopeComboboxProps {
  value: string;
  placeholder: string;
  ariaLabel: string;
  availableEnvelopes: AvailableTemplateEnvelope[];
  onChangeName: (val: string) => void;
  onSelectEnvelope: (env: AvailableTemplateEnvelope) => void;
}

export function TemplateEnvelopeCombobox({
  value,
  placeholder,
  ariaLabel,
  availableEnvelopes,
  onChangeName,
  onSelectEnvelope
}: TemplateEnvelopeComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  const normalizedQuery = value.trim().toLowerCase();
  const filteredEnvelopes = normalizedQuery
    ? availableEnvelopes.filter((env) => env.name.toLowerCase().includes(normalizedQuery))
    : availableEnvelopes;
  const displayedEnvelopes =
    filteredEnvelopes.length > 0 ? filteredEnvelopes : availableEnvelopes;

  return (
    <div className="relative min-w-0 flex-1">
      <div className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-white pr-1 focus-within:border-violet-400 dark:border-slate-700 dark:bg-slate-900">
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-label={ariaLabel}
          value={value}
          onFocus={() => {
            if (availableEnvelopes.length > 0) setIsOpen(true);
          }}
          onBlur={() => {
            window.setTimeout(() => setIsOpen(false), 150);
          }}
          onChange={(e) => {
            onChangeName(e.target.value);
            if (availableEnvelopes.length > 0) setIsOpen(true);
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
        />
        {availableEnvelopes.length > 0 ? (
          <button
            type="button"
            tabIndex={-1}
            aria-label={ariaLabel}
            onMouseDown={(e) => {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        ) : null}
      </div>

      {isOpen && displayedEnvelopes.length > 0 ? (
        <div className="absolute left-0 right-0 z-30 mt-1 max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-800">
          {displayedEnvelopes.map((env) => {
            const isSelected = env.name.trim().toLowerCase() === normalizedQuery;
            return (
              <button
                key={env.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelectEnvelope(env);
                  setIsOpen(false);
                }}
                className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-700/50"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span aria-hidden="true">{env.icon}</span>
                  <span className="truncate">{env.name}</span>
                </span>
                {isSelected ? <Check className="h-3.5 w-3.5 shrink-0 text-violet-600" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
```

---

## `frontend/src/features/budget/templates/TemplatePreviewSection.tsx`

```tsx
import { AlertTriangle, Check } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import type { ApplyTemplateResult } from '../../../services/budgetTemplate.service';

export interface TemplatePreviewSectionProps {
  previewResult: ApplyTemplateResult;
  formatEuro: (amount: number) => string;
  isBusy: boolean;
  onBack: () => void;
  onConfirmApply: () => void;
}

export function TemplatePreviewSection({
  previewResult,
  formatEuro,
  isBusy,
  onBack,
  onConfirmApply
}: TemplatePreviewSectionProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/70">
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {t('templatesRemainingToAllocate')}
          </span>
          <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatEuro(previewResult.summaryBefore.remainingToAllocate)} →{' '}
            {formatEuro(previewResult.summaryAfter.remainingToAllocate)}
          </p>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {t('templatesRemainingToLive')}
          </span>
          <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatEuro(previewResult.summaryBefore.remainingToLive)} →{' '}
            {formatEuro(previewResult.summaryAfter.remainingToLive)}
          </p>
        </div>
      </div>

      {previewResult.warnings.length > 0 ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/60 dark:bg-amber-950/40">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('templatesWarningsTitle')}</span>
          </div>
          <ul className="mt-1 space-y-1 text-xs text-amber-800 dark:text-amber-200">
            {previewResult.warnings.map((w) => (
              <li key={w}>• {w}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
        {previewResult.changes.map((c, idx) => (
          <div
            key={`${c.pillar}-${c.name}-${idx}`}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {c.icon} {c.name}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {c.status === 'created'
                  ? t('templatesStatusCreated')
                  : c.status === 'reset_to_zero'
                    ? t('templatesStatusResetToZero')
                    : c.status === 'updated'
                      ? t('templatesStatusUpdated')
                      : t('templatesStatusUnchanged')}
              </p>
            </div>
            <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {formatEuro(c.previousAmount)} → {formatEuro(c.newAmount)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          className="flex-1"
          disabled={isBusy}
          onClick={onBack}
        >
          {t('templatesBackButton')}
        </Button>
        <Button
          type="button"
          variant="primary"
          className="flex-1"
          disabled={isBusy}
          onClick={onConfirmApply}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isBusy ? t('templatesApplyingButton') : t('templatesConfirmApplyButton')}
        </Button>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/templates/TemplateSnapshotForm.tsx`

```tsx
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

export interface TemplateSnapshotFormProps {
  isEn: boolean;
  name: string;
  setName: (val: string) => void;
  icon: string;
  setIcon: (val: string) => void;
  templateIcons: readonly string[];
  isBusy: boolean;
  onBack: () => void;
  onSave: () => void;
}

export function TemplateSnapshotForm({
  isEn,
  name,
  setName,
  icon,
  setIcon,
  templateIcons,
  isBusy,
  onBack,
  onSave
}: TemplateSnapshotFormProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500 dark:text-slate-400">{t('templatesSnapshotIntro')}</p>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { icon: '🌿', fr: 'Mois normal', en: 'Normal month' },
            { icon: '❄️', fr: 'Mois serré', en: 'Tight month' },
            { icon: '✈️', fr: 'Vacances', en: 'Vacation' },
            { icon: '🛡️', fr: 'Épargne max', en: 'Max savings' }
          ] as const
        ).map((preset) => (
          <button
            key={preset.fr}
            type="button"
            onClick={() => {
              setName(isEn ? preset.en : preset.fr);
              setIcon(preset.icon);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <span aria-hidden="true">{preset.icon}</span>
            <span>{isEn ? preset.en : preset.fr}</span>
          </button>
        ))}
      </div>
      <div>
        <label
          htmlFor="tpl-snapshot-name"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          {t('templatesNameLabel')}
        </label>
        <input
          id="tpl-snapshot-name"
          type="text"
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('templatesSnapshotPlaceholder')}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {templateIcons.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => setIcon(emoji)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg ${
              icon === emoji
                ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/50'
                : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onBack}>
          {t('templatesBackButton')}
        </Button>
        <Button
          type="button"
          variant="primary"
          className="flex-1"
          disabled={isBusy}
          onClick={onSave}
        >
          {isBusy ? t('templatesSavingButton') : t('templatesSaveButton')}
        </Button>
      </div>
    </div>
  );
}
```

---

## `frontend/src/features/budget/whatIfForecast.ts`

```ts
export type WhatIfScenarioType = 'one_off' | 'recurring_expense' | 'recurring_income';

export interface WhatIfForecastScenario {
  type: WhatIfScenarioType;
  amount: number;
}

export interface ForecastBasePoint {
  dateKey: string;
  projectedValue: number;
}

export interface SimulatedForecastPoint extends ForecastBasePoint {
  simulatedValue: number;
}

export interface WhatIfForecastResult {
  points: SimulatedForecastPoint[];
  simulatedMinBalance: number;
  simulatedMinBalanceDate: string;
  simulatedEndBalance: number;
  triggersNewOverdraft: boolean;
}

function parseUtcDate(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
}

function monthsElapsed(startDate: Date, currentDate: Date): number {
  const yearDiff = currentDate.getUTCFullYear() - startDate.getUTCFullYear();
  const monthDiff = currentDate.getUTCMonth() - startDate.getUTCMonth();
  const total = yearDiff * 12 + monthDiff;
  if (total <= 0) return 0;
  return currentDate.getUTCDate() >= startDate.getUTCDate() ? total : Math.max(0, total - 1);
}

/**
 * Applique un scénario « Et si… ? » (achat ponctuel, abonnement/crédit mensuel ou revenu mensuel)
 * sur une série de points de trésorerie multi-mois, sans modifier aucune donnée réelle.
 */
export function applyWhatIfToForecast<T extends ForecastBasePoint>(
  points: T[],
  scenario: WhatIfForecastScenario
): WhatIfForecastResult {
  if (points.length === 0 || !Number.isFinite(scenario.amount) || scenario.amount <= 0) {
    const baseMin = points.reduce(
      (acc, pt) => (pt.projectedValue < acc.val ? { val: pt.projectedValue, date: pt.dateKey } : acc),
      { val: points[0]?.projectedValue ?? 0, date: points[0]?.dateKey ?? '' }
    );
    return {
      points: points.map((pt) => ({ ...pt, simulatedValue: pt.projectedValue })),
      simulatedMinBalance: baseMin.val,
      simulatedMinBalanceDate: baseMin.date,
      simulatedEndBalance: points[points.length - 1]?.projectedValue ?? 0,
      triggersNewOverdraft: false,
    };
  }

  const startDate = parseUtcDate(points[0].dateKey);
  const baseMinBalance = Math.min(...points.map((pt) => pt.projectedValue));

  let simulatedMinBalance = Number.POSITIVE_INFINITY;
  let simulatedMinBalanceDate = points[0].dateKey;

  const simulatedPoints: SimulatedForecastPoint[] = points.map((pt, idx) => {
    let delta = 0;
    if (scenario.type === 'one_off') {
      delta = -scenario.amount;
    } else {
      const currentDate = parseUtcDate(pt.dateKey);
      const count = idx === 0 ? 0 : Math.max(1, monthsElapsed(startDate, currentDate) + (idx > 0 && monthsElapsed(startDate, currentDate) === 0 ? 1 : 0));
      const monthsCount = idx === 0 ? 0 : Math.max(1, monthsElapsed(startDate, currentDate) + 1);
      const effectiveMonths = Math.min(count, monthsCount);
      delta =
        scenario.type === 'recurring_expense'
          ? -scenario.amount * effectiveMonths
          : scenario.amount * effectiveMonths;
    }

    const simulatedValue = Math.round((pt.projectedValue + delta) * 100) / 100;
    if (simulatedValue < simulatedMinBalance) {
      simulatedMinBalance = simulatedValue;
      simulatedMinBalanceDate = pt.dateKey;
    }

    return {
      ...pt,
      simulatedValue,
    };
  });

  const simulatedEndBalance = simulatedPoints[simulatedPoints.length - 1]?.simulatedValue ?? 0;

  return {
    points: simulatedPoints,
    simulatedMinBalance,
    simulatedMinBalanceDate,
    simulatedEndBalance,
    triggersNewOverdraft: baseMinBalance >= 0 && simulatedMinBalance < 0,
  };
}
```

---

## `frontend/src/features/budget/whatIfScenarios.ts`

```ts
import type {
  PeriodPredictionsResult,
  PredictionConfidence
} from '../../types/prediction.types';

export type WhatIfScenarioId = 'income-drop-15' | 'seasonal-peak' | 'savings-boost';

export interface WhatIfPresetScenario {
  id: WhatIfScenarioId;
  titleKey: 'incomeDrop' | 'seasonalPeak' | 'savingsBoost';
  incomeDelta: number;
  expenseDelta: number;
  savingsDelta: number;
  confidence: PredictionConfidence;
  reason: string;
}

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Construit des scénarios « Et si… ? » pré-remplis en 1 tap à partir de l'API
 * de prédictions (Étape 184). Retourne un tableau vide en Cold Start (< 2 mois).
 */
export function buildAnnualTrendScenarios(
  predictions: PeriodPredictionsResult | null | undefined,
  plannedIncome: number
): WhatIfPresetScenario[] {
  if (!predictions || !predictions.hasEnoughHistory) {
    return [];
  }

  const scenarios: WhatIfPresetScenario[] = [];
  const baseIncome = plannedIncome > 0 ? plannedIncome : predictions.incomeRange.median;

  // 1) Baisse de revenus (-15 %)
  if (baseIncome > 0) {
    const drop = roundToTwo(baseIncome * 0.15);
    scenarios.push({
      id: 'income-drop-15',
      titleKey: 'incomeDrop',
      incomeDelta: -drop,
      expenseDelta: 0,
      savingsDelta: 0,
      confidence: predictions.confidence,
      reason: `−15 % sur ${Math.round(baseIncome)} € (${predictions.completedMonthsCount} mois analysés)`
    });
  }

  // 2) Mois saisonnier (uniquement si ajustement saisonnier positif détecté)
  const seasonalItems = predictions.nextMonthCalibration.filter(
    (item) => item.seasonalAdjusted && item.delta > 0
  );
  if (seasonalItems.length > 0) {
    const seasonalTotal = roundToTwo(
      seasonalItems.reduce((sum, item) => sum + item.delta, 0)
    );
    scenarios.push({
      id: 'seasonal-peak',
      titleKey: 'seasonalPeak',
      incomeDelta: 0,
      expenseDelta: seasonalTotal,
      savingsDelta: 0,
      confidence: predictions.confidence,
      reason: `Saisonnalité sur ${seasonalItems.length} enveloppe(s) (ex. ${seasonalItems[0].name})`
    });
  }

  // 3) Objectif d'épargne renforcé
  const projectedRal = predictions.landing.projectedRemainingToLive;
  if (projectedRal >= 100) {
    const suggestedBoost = Math.min(500, Math.max(50, Math.round((projectedRal * 0.15) / 10) * 10));
    scenarios.push({
      id: 'savings-boost',
      titleKey: 'savingsBoost',
      incomeDelta: 0,
      expenseDelta: 0,
      savingsDelta: suggestedBoost,
      confidence: predictions.confidence,
      reason: `Basé sur un reste à vivre projeté de ${Math.round(projectedRal)} €`
    });
  }

  return scenarios;
}
```

---

## `frontend/src/features/budget/whatIfSimulator.ts`

```ts
import type { CashFlowPoint } from '../../services/calendar.service';

export type SimulationType = 'one_time' | 'recurring_fixed' | 'installments';

export type FeasibilityLevel = 'compatible' | 'tight' | 'risk';

export interface WhatIfInput {
  type: SimulationType;
  amount: number;
  installmentsCount?: number;
  remainingToLive: number;
  remainingToAllocate: number;
  daysRemaining: number;
  totalIncome: number;
  cashFlowCurve?: CashFlowPoint[];
}

export interface WhatIfResult {
  monthlyImpact: number;
  remainingToLiveBefore: number;
  remainingToLiveAfter: number;
  dailyBudgetBefore: number;
  dailyBudgetAfter: number;
  remainingToAllocateBefore: number;
  remainingToAllocateAfter: number;
  feasibility: FeasibilityLevel;
  projectedEndBalanceAfter: number | null;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function simulateWhatIf(input: WhatIfInput): WhatIfResult {
  const safeAmount = Math.max(0, Number.isFinite(input.amount) ? input.amount : 0);
  const safeInstallments = Math.max(2, Math.round(input.installmentsCount ?? 3));
  const safeDays = Math.max(1, input.daysRemaining);

  const monthlyImpact =
    input.type === 'installments'
      ? round2(safeAmount / safeInstallments)
      : round2(safeAmount);

  const remainingToLiveBefore = round2(input.remainingToLive);
  const remainingToLiveAfter = round2(remainingToLiveBefore - monthlyImpact);

  const dailyBudgetBefore = round2(remainingToLiveBefore / safeDays);
  const dailyBudgetAfter = round2(remainingToLiveAfter / safeDays);

  const remainingToAllocateBefore = round2(input.remainingToAllocate);
  const remainingToAllocateAfter =
    input.type === 'one_time'
      ? remainingToAllocateBefore
      : round2(remainingToAllocateBefore - monthlyImpact);

  let feasibility: FeasibilityLevel = 'compatible';
  const comfortableThreshold = Math.max(100, input.totalIncome * 0.08);
  if (remainingToLiveAfter < 0) {
    feasibility = 'risk';
  } else if (remainingToLiveAfter < comfortableThreshold) {
    feasibility = 'tight';
  }

  let projectedEndBalanceAfter: number | null = null;
  if (input.cashFlowCurve && input.cashFlowCurve.length > 0) {
    const lastPoint = input.cashFlowCurve[input.cashFlowCurve.length - 1];
    projectedEndBalanceAfter = round2(lastPoint.projectedBalance - monthlyImpact);
  }

  return {
    monthlyImpact,
    remainingToLiveBefore,
    remainingToLiveAfter,
    dailyBudgetBefore,
    dailyBudgetAfter,
    remainingToAllocateBefore,
    remainingToAllocateAfter,
    feasibility,
    projectedEndBalanceAfter,
  };
}
```

---

## `frontend/src/features/transactions/AddExpenseSheet.tsx`

```tsx
import { useId } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import type { QuickAddCaptureMode } from '../../hooks/useAppModals';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import type {
  EnvelopeAnomalyThreshold,
  SplitTransactionPayload,
  TransactionSuggestion
} from '../../services/transaction.service';
import type {
  BudgetMember,
  EnvelopeItem,
  QuickTemplateItem,
  TransactionItem
} from '../../types/budget.types';
import type { QuickAddPrefill } from '../../utils/quickAddDeepLink';
import { MemberPayerSelector } from '../budget/SharedFormFields';
import { EnvelopeChipsSelector } from './add-expense/EnvelopeChipsSelector';
import { ExpenseAdvancedOptions } from './add-expense/ExpenseAdvancedOptions';
import { ExpenseAmountHeader } from './add-expense/ExpenseAmountHeader';
import { ExpenseLabelSection } from './add-expense/ExpenseLabelSection';
import { ExpenseSheetFooter } from './add-expense/ExpenseSheetFooter';
import { useAddExpenseForm } from './add-expense/useAddExpenseForm';

export interface AddExpensePayload {
  envelopeId: string;
  type: 'expense' | 'income';
  amount: number;
  label: string;
  date: string;
  paidByUserId?: string;
  notes?: string;
  tags?: string[];
  reimbursementStatus?: 'none' | 'expected' | 'partial' | 'reimbursed';
  reimbursementExpectedAmount?: number;
  reimbursementFrom?: string;
}

export interface AddExpenseSheetProps {
  isOpen: boolean;
  onClose: () => void;
  envelope?: EnvelopeItem | null;
  initialPrefill?: QuickAddPrefill | null;
  initialCaptureMode?: QuickAddCaptureMode | null;
  defaultDate?: string;
  initialTransaction?: TransactionItem | null;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isSubmitting?: boolean;
  suggestions?: TransactionSuggestion[];
  envelopes?: EnvelopeItem[];
  quickTemplates?: QuickTemplateItem[];
  anomalyThresholds?: Record<string, EnvelopeAnomalyThreshold>;
  onSplitSubmit?: (payload: SplitTransactionPayload) => Promise<void>;
  onSaveQuickTemplate?: (payload: {
    label: string;
    envelopeName: string;
    defaultAmount?: number;
  }) => Promise<void>;
  onDeleteQuickTemplate?: (templateId: string) => Promise<void>;
  onSubmit: (payload: AddExpensePayload) => Promise<void> | void;
  onDelete?: (transactionId: string) => Promise<void> | void;
}

/**
 * Tiroir unifié de saisie ou d'édition rapide d'une dépense variable au pouce.
 * Niveau 1 (par défaut) : Montant Hero + pavé numérique, Enveloppe, Libellé, Payeur (si partagé), Valider.
 * Niveau 2 (`Plus d'options`) : Date, Remboursement, Split, OCR, Dictée vocale, Favoris, Notes & Tags.
 */
export function AddExpenseSheet({
  isOpen,
  onClose,
  envelope = null,
  initialPrefill = null,
  initialCaptureMode = null,
  defaultDate,
  initialTransaction = null,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isSubmitting = false,
  suggestions = [],
  envelopes = [],
  quickTemplates = [],
  anomalyThresholds = {},
  onSplitSubmit,
  onSaveQuickTemplate,
  onDeleteQuickTemplate,
  onSubmit,
  onDelete
}: AddExpenseSheetProps) {
  const formId = useId();
  const { t } = useTranslation('transactionsDomain');
  const { t: tCoach } = useTranslation('microCoach');
  const form = useAddExpenseForm({
    isOpen,
    onClose,
    envelope,
    initialPrefill,
    defaultDate,
    initialTransaction,
    currentUserId,
    isSharedBudget,
    envelopes,
    anomalyThresholds,
    onSplitSubmit,
    onSaveQuickTemplate,
    onSubmit,
    onDelete
  });

  const hasActiveEnvelope = Boolean(form.activeEnvelope);
  const keypadCoach = useMicroCoach(
    'keypad_calculator',
    hasActiveEnvelope && isOpen && form.isKeypadOpen && !form.isEditing && form.numericAmount === 0
  );
  const reimbursementCoach = useMicroCoach(
    'reimbursement_hint',
    hasActiveEnvelope &&
      isOpen &&
      !form.isRefund &&
      !form.isEditing &&
      form.numericAmount >= 50 &&
      form.numericAmount < 60
  );
  const splitCoach = useMicroCoach(
    'split_expense_hint',
    hasActiveEnvelope &&
      isOpen &&
      !form.isRefund &&
      !form.isEditing &&
      !form.isSplitMode &&
      envelopes.length > 1 &&
      form.numericAmount >= 60
  );

  if (!form.activeEnvelope) {
    return null;
  }

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={form.sheetTitle}
      errorMessage={form.errorMessage}
      footer={
        <ExpenseSheetFooter
          formId={formId}
          isEditing={form.isEditing}
          isSubmitting={isSubmitting}
          numericAmount={form.numericAmount}
          canDelete={Boolean(onDelete)}
          isConfirmingDelete={form.isConfirmingDelete}
          onStartDelete={() => form.setIsConfirmingDelete(true)}
          onCancelDelete={() => form.setIsConfirmingDelete(false)}
          onConfirmDelete={form.handleConfirmDelete}
        />
      }
    >
      <form
        id={formId}
        method="post"
        onSubmit={form.handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        {keypadCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-keypad"
            message={tCoach('tips.keypad_calculator')}
            onDismiss={keypadCoach.dismiss}
          />
        ) : reimbursementCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-reimbursement"
            message={tCoach('tips.reimbursement_hint')}
            onDismiss={reimbursementCoach.dismiss}
          />
        ) : splitCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-split"
            message={tCoach('tips.split_expense_hint')}
            onDismiss={splitCoach.dismiss}
          />
        ) : null}
        <ExpenseAmountHeader
          amountInput={form.amountInput}
          onChangeAmount={form.setAmountInput}
          numericAmount={form.numericAmount}
          isRefund={form.isRefund}
          isKeypadOpen={form.isKeypadOpen}
          onOpenKeypad={() => form.setIsKeypadOpen(true)}
          onToggleKeypad={() => form.setIsKeypadOpen((prev) => !prev)}
          projectedRemainingInEnvelope={form.projectedRemainingInEnvelope}
          envelopeAvailable={form.envelopeAvailable}
          envelopeName={form.activeEnvelope.name}
          subtitleText={form.subtitleText}
          isAnomalyWarning={form.isAnomalyWarning}
          anomalyThreshold={form.anomalyThreshold}
        />

        {!form.isSplitMode && envelopes.length > 1 && (
          <EnvelopeChipsSelector
            envelopes={envelopes}
            activeEnvelopeId={form.activeEnvelope.id}
            suggestedEnvelopeId={form.suggestedEnvelopeId}
            onSelect={(envelopeId) => {
              form.lockManualEnvelope();
              form.setSuggestedEnvelopeId(null);
              form.setSelectedEnvelopeId(envelopeId);
            }}
          />
        )}

        <div className="space-y-3">
          <ExpenseLabelSection
            isSheetOpen={isOpen}
            initialCaptureMode={initialCaptureMode}
            label={form.label}
            onChangeLabel={form.setLabel}
            onFocusLabel={() => form.setIsKeypadOpen(false)}
            isEditing={form.isEditing}
            isRefund={form.isRefund}
            isSubmitting={isSubmitting}
            receiptScanner={form.receiptScanner}
            onReceiptFileChange={form.handleReceiptFileChange}
            onSelectCandidateAmount={form.setAmountInput}
            speech={form.speech}
            suggestions={suggestions}
            onSelectSuggestion={form.handleSelectSuggestion}
          />

          {isSharedBudget && (
            <MemberPayerSelector
              label={form.isRefund ? t('receivedByLabel') : t('paidByLabel')}
              members={members}
              selectedMemberId={form.paidByUserId}
              currentUserId={currentUserId}
              onSelect={form.setPaidByUserId}
            />
          )}

          <div onFocusCapture={() => form.setIsKeypadOpen(false)}>
            <ExpenseAdvancedOptions
              isOpen={form.showAdvancedOptions}
              onToggleOpen={() => form.setShowAdvancedOptions((prev) => !prev)}
              dateValue={form.dateValue}
              onChangeDate={form.setDateValue}
              transactionType={form.transactionType}
              onChangeTransactionType={form.setTransactionType}
              isEditing={form.isEditing}
              label={form.label}
              numericAmount={form.numericAmount}
              activeEnvelopeName={form.activeEnvelope.name}
              quickTemplates={quickTemplates}
              onApplyQuickTemplate={form.handleApplyQuickTemplate}
              onDeleteQuickTemplate={onDeleteQuickTemplate}
              onSaveQuickTemplate={form.handleSaveTemplate}
              savingTemplate={form.savingTemplate}
              envelopes={envelopes}
              canSplit={envelopes.length >= 2 && Boolean(onSplitSubmit)}
              isSplitMode={form.isSplitMode}
              splitParts={form.splitParts}
              splitRemainingToAllocate={form.splitRemainingToAllocate}
              onToggleSplitMode={form.handleToggleSplitMode}
              onChangeSplitParts={form.setSplitParts}
              notes={form.notes}
              onChangeNotes={form.setNotes}
              tags={form.tags}
              onChangeTags={form.setTags}
              isReimbursementExpected={form.isReimbursementExpected}
              onChangeReimbursementExpected={form.setIsReimbursementExpected}
              reimbursementExpectedInput={form.reimbursementExpectedInput}
              onChangeReimbursementExpectedInput={form.setReimbursementExpectedInput}
              reimbursementFrom={form.reimbursementFrom}
              onChangeReimbursementFrom={form.setReimbursementFrom}
            />
          </div>
        </div>

      </form>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/transactions/CsvImportSheet.tsx`

```tsx
import { CheckCircle2, FileSpreadsheet, Trash2, Upload } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { formatCurrency } from '../../utils/format';
import {
  buildClientDedupKey,
  parseBankStatement,
  type ParsedBankOperation
} from '../../utils/csvParser';
import { suggestEnvelope } from '../../utils/smartCategorizer';
import {
  importTransactions,
  type ImportTransactionsResponse
} from '../../services/transaction.service';
import type { EnvelopeItem as Envelope, TransactionItem as Transaction } from '../../types/budget.types';

export interface CsvImportSheetProps {
  isOpen: boolean;
  onClose: () => void;
  periodId: string;
  envelopes: Envelope[];
  existingTransactions: Transaction[];
  onImported: (result: ImportTransactionsResponse) => void;
}

interface SortableOperation extends ParsedBankOperation {
  selectedEnvelopeId: string;
  excluded: boolean;
  isDuplicate: boolean;
}

export function CsvImportSheet({
  isOpen,
  onClose,
  periodId,
  envelopes,
  existingTransactions,
  onImported
}: CsvImportSheetProps) {
  const { t } = useTranslation('transactionsDomain');
  const [operations, setOperations] = useState<SortableOperation[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const existingKeys = useMemo(() => {
    return new Set(
      existingTransactions.map((tx) => buildClientDedupKey(tx.date, tx.amount, tx.label))
    );
  }, [existingTransactions]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setError(null);
    setFileName(file.name);

    try {
      const text = await file.text();
      const parsed = parseBankStatement(text, envelopes, existingTransactions);
      if (parsed.length === 0) {
        setOperations([]);
        setError(t('csvNoOperationsError'));
        return;
      }

      const defaultEnvelopeId = envelopes[0]?.id ?? '';
      const historySamples = existingTransactions.map((tx) => ({
        label: tx.label,
        envelopeId: tx.envelopeId,
        type: tx.type === 'income' ? ('income' as const) : ('expense' as const)
      }));
      setOperations(
        parsed.map((op) => {
          const isDuplicate = existingKeys.has(op.dedupKey);
          const smartMatch = !op.suggestedEnvelopeId
            ? suggestEnvelope({
                rawLabel: op.label,
                amount: op.amount,
                transactionType: 'expense',
                envelopes,
                history: historySamples
              })
            : null;
          return {
            ...op,
            selectedEnvelopeId:
              op.suggestedEnvelopeId ?? smartMatch?.envelopeId ?? defaultEnvelopeId,
            excluded: isDuplicate,
            isDuplicate
          };
        })
      );
    } catch {
      setError(t('csvReadError'));
    }
  };

  const activeOperations = useMemo(
    () => operations.filter((op) => !op.excluded && op.selectedEnvelopeId),
    [operations]
  );

  const handleToggleExclude = (id: string) => {
    setOperations((prev) =>
      prev.map((op) => (op.id === id ? { ...op, excluded: !op.excluded } : op))
    );
  };

  const handleEnvelopeChange = (id: string, envelopeId: string) => {
    setOperations((prev) =>
      prev.map((op) => (op.id === id ? { ...op, selectedEnvelopeId: envelopeId } : op))
    );
  };

  const handleSubmit = async () => {
    if (activeOperations.length === 0 || submitting) {
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const response = await importTransactions(
        periodId,
        activeOperations.map((op) => ({
          envelopeId: op.selectedEnvelopeId,
          amount: op.amount,
          label: op.label,
          date: op.date
        }))
      );
      onImported(response);
      setOperations([]);
      setFileName(null);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('csvImportError'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('csvSheetTitle')}>
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('csvDescription')}
        </p>

        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-4 text-center transition hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-blue-500">
          <Upload className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {fileName ? fileName : t('csvChooseFile')}
          </span>
          <input
            type="file"
            accept=".csv,.ofx,text/csv"
            onChange={handleFileChange}
            className="sr-only"
            aria-label={t('csvFileInputAria')}
          />
        </label>

        {error && (
          <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
            {error}
          </p>
        )}

        {operations.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                {t('csvSortBoxHeader', { count: activeOperations.length })}
              </span>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {operations.map((op) => (
                <div
                  key={op.id}
                  className={`rounded-2xl border p-3 transition ${
                    op.excluded
                      ? 'border-slate-200 bg-slate-50/50 opacity-60 dark:border-slate-800 dark:bg-slate-900/40'
                      : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {op.label}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {op.date} · {formatCurrency(op.amount)}
                        {op.isDuplicate && (
                          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                            {t('csvDuplicateBadge')}
                          </span>
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleExclude(op.id)}
                      aria-label={
                        op.excluded
                          ? t('csvIncludeAria', { label: op.label })
                          : t('csvExcludeAria', { label: op.label })
                      }
                      className={`rounded-xl p-1.5 text-xs font-medium transition ${
                        op.excluded
                          ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                          : 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300'
                      }`}
                    >
                      {op.excluded ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {!op.excluded && (
                    <div className="mt-2">
                      <select
                        value={op.selectedEnvelopeId}
                        onChange={(e) => handleEnvelopeChange(op.id, e.target.value)}
                        aria-label={t('csvEnvelopeForAria', { label: op.label })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        {envelopes.map((env) => (
                          <option key={env.id} value={env.id}>
                            {env.icon} {env.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={activeOperations.length === 0 || submitting}
          className="w-full rounded-2xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting
            ? t('csvImportingButton')
            : activeOperations.length > 1
              ? t('csvImportPlural', { count: activeOperations.length })
              : t('csvImportSingular', { count: activeOperations.length })}
        </button>
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/transactions/EnvelopeDetailPage.tsx`

```tsx
import { ArrowLeft, Settings } from 'lucide-react';
import { lazy, Suspense, useMemo, useState } from 'react';
import { BottomNav, type TabId } from '../../components/layout/BottomNav';
import {
  QuickAddButton,
  type QuickAddRadialAction
} from '../../components/layout/QuickAddButton';
import type { NavBadgesMap } from '../../utils/navBadges';
import { Card } from '../../components/ui/Card';
import { ListFilterBar } from '../../components/ui/ListFilterBar';
import { RingGauge } from '../../components/ui/RingGauge';
import { useTranslation } from '../../i18n';
import type {
  EnvelopeHistoryResponse,
  EnvelopePaceComparisonResponse
} from '../../services/envelope.service';
import type { BudgetMember, EnvelopeItem, TransactionItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { EnvelopeSettingsSheet } from './EnvelopeSettingsSheet';
import { EnvelopeTrendCard } from './EnvelopeTrendCard';
import { TransactionHistory } from './TransactionHistory';

const CoverOverspendSheet = lazy(() =>
  import('../budget/CoverOverspendSheet').then((m) => ({ default: m.CoverOverspendSheet }))
);

export interface EnvelopeDetailPageProps {
  envelope: EnvelopeItem;
  allEnvelopes: EnvelopeItem[];
  transactions: TransactionItem[];
  paceComparison?: EnvelopePaceComparisonResponse | null;
  history?: EnvelopeHistoryResponse | null;
  historyMonths?: 6 | 12;
  onChangeHistoryMonths?: (months: 6 | 12) => void;
  members: BudgetMember[];
  currentUserId: string;
  isSharedBudget: boolean;
  isLoadingTransactions?: boolean;
  isRebalancing?: boolean;
  isDeletingEnvelope?: boolean;
  deletingTransactionId?: string | null;
  isDuplicatingTransaction?: boolean;
  onBack: () => void;
  onAddExpense: () => void;
  onEditExpense: (transaction: TransactionItem) => void;
  onDuplicateExpense?: (transaction: TransactionItem) => Promise<void> | void;
  onDeleteExpense: (transactionId: string) => Promise<void> | void;
  onEditEnvelope: (envelope: EnvelopeItem) => void;
  onRebalanceEnvelope: (
    sourceEnvelopeId: string,
    targetEnvelopeId: string,
    amount: number
  ) => Promise<void> | void;
  onCoverOverspend?: (
    transfers: Array<{ sourceEnvelopeId: string; amount: number }>
  ) => Promise<void>;
  onTransferToSavings?: (envelope: EnvelopeItem) => void;
  onCoverFromSavings?: (envelope: EnvelopeItem, deficit: number) => void;
  onDeleteEnvelope: (envelopeId: string) => Promise<void> | void;
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
  navBadges?: NavBadgesMap;
  fabRadialActions?: QuickAddRadialAction[];
}

/**
 * Page dédiée au détail d'une enveloppe variable (vue plein écran contrôlée par état).
 */
export function EnvelopeDetailPage({
  envelope,
  allEnvelopes,
  transactions,
  paceComparison = null,
  history = null,
  historyMonths = 6,
  onChangeHistoryMonths,
  members,
  currentUserId,
  isSharedBudget,
  isRebalancing = false,
  isDeletingEnvelope = false,
  deletingTransactionId = null,
  isDuplicatingTransaction = false,
  onBack,
  onAddExpense,
  onEditExpense,
  onDuplicateExpense,
  onDeleteExpense,
  onEditEnvelope,
  onRebalanceEnvelope,
  onCoverOverspend,
  onTransferToSavings,
  onCoverFromSavings,
  onDeleteEnvelope,
  activeTab = 'enveloppes',
  onTabChange,
  navBadges,
  fabRadialActions
}: EnvelopeDetailPageProps) {
  const { t } = useTranslation('transactionsDomain');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCoverSheetOpen, setIsCoverSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc'>(
    'date_desc'
  );
  const [memberFilter, setMemberFilter] = useState<string>('all');

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = transactions.filter((tx) => {
      if (isSharedBudget && memberFilter !== 'all' && tx.paidByUserId !== memberFilter) {
        return false;
      }
      if (
        query &&
        !tx.label.toLowerCase().includes(query) &&
        !(tx.notes ?? '').toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'date_asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'amount_desc') return b.amount - a.amount;
      if (sortBy === 'amount_asc') return a.amount - b.amount;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [isSharedBudget, memberFilter, searchQuery, sortBy, transactions]);

  const filteredTotal = useMemo(
    () =>
      Math.round(
        filteredTransactions.reduce(
          (acc, tx) =>
            tx.type === 'income'
              ? acc - tx.amount
              : acc + Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)),
          0
        ) * 100
      ) / 100,
    [filteredTransactions]
  );

  const allocated = envelope.allocatedAmount;
  const rollover = envelope.rolloverAmount ?? 0;
  const available = Number((allocated + rollover).toFixed(2));
  const spent = envelope.spentOrPaidAmount;
  const remaining = Number((available - spent).toFixed(2));
  const isOver = remaining < 0;
  const accentColor = isOver ? '#EF4444' : envelope.color;

  const otherEnvelopes = allEnvelopes.filter((item) => item.id !== envelope.id);

  return (
    <div className="animate-eparnio-page-push mx-auto flex min-h-dvh w-full max-w-md flex-col bg-eparnio-bg pb-24 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 bg-eparnio-bg/85 px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md dark:bg-slate-950/85">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('backToEnvelopesAria')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <h1
          className="flex min-w-0 items-center gap-2 truncate px-2 text-lg font-bold"
          style={{ color: accentColor }}
        >
          <span aria-hidden="true" className="text-xl">
            {envelope.icon}
          </span>
          <span className="truncate">{envelope.name}</span>
        </h1>

        <button
          type="button"
          onClick={() => setIsSettingsOpen(true)}
          aria-label={t('envelopeSettingsAria')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <Settings className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <main className="flex-1 space-y-5 px-4 pt-2">
        <Card className="p-5">
          <p className="text-center text-sm font-semibold text-slate-700 dark:text-slate-200">
            {t('remainingInEnvelopeHeading')}
          </p>

          <div className="mt-3 flex justify-center">
            <RingGauge
              value={spent}
              max={available > 0 ? available : 1}
              label={t('spentLabel')}
              size={172}
              strokeWidth={15}
              accentColor={spent < 0 ? '#10B981' : isOver ? '#EF4444' : undefined}
            />
          </div>

          {paceComparison?.hasComparison ? (
            <div className="mt-3 flex justify-center">
              <span
                data-testid="envelope-pace-badge"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  paceComparison.delta < 0
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : paceComparison.delta > 0
                      ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span aria-hidden="true">
                  {paceComparison.delta < 0 ? '📉' : paceComparison.delta > 0 ? '📈' : '⚖️'}
                </span>
                {paceComparison.delta === 0 ? (
                  <span>
                    {paceComparison.isFullPeriod
                      ? t('paceSameFullPeriod')
                      : t('paceSameAtDay', { day: paceComparison.dayOffset })}
                  </span>
                ) : (
                  <>
                    <span className="privacy-amount tabular-nums">
                      {paceComparison.delta > 0 ? '+' : '−'}
                      {formatCurrency(Math.abs(paceComparison.delta))}
                    </span>
                    <span>
                      {paceComparison.isFullPeriod
                        ? t('paceVsPreviousFullPeriod')
                        : t('paceVsPreviousAtDay', { day: paceComparison.dayOffset })}
                    </span>
                  </>
                )}
              </span>
            </div>
          ) : null}

          {isOver && onCoverOverspend && (
            <div className="mt-4 rounded-2xl border border-rose-200/80 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  {t('overspendAmount', { amount: formatCurrency(Math.abs(available - spent)) })}
                </p>
                <button
                  type="button"
                  onClick={() => setIsCoverSheetOpen(true)}
                  className="shrink-0 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition active:scale-95"
                >
                  {t('coverOverspendButton')}
                </button>
              </div>
            </div>
          )}

          <div className="mt-4">
            <p className="text-center text-sm font-semibold text-slate-700 dark:text-slate-200">
              {t('detailHeading')}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3 text-center">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('goalLabel')}
                </p>
                <p
                  className="mt-0.5 text-sm font-bold tabular-nums"
                  style={{ color: accentColor }}
                >
                  {formatCurrency(allocated)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('remainingLabel')}
                </p>
                <p
                  className="mt-0.5 text-sm font-bold tabular-nums"
                  style={{ color: accentColor }}
                >
                  {formatCurrency(remaining)}
                </p>
              </div>
            </div>
            {rollover !== 0 ? (
              <p className="mt-2.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
                {t('rolloverBreakdown', {
                  allocated: formatCurrency(allocated),
                  rolloverSigned:
                    rollover > 0
                      ? `+ ${formatCurrency(rollover)}`
                      : `− ${formatCurrency(Math.abs(rollover))}`,
                  spent: formatCurrency(spent)
                })}
              </p>
            ) : null}
          </div>
        </Card>

        <EnvelopeTrendCard
          history={history}
          months={historyMonths}
          onChangeMonths={onChangeHistoryMonths}
          accentColor={accentColor}
        />

        <section className="space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            {t('expenseHistoryHeading')}
          </h2>
          {transactions.length > 0 ? (
            <ListFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder={t('searchExpensePlaceholder')}
              sortOptions={[
                { value: 'date_desc', label: t('sortNewest') },
                { value: 'date_asc', label: t('sortOldest') },
                { value: 'amount_desc', label: t('sortAmountDesc') },
                { value: 'amount_asc', label: t('sortAmountAsc') }
              ]}
              sortBy={sortBy}
              onSortChange={(val) =>
                setSortBy(val as 'date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc')
              }
              filterPills={
                isSharedBudget
                  ? [
                      { value: 'all', label: t('filterAll') },
                      ...members.map((m) => ({
                        value: m.userId,
                        label: `${m.avatarEmoji} ${m.displayName}`
                      }))
                    ]
                  : undefined
              }
              filterValue={memberFilter}
              onFilterChange={setMemberFilter}
              isFilterActive={Boolean(
                searchQuery.trim() || memberFilter !== 'all' || sortBy !== 'date_desc'
              )}
              resultCount={filteredTransactions.length}
              resultTotalFormatted={formatCurrency(filteredTotal)}
              onReset={() => {
                setSearchQuery('');
                setMemberFilter('all');
                setSortBy('date_desc');
              }}
            />
          ) : null}
          <TransactionHistory
            transactions={filteredTransactions}
            members={members}
            currentUserId={currentUserId}
            isSharedBudget={isSharedBudget}
            isDeleting={Boolean(deletingTransactionId)}
            isDuplicating={isDuplicatingTransaction}
            onAddTransaction={transactions.length === 0 ? onAddExpense : undefined}
            onEditTransaction={onEditExpense}
            onDuplicateTransaction={onDuplicateExpense}
            onDeleteTransaction={onDeleteExpense}
          />
        </section>
      </main>

      {onTabChange ? (
        <BottomNav
          activeTab={activeTab}
          onChange={onTabChange}
          badges={navBadges}
          actionSlot={
            <QuickAddButton
              variant="docked"
              onClick={onAddExpense}
              ariaLabel={t('addExpenseInEnvelopeAria', { name: envelope.name })}
              radialActions={fabRadialActions}
            />
          }
        />
      ) : (
        <div className="fixed bottom-6 right-5 z-30">
          <QuickAddButton
            onClick={onAddExpense}
            ariaLabel={t('addExpenseInEnvelopeAria', { name: envelope.name })}
          />
        </div>
      )}

      <EnvelopeSettingsSheet
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        envelope={envelope}
        otherEnvelopes={otherEnvelopes}
        allocated={allocated}
        remaining={remaining}
        isRebalancing={isRebalancing}
        isDeletingEnvelope={isDeletingEnvelope}
        onEditEnvelope={onEditEnvelope}
        onRebalanceEnvelope={onRebalanceEnvelope}
        onTransferToSavings={onTransferToSavings}
        onDeleteEnvelope={onDeleteEnvelope}
      />

      {onCoverOverspend && isCoverSheetOpen && (
        <Suspense fallback={null}>
          <CoverOverspendSheet
            isOpen={isCoverSheetOpen}
            onClose={() => setIsCoverSheetOpen(false)}
            targetEnvelope={envelope}
            allEnvelopes={allEnvelopes}
            onConfirmTransfer={onCoverOverspend}
            onCoverFromSavings={
              onCoverFromSavings
                ? (env, deficit) => {
                    setIsCoverSheetOpen(false);
                    onCoverFromSavings(env, deficit);
                  }
                : undefined
            }
          />
        </Suspense>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/EnvelopeSettingsSheet.tsx`

```tsx
import { ArrowLeftRight, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeSettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  envelope: EnvelopeItem;
  otherEnvelopes: EnvelopeItem[];
  allocated: number;
  remaining: number;
  isRebalancing: boolean;
  isDeletingEnvelope: boolean;
  onEditEnvelope: (envelope: EnvelopeItem) => void;
  onRebalanceEnvelope: (
    sourceEnvelopeId: string,
    targetEnvelopeId: string,
    amount: number
  ) => Promise<void> | void;
  onTransferToSavings?: (envelope: EnvelopeItem) => void;
  onDeleteEnvelope: (envelopeId: string) => Promise<void> | void;
}

export function EnvelopeSettingsSheet({
  isOpen,
  onClose,
  envelope,
  otherEnvelopes,
  allocated,
  remaining,
  isRebalancing,
  isDeletingEnvelope,
  onEditEnvelope,
  onRebalanceEnvelope,
  onTransferToSavings,
  onDeleteEnvelope
}: EnvelopeSettingsSheetProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');
  const [showRebalance, setShowRebalance] = useState(false);
  const [targetEnvelopeId, setTargetEnvelopeId] = useState('');
  const [rebalanceAmount, setRebalanceAmount] = useState('');
  const [rebalanceError, setRebalanceError] = useState<string | null>(null);
  const [confirmDeleteEnvelope, setConfirmDeleteEnvelope] = useState(false);

  const activeTargetId =
    targetEnvelopeId && otherEnvelopes.some((item) => item.id === targetEnvelopeId)
      ? targetEnvelopeId
      : (otherEnvelopes[0]?.id ?? '');

  const handleClose = () => {
    setShowRebalance(false);
    setConfirmDeleteEnvelope(false);
    setRebalanceError(null);
    onClose();
  };

  const handleRebalanceSubmit = async () => {
    setRebalanceError(null);
    const parsed = Number.parseFloat(rebalanceAmount.replace(',', '.'));
    if (!activeTargetId) {
      setRebalanceError(t('rebalanceNoOtherEnvelope'));
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setRebalanceError(t('rebalanceAmountPositive'));
      return;
    }
    if (parsed > allocated) {
      setRebalanceError(t('rebalanceExceedsBudget'));
      return;
    }

    await onRebalanceEnvelope(envelope.id, activeTargetId, parsed);
    setRebalanceAmount('');
    handleClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={handleClose}
      title={t('settingsSheetTitle', { name: envelope.name })}
    >
      <div className="space-y-3">
        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={() => {
            handleClose();
            onEditEnvelope(envelope);
          }}
        >
          <Pencil className="mr-2 h-4 w-4" aria-hidden="true" />
          {t('envelopeEditTitle')}
        </Button>

        {otherEnvelopes.length > 0 && (
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              setShowRebalance((prev) => !prev);
              setRebalanceError(null);
            }}
          >
            <ArrowLeftRight className="mr-2 h-4 w-4" aria-hidden="true" />
            {t('rebalanceWithOtherButton')}
          </Button>
        )}

        {onTransferToSavings && remaining > 0 && (
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              handleClose();
              onTransferToSavings(envelope);
            }}
          >
            <ArrowLeftRight className="mr-2 h-4 w-4" aria-hidden="true" />
            {tCommon('envelopeSavingsTransfer.transferToSavingsCta')}
          </Button>
        )}

        {showRebalance && otherEnvelopes.length > 0 && (
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div>
              <label
                htmlFor="rebalance-target-page"
                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('transferToLabel')}
              </label>
              <select
                id="rebalance-target-page"
                value={activeTargetId}
                onChange={(event) => setTargetEnvelopeId(event.target.value)}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              >
                {otherEnvelopes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.icon} {item.name} ({formatCurrency(item.allocatedAmount)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="rebalance-amount-page"
                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('transferAmountLabel')}
              </label>
              <input
                id="rebalance-amount-page"
                type="text"
                inputMode="decimal"
                value={rebalanceAmount}
                onChange={(event) => setRebalanceAmount(event.target.value)}
                placeholder={t('transferAmountPlaceholder')}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              />
            </div>
            {rebalanceError && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {rebalanceError}
              </p>
            )}
            <Button
              type="button"
              variant="primary"
              fullWidth
              disabled={isRebalancing}
              onClick={() => void handleRebalanceSubmit()}
            >
              {isRebalancing ? t('transferringButton') : t('confirmTransferButton')}
            </Button>
          </div>
        )}

        {!confirmDeleteEnvelope ? (
          <Button
            type="button"
            variant="danger"
            fullWidth
            onClick={() => setConfirmDeleteEnvelope(true)}
          >
            <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
            {t('deleteEnvelopeButton')}
          </Button>
        ) : (
          <div className="space-y-2 rounded-2xl border border-red-200 bg-red-50 p-3 dark:border-red-900/50 dark:bg-red-950/30">
            <p className="text-xs font-medium text-red-700 dark:text-red-300">
              {t('confirmDeleteEnvelopeMessage')}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                fullWidth
                onClick={() => setConfirmDeleteEnvelope(false)}
              >
                {t('cancelButton')}
              </Button>
              <Button
                type="button"
                variant="danger"
                fullWidth
                disabled={isDeletingEnvelope}
                onClick={() => void onDeleteEnvelope(envelope.id)}
              >
                {isDeletingEnvelope ? t('deletingButton') : t('deleteButton')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
```

---

## `frontend/src/features/transactions/EnvelopeTrendCard.tsx`

```tsx
import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import type { EnvelopeHistoryResponse } from '../../services/envelope.service';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeTrendCardProps {
  history: EnvelopeHistoryResponse | null;
  months: 6 | 12;
  onChangeMonths?: (months: 6 | 12) => void;
  accentColor?: string;
}

/**
 * Carte compacte affichant la tendance des dépenses d'une enveloppe sur 6 ou 12 mois
 * (sparkline SVG native + ligne de moyenne mensuelle + détail au tap sur un mois).
 */
export function EnvelopeTrendCard({
  history,
  months,
  onChangeMonths,
  accentColor = '#7C3AED'
}: EnvelopeTrendCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(null);
  }, [history?.points.length, months]);

  if (!history || history.monthsWithData < 2 || history.points.length < 2) {
    return null;
  }

  const { points, averageSpent, maxSpent } = history;
  const activeIndex =
    selectedIndex !== null && selectedIndex < points.length ? selectedIndex : points.length - 1;
  const activePoint = points[activeIndex];

  const width = 280;
  const height = 76;
  const padX = 12;
  const padY = 10;
  const usableWidth = width - padX * 2;
  const usableHeight = height - padY * 2;
  const scaleMax = Math.max(maxSpent, averageSpent, 1);

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * usableWidth;
    const y = padY + usableHeight - (Math.max(0, pt.spentAmount) / scaleMax) * usableHeight;
    return { x, y, pt };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const avgY = padY + usableHeight - (Math.max(0, averageSpent) / scaleMax) * usableHeight;

  return (
    <Card className="p-4" data-testid="envelope-trend-card">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Tendance ({months} mois)
          </p>
          <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
            Moy. :{' '}
            <span className="privacy-amount tabular-nums" style={{ color: accentColor }}>
              {formatCurrency(averageSpent)}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/mois</span>
          </p>
        </div>

        {onChangeMonths ? (
          <div
            role="group"
            aria-label="Période de tendance"
            className="inline-flex rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800"
          >
            {([6, 12] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={months === option}
                onClick={() => onChangeMonths(option)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  months === option
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {option}M
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-20 w-full overflow-visible"
          role="img"
          aria-label={`Évolution des dépenses sur ${months} mois`}
        >
          <line
            x1={padX}
            y1={avgY}
            x2={width - padX}
            y2={avgY}
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeWidth="1.25"
            className="text-slate-300 dark:text-slate-600"
          />
          <polyline
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />
          {coords.map(({ x, y, pt }, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <circle
                key={`${pt.year}-${pt.month}`}
                cx={x}
                cy={y}
                r={isSelected ? 5 : 3}
                fill={isSelected ? accentColor : '#FFFFFF'}
                stroke={accentColor}
                strokeWidth="2"
                className="cursor-pointer transition-all"
                onClick={() => setSelectedIndex(idx)}
              />
            );
          })}
        </svg>

        <div
          className="mt-1 grid gap-1"
          style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}
        >
          {points.map((pt, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${pt.year}-${pt.month}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isSelected}
                className={`rounded-lg py-0.5 text-center text-[10px] font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#7C3AED] text-white shadow-xs dark:bg-violet-500 dark:text-white'
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {pt.label}
              </button>
            );
          })}
        </div>
      </div>

      {activePoint ? (
        <div
          data-testid="envelope-trend-selected"
          className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/70"
        >
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {activePoint.label} {activePoint.year}
            {activePoint.isCurrent ? ' (en cours)' : ''}
          </span>
          <span className="privacy-amount font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {formatCurrency(activePoint.spentAmount)}{' '}
            <span className="font-normal text-slate-500 dark:text-slate-400">
              / {formatCurrency(activePoint.allocatedAmount)}
            </span>
          </span>
        </div>
      ) : null}
    </Card>
  );
}
```

---

## `frontend/src/features/transactions/QuickDateChips.tsx`

```tsx
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { formatFullDate } from '../../utils/format';

function toLocalDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface QuickDateChipsProps {
  value: string;
  onChange: (nextDate: string) => void;
}

/**
 * Sélecteur de date 1-tap (« Aujourd'hui | Hier | 📅 Autre »)
 * affichant l'input date natif uniquement lorsque « Autre » est actif.
 */
export function QuickDateChips({ value, onChange }: QuickDateChipsProps) {
  const { t } = useTranslation('common');
  const todayStr = toLocalDateStr(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = toLocalDateStr(yesterdayDate);

  const isToday = value === todayStr;
  const isYesterday = value === yesterdayStr;
  const [showCustomInput, setShowCustomInput] = useState(!isToday && !isYesterday);

  const isCustomActive = showCustomInput || (!isToday && !isYesterday);

  return (
    <div className="space-y-2 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div
        role="group"
        aria-label={t('quickDate.groupAria')}
        className="grid grid-cols-3 gap-1.5"
      >
        <button
          type="button"
          aria-pressed={isToday && !showCustomInput}
          onClick={() => {
            setShowCustomInput(false);
            onChange(todayStr);
          }}
          className={`min-h-10 rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors ${
            isToday && !showCustomInput
              ? 'bg-violet-600 text-white shadow-sm dark:bg-violet-500'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {t('quickDate.today')}
        </button>

        <button
          type="button"
          aria-pressed={isYesterday && !showCustomInput}
          onClick={() => {
            setShowCustomInput(false);
            onChange(yesterdayStr);
          }}
          className={`min-h-10 rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors ${
            isYesterday && !showCustomInput
              ? 'bg-violet-600 text-white shadow-sm dark:bg-violet-500'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {t('quickDate.yesterday')}
        </button>

        <button
          type="button"
          aria-pressed={isCustomActive}
          onClick={() => setShowCustomInput((prev) => !prev)}
          className={`inline-flex min-h-10 items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors ${
            isCustomActive
              ? 'bg-violet-600 text-white shadow-sm dark:bg-violet-500'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{t('quickDate.other')}</span>
        </button>
      </div>

      {isCustomActive && (
        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {value ? formatFullDate(`${value}T12:00:00.000Z`) : ''}
          </span>
          <input
            type="date"
            aria-label={t('quickDate.pickOtherAria')}
            value={value}
            onChange={(event) => {
              if (event.target.value) {
                onChange(event.target.value);
              }
            }}
            className="min-h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/ReceiptScanButton.tsx`

```tsx
import { Camera, Loader2, ShieldCheck, X } from 'lucide-react';
import { type ChangeEvent, useRef } from 'react';
import { useReceiptScanner } from '../../hooks/useReceiptScanner';
import { useTranslation } from '../../i18n';
import { formatCurrency } from '../../utils/format';
import type { ParsedReceipt } from '../../utils/parseReceiptText';

export interface ReceiptScanButtonProps {
  onResult: (result: ParsedReceipt) => void;
  onSelectCandidateAmount?: (amount: number) => void;
  disabled?: boolean;
  compact?: boolean;
}

/**
 * Bouton de scan de ticket de caisse par OCR 100 % local (caméra mobile / galerie).
 * Affiche la progression, permet d'annuler et propose des chips de montants alternatifs.
 */
export function ReceiptScanButton({
  onResult,
  onSelectCandidateAmount,
  disabled = false,
  compact = false
}: ReceiptScanButtonProps) {
  const { t } = useTranslation('transactionsDomain');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { scanFile, cancelScan, isScanning, progress, error, lastResult } = useReceiptScanner();

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Permet de re-sélectionner le même fichier si besoin
    event.target.value = '';
    if (!file) return;

    const parsed = await scanFile(file);
    if (parsed && (parsed.amount !== null || parsed.merchant || parsed.date)) {
      onResult(parsed);
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
        aria-label={t('receiptInputAria')}
      />

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled || isScanning}
          onClick={() => inputRef.current?.click()}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 shadow-xs transition hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:bg-slate-700 ${
            compact ? 'px-2.5 py-1.5 text-xs' : 'w-full px-3 py-2 text-xs'
          }`}
          aria-label={t('receiptScanAria')}
        >
          {isScanning ? (
            <Loader2 className="h-4 w-4 animate-spin text-blue-600 dark:text-blue-400" aria-hidden="true" />
          ) : (
            <Camera className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          )}
          <span>{isScanning ? t('receiptReadingProgress', { progress }) : t('receiptScanButton')}</span>
        </button>

        {isScanning && (
          <button
            type="button"
            onClick={cancelScan}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            {t('cancelButton')}
          </button>
        )}
      </div>

      {isScanning && (
        <div className="space-y-1">
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
            role="progressbar"
            aria-label={t('receiptProgressAria')}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-200 dark:bg-blue-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
            {t('receiptLocalPrivacyHint')}
          </p>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
        >
          {error}
        </p>
      )}

      {!isScanning && lastResult && lastResult.candidateAmounts.length > 1 && onSelectCandidateAmount && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t('receiptOtherAmounts')}
          </span>
          {lastResult.candidateAmounts.map((candidate) => (
            <button
              key={candidate}
              type="button"
              onClick={() => onSelectCandidateAmount(candidate)}
              className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-blue-700 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
            >
              {formatCurrency(candidate)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/TransactionHistory.tsx`

```tsx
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
```

---

## `frontend/src/features/transactions/add-expense/EnvelopeChipsSelector.tsx`

```tsx
import { Sparkles } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem } from '../../../types/budget.types';
import { sortEnvelopesByUsage } from '../../../utils/envelopeUsage';
import { triggerHaptic } from '../../../utils/haptics';

export interface EnvelopeChipsSelectorProps {
  envelopes: EnvelopeItem[];
  activeEnvelopeId: string;
  suggestedEnvelopeId?: string | null;
  onSelect: (envelopeId: string) => void;
}

/**
 * Sélecteur horizontal de puces d'enveloppes dans le tiroir de saisie de dépense.
 */
export function EnvelopeChipsSelector({
  envelopes,
  activeEnvelopeId,
  suggestedEnvelopeId,
  onSelect
}: EnvelopeChipsSelectorProps) {
  const { t } = useTranslation('transactionsDomain');
  const orderedEnvelopes = useMemo(() => sortEnvelopesByUsage(envelopes), [envelopes]);

  return (
    <div
      role="radiogroup"
      aria-label={t('envelopeSelectLabel')}
      className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
    >
      {orderedEnvelopes.map((env) => {
        const isSelected = env.id === activeEnvelopeId;
        const isSuggested = isSelected && suggestedEnvelopeId === env.id;
        return (
          <button
            key={env.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => {
              onSelect(env.id);
              triggerHaptic('light');
            }}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              isSelected
                ? 'border-violet-500 bg-violet-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">{env.icon}</span>
            <span>{env.name}</span>
            {isSuggested ? (
              <span title="Enveloppe suggérée automatiquement" className="inline-flex">
                <Sparkles
                  data-testid="envelope-suggested-badge"
                  className="h-3 w-3 shrink-0 text-violet-100"
                  aria-hidden="true"
                />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/ExpenseAdvancedOptions.tsx`

```tsx
import { ArrowUpRight, RotateCcw, Star, X } from 'lucide-react';
import { useId } from 'react';
import { TagInput } from '../../../components/ui/TagInput';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem, QuickTemplateItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';
import { QuickDateChips } from '../QuickDateChips';
import { SplitExpenseSection } from './SplitExpenseSection';

export interface ExpenseAdvancedOptionsProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  dateValue: string;
  onChangeDate: (value: string) => void;
  transactionType: 'expense' | 'income';
  onChangeTransactionType: (type: 'expense' | 'income') => void;
  isEditing: boolean;
  label: string;
  numericAmount: number;
  activeEnvelopeName: string;
  quickTemplates: QuickTemplateItem[];
  onApplyQuickTemplate: (template: QuickTemplateItem) => void;
  onDeleteQuickTemplate?: (templateId: string) => Promise<void>;
  onSaveQuickTemplate?: () => Promise<void>;
  savingTemplate: boolean;
  envelopes: EnvelopeItem[];
  canSplit: boolean;
  isSplitMode: boolean;
  splitParts: Array<{ envelopeId: string; amount: string }>;
  splitRemainingToAllocate: number;
  onToggleSplitMode: () => void;
  onChangeSplitParts: (
    updater: (
      prev: Array<{ envelopeId: string; amount: string }>
    ) => Array<{ envelopeId: string; amount: string }>
  ) => void;
  notes: string;
  onChangeNotes: (value: string) => void;
  tags: string[];
  onChangeTags: (tags: string[]) => void;
  isReimbursementExpected: boolean;
  onChangeReimbursementExpected: (checked: boolean) => void;
  reimbursementExpectedInput: string;
  onChangeReimbursementExpectedInput: (value: string) => void;
  reimbursementFrom: string;
  onChangeReimbursementFrom: (value: string) => void;
}

export function ExpenseAdvancedOptions({
  isOpen,
  onToggleOpen,
  dateValue,
  onChangeDate,
  transactionType,
  onChangeTransactionType,
  isEditing,
  label,
  numericAmount,
  quickTemplates,
  onApplyQuickTemplate,
  onDeleteQuickTemplate,
  onSaveQuickTemplate,
  savingTemplate,
  envelopes,
  canSplit,
  isSplitMode,
  splitParts,
  splitRemainingToAllocate,
  onToggleSplitMode,
  onChangeSplitParts,
  notes,
  onChangeNotes,
  tags,
  onChangeTags,
  isReimbursementExpected,
  onChangeReimbursementExpected,
  reimbursementExpectedInput,
  onChangeReimbursementExpectedInput,
  reimbursementFrom,
  onChangeReimbursementFrom
}: ExpenseAdvancedOptionsProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');
  const notesInputId = useId();
  const notesHintId = useId();
  const isRefund = transactionType === 'income';

  return (
    <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggleOpen}
        className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
      >
        <span>
          {isOpen ? '▾' : '▸'} {tCommon('advancedOptions')}
        </span>
        <span className="text-[11px] font-normal text-slate-400">
          Date, split, favoris, notes…
        </span>
      </button>

      {isOpen && (
        <div className="space-y-3.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          <QuickDateChips value={dateValue} onChange={onChangeDate} />

          <fieldset className="rounded-2xl border border-slate-100 bg-slate-50/70 p-1.5 dark:border-slate-800 dark:bg-slate-800/50">
            <legend className="sr-only">{t('operationTypeLegend')}</legend>
            <div className="grid grid-cols-2 gap-1.5">
              <label
                className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                  !isRefund
                    ? 'bg-[#1D7DFA] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <input
                  type="radio"
                  name="transactionType"
                  value="expense"
                  checked={!isRefund}
                  onChange={() => onChangeTransactionType('expense')}
                  className="sr-only"
                />
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('expenseOption')}</span>
              </label>

              <label
                className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                  isRefund
                    ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <input
                  type="radio"
                  name="transactionType"
                  value="income"
                  checked={isRefund}
                  onChange={() => onChangeTransactionType('income')}
                  className="sr-only"
                />
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('refundOption')}</span>
              </label>
            </div>
          </fieldset>

          {!isEditing && quickTemplates.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Favoris rapides
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-200/80 bg-amber-50/70 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
                  >
                    <button type="button" onClick={() => onApplyQuickTemplate(tpl)}>
                      ⭐ {tpl.label}
                      {tpl.defaultAmount ? ` · ${formatCurrency(tpl.defaultAmount)}` : ''}
                    </button>
                    {onDeleteQuickTemplate && (
                      <button
                        type="button"
                        aria-label={`Supprimer le favori ${tpl.label}`}
                        onClick={() => void onDeleteQuickTemplate(tpl.id)}
                        className="ml-0.5 rounded-full p-0.5 text-amber-700 hover:bg-amber-200/60 dark:text-amber-300"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isEditing && onSaveQuickTemplate && label.trim().length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={savingTemplate}
                onClick={() => void onSaveQuickTemplate()}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/40"
              >
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                {t('saveAsFavoriteButton')}
              </button>
            </div>
          )}

          {!isEditing && canSplit && (
            <SplitExpenseSection
              isSplitMode={isSplitMode}
              splitParts={splitParts}
              splitRemainingToAllocate={splitRemainingToAllocate}
              envelopes={envelopes}
              onToggleSplitMode={onToggleSplitMode}
              onChangeSplitParts={onChangeSplitParts}
            />
          )}

          <div>
            <label
              htmlFor={notesInputId}
              className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              {t('notesOptionalLabel')}
            </label>
            <textarea
              id={notesInputId}
              name="notes"
              rows={2}
              maxLength={300}
              value={notes}
              aria-describedby={notesHintId}
              onChange={(event) => onChangeNotes(event.target.value)}
              placeholder={t('notesPlaceholder')}
              className="mt-1 w-full resize-y bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
            <p
              id={notesHintId}
              className="mt-1 text-right text-[11px] font-medium tabular-nums text-slate-400 dark:text-slate-500"
            >
              {notes.length} / 300
            </p>
          </div>

          <TagInput tags={tags} onChange={onChangeTags} />

          {transactionType === 'expense' && (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-700/80 dark:bg-slate-800/50">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={isReimbursementExpected}
                  onChange={(event) => onChangeReimbursementExpected(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-eparnio-violet focus:ring-eparnio-violet"
                />
                <span>Remboursement attendu</span>
              </label>
              {isReimbursementExpected && (
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Montant attendu (€)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={reimbursementExpectedInput}
                      onChange={(event) => onChangeReimbursementExpectedInput(event.target.value)}
                      placeholder={numericAmount > 0 ? String(numericAmount) : '0,00'}
                      aria-label="Montant attendu"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-eparnio-violet focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      De qui ?
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={reimbursementFrom}
                      onChange={(event) => onChangeReimbursementFrom(event.target.value)}
                      placeholder="Mutuelle, Alex, Pro..."
                      aria-label="Attendu de"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-eparnio-violet focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/ExpenseAmountHeader.tsx`

```tsx
import { NumericKeypad } from '../../../components/ui/NumericKeypad';
import type { EnvelopeAnomalyThreshold } from '../../../services/transaction.service';
import { formatCurrency } from '../../../utils/format';
import { AmountHeroField } from '../../budget/SharedFormFields';

export interface ExpenseAmountHeaderProps {
  amountInput: string;
  onChangeAmount: (value: string) => void;
  numericAmount: number;
  isRefund: boolean;
  isKeypadOpen: boolean;
  onOpenKeypad: () => void;
  onToggleKeypad: () => void;
  projectedRemainingInEnvelope: number;
  envelopeAvailable: number;
  envelopeName: string;
  subtitleText: string;
  isAnomalyWarning: boolean;
  anomalyThreshold?: EnvelopeAnomalyThreshold;
}

export function ExpenseAmountHeader({
  amountInput,
  onChangeAmount,
  numericAmount,
  isRefund,
  isKeypadOpen,
  onOpenKeypad,
  onToggleKeypad,
  projectedRemainingInEnvelope,
  envelopeAvailable,
  envelopeName,
  subtitleText,
  isAnomalyWarning,
  anomalyThreshold
}: ExpenseAmountHeaderProps) {
  return (
    <>
      <div className="space-y-2">
        <div onClick={onOpenKeypad}>
          <AmountHeroField
            value={amountInput}
            onChange={onChangeAmount}
            subtitle=""
            useCustomKeypad
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span
            data-testid="live-remaining-in-envelope"
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
              projectedRemainingInEnvelope < 0
                ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300'
                : (isRefund && numericAmount > 0) ||
                    (envelopeAvailable > 0 &&
                      projectedRemainingInEnvelope / envelopeAvailable >= 0.2)
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
            }`}
          >
            {subtitleText}
          </span>

          <button
            type="button"
            onClick={onToggleKeypad}
            aria-expanded={isKeypadOpen}
            className="inline-flex min-h-7 items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {isKeypadOpen ? 'Masquer clavier ▴' : 'Clavier ▾'}
          </button>
        </div>

        {isAnomalyWarning && anomalyThreshold && (
          <p
            role="status"
            className="mx-auto max-w-xs rounded-xl bg-amber-50 px-3 py-1.5 text-center text-[11px] font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
          >
            ⚠️ Montant inhabituel pour {envelopeName} (médiane{' '}
            {formatCurrency(anomalyThreshold.median)})
          </p>
        )}

        {envelopeAvailable > 0 && (
          <div className="mx-auto h-1.5 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                projectedRemainingInEnvelope < 0
                  ? 'bg-red-500'
                  : projectedRemainingInEnvelope / envelopeAvailable < 0.2
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
              }`}
              style={{
                width: `${Math.min(
                  100,
                  Math.max(
                    0,
                    ((envelopeAvailable - projectedRemainingInEnvelope) / envelopeAvailable) * 100
                  )
                )}%`
              }}
            />
          </div>
        )}
      </div>

      {isKeypadOpen && <NumericKeypad value={amountInput} onChange={onChangeAmount} />}
    </>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/ExpenseLabelSection.tsx`

```tsx
import { Camera, Loader2, Mic, MicOff, ShieldCheck, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import { formatAmountToKeypadString } from '../../../components/ui/NumericKeypad';
import type { QuickAddCaptureMode } from '../../../hooks/useAppModals';
import { useTranslation } from '../../../i18n';
import type { TransactionSuggestion } from '../../../services/transaction.service';
import type { ParsedReceipt } from '../../../utils/parseReceiptText';
import { formatCurrency } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';

export interface ReceiptScannerState {
  isScanning: boolean;
  progress: number;
  error: string | null;
  lastResult: ParsedReceipt | null;
  cancelScan: () => void;
}

export interface SpeechRecognitionState {
  isSupported: boolean;
  isListening: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
}

export interface ExpenseLabelSectionProps {
  isSheetOpen?: boolean;
  initialCaptureMode?: QuickAddCaptureMode | null;
  label: string;
  onChangeLabel: (value: string) => void;
  onFocusLabel: () => void;
  isEditing: boolean;
  isRefund: boolean;
  isSubmitting: boolean;
  receiptScanner: ReceiptScannerState;
  onReceiptFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onSelectCandidateAmount: (amountInput: string) => void;
  speech: SpeechRecognitionState;
  suggestions: TransactionSuggestion[];
  onSelectSuggestion: (suggestion: TransactionSuggestion) => void;
}

export function ExpenseLabelSection({
  isSheetOpen = true,
  initialCaptureMode = null,
  label,
  onChangeLabel,
  onFocusLabel,
  isEditing,
  isRefund,
  isSubmitting,
  receiptScanner,
  onReceiptFileChange,
  onSelectCandidateAmount,
  speech,
  suggestions,
  onSelectSuggestion
}: ExpenseLabelSectionProps) {
  const { t } = useTranslation('transactionsDomain');
  const labelInputId = useId();
  const receiptInputRef = useRef<HTMLInputElement | null>(null);
  const hasTriggeredCaptureRef = useRef(false);
  const [voiceUnsupportedHint, setVoiceUnsupportedHint] = useState(false);

  useEffect(() => {
    if (!isSheetOpen) {
      hasTriggeredCaptureRef.current = false;
      setVoiceUnsupportedHint(false);
      return;
    }

    if (!initialCaptureMode || hasTriggeredCaptureRef.current || isEditing || isRefund) {
      return;
    }

    hasTriggeredCaptureRef.current = true;

    if (initialCaptureMode === 'voice') {
      if (speech.isSupported) {
        if (!speech.isListening) {
          speech.startListening();
        }
      } else {
        setVoiceUnsupportedHint(true);
      }
      return;
    }

    if (initialCaptureMode === 'scan' && !receiptScanner.isScanning) {
      receiptInputRef.current?.click();
    }
  }, [
    isSheetOpen,
    initialCaptureMode,
    isEditing,
    isRefund,
    speech,
    receiptScanner.isScanning
  ]);

  const matchingSuggestions = useMemo(() => {
    const trimmed = label.trim().toLowerCase();
    if (isEditing || !trimmed) return [];
    return suggestions
      .filter((s) => {
        const lower = s.label.toLowerCase();
        return lower.includes(trimmed) && lower !== trimmed;
      })
      .slice(0, 5);
  }, [isEditing, label, suggestions]);

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={labelInputId}
            className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            {t('nameLabel')}
          </label>
          {!isEditing && !isRefund && (
            <div className="flex shrink-0 items-center gap-1.5">
              <input
                ref={receiptInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={onReceiptFileChange}
                className="hidden"
                aria-label={t('receiptInputAria')}
              />
              <button
                type="button"
                disabled={isSubmitting || receiptScanner.isScanning}
                onClick={() => receiptInputRef.current?.click()}
                aria-label={t('receiptScanAria')}
                title={t('receiptScanButton')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-blue-600 transition-colors hover:border-blue-300 hover:bg-blue-50 active:scale-95 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400 dark:hover:border-blue-500/60"
              >
                {receiptScanner.isScanning ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Camera className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {speech.isSupported && (
                <button
                  type="button"
                  onClick={() =>
                    speech.isListening ? speech.stopListening() : speech.startListening()
                  }
                  aria-label={speech.isListening ? t('stopVoiceAria') : t('startVoiceAria')}
                  title={speech.isListening ? t('stopVoiceAria') : t('startVoiceAria')}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors active:scale-95 ${
                    speech.isListening
                      ? 'border-red-500 bg-red-500 text-white'
                      : 'border-slate-200/80 bg-slate-50 text-violet-600 hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-800 dark:text-violet-300 dark:hover:border-violet-500/60'
                  }`}
                >
                  {speech.isListening ? (
                    <MicOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mic className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          )}
        </div>
        <input
          id={labelInputId}
          name="label"
          type="text"
          maxLength={100}
          value={label}
          onFocus={onFocusLabel}
          onChange={(event) => onChangeLabel(event.target.value)}
          placeholder={isRefund ? t('refundNamePlaceholder') : t('expenseNamePlaceholder')}
          className="mt-1 min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
        />

        {receiptScanner.isScanning && (
          <div className="mt-2 space-y-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                {t('receiptReadingProgress', { progress: receiptScanner.progress })}
              </span>
              <button
                type="button"
                onClick={receiptScanner.cancelScan}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                {t('cancelButton')}
              </button>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
              role="progressbar"
              aria-label={t('receiptProgressAria')}
              aria-valuenow={receiptScanner.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-200 dark:bg-blue-400"
                style={{ width: `${receiptScanner.progress}%` }}
              />
            </div>
            <p className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
              {t('receiptLocalPrivacyHint')}
            </p>
          </div>
        )}

        {receiptScanner.error && (
          <p
            role="alert"
            className="mt-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
          >
            {receiptScanner.error}
          </p>
        )}

        {!receiptScanner.isScanning &&
          receiptScanner.lastResult &&
          receiptScanner.lastResult.candidateAmounts.length > 1 && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('receiptOtherAmounts')}
              </span>
              {receiptScanner.lastResult.candidateAmounts.map((candidate) => (
                <button
                  key={candidate}
                  type="button"
                  onClick={() => {
                    onSelectCandidateAmount(formatAmountToKeypadString(candidate));
                    triggerHaptic('light');
                  }}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-bold tabular-nums text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
                >
                  {formatCurrency(candidate)}
                </button>
              ))}
            </div>
          )}

        {speech.isListening && (
          <p className="mt-2 text-[11px] font-semibold text-violet-600 dark:text-violet-300">
            🎤 Écoute en cours…
          </p>
        )}
        {speech.error && (
          <p role="alert" className="mt-2 text-[11px] font-semibold text-red-600 dark:text-red-400">
            {speech.error}
          </p>
        )}
        {voiceUnsupportedHint && !speech.isSupported && (
          <p role="status" className="mt-2 text-[11px] font-medium text-amber-700 dark:text-amber-300">
            La dictée vocale n’est pas disponible sur ce navigateur.
          </p>
        )}
      </div>

      {matchingSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5" aria-label={t('labelSuggestionsAria')}>
          {matchingSuggestions.map((s) => (
            <button
              key={`${s.label}-${s.envelopeName}`}
              type="button"
              onClick={() => onSelectSuggestion(s)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {s.label} · <span className="opacity-75">{s.envelopeName}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/ExpenseSheetFooter.tsx`

```tsx
import { Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { formatCurrency } from '../../../utils/format';

export interface ExpenseSheetFooterProps {
  formId?: string;
  isEditing: boolean;
  isSubmitting: boolean;
  numericAmount: number;
  canDelete: boolean;
  isConfirmingDelete: boolean;
  onStartDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

/**
 * Pied collant de validation et de suppression sécurisée du tiroir de dépense.
 */
export function ExpenseSheetFooter({
  formId,
  isEditing,
  isSubmitting,
  numericAmount,
  canDelete,
  isConfirmingDelete,
  onStartDelete,
  onCancelDelete,
  onConfirmDelete
}: ExpenseSheetFooterProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2">
      <Button type="submit" form={formId} variant="primary" fullWidth disabled={isSubmitting}>
        {isSubmitting
          ? t('savingButton')
          : `${isEditing ? t('saveButton') : t('addButton')}${
              numericAmount > 0 ? ` · ${formatCurrency(numericAmount)}` : ''
            }`}
      </Button>

      {isEditing && canDelete && (
        <div>
          {!isConfirmingDelete ? (
            <Button
              type="button"
              variant="danger"
              fullWidth
              disabled={isSubmitting}
              onClick={onStartDelete}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {t('deleteButton')}
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isSubmitting}
                onClick={onCancelDelete}
              >
                {t('cancelButton')}
              </Button>
              <Button
                type="button"
                variant="danger"
                fullWidth
                disabled={isSubmitting}
                onClick={onConfirmDelete}
              >
                {t('confirmDeleteButton')}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/ExpressInputSection.tsx`

```tsx
import { Sparkles } from 'lucide-react';
import { useTranslation } from '../../../i18n';

export interface ExpressInputSectionProps {
  naturalInput: string;
  onNaturalInputChange: (value: string) => void;
  hasParsedPreview: boolean;
}

export function ExpressInputSection({
  naturalInput,
  onNaturalInputChange,
  hasParsedPreview
}: ExpressInputSectionProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/50">
        <Sparkles className="h-4 w-4 shrink-0 text-violet-500" aria-hidden="true" />
        <input
          type="text"
          value={naturalInput}
          onChange={(e) => onNaturalInputChange(e.target.value)}
          placeholder={t('naturalInputPlaceholder')}
          aria-label={t('naturalInputAria')}
          className="min-h-8 w-full bg-transparent text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
        />
      </div>
      {hasParsedPreview && (
        <p className="text-[11px] font-medium text-violet-600 dark:text-violet-300">
          ✨ Pré-rempli automatiquement depuis la phrase
        </p>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/SplitExpenseSection.tsx`

```tsx
import {
  formatAmountToKeypadString,
  parseAmountString
} from '../../../components/ui/NumericKeypad';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';

export interface SplitPart {
  envelopeId: string;
  amount: string;
}

export interface SplitExpenseSectionProps {
  isSplitMode: boolean;
  splitParts: SplitPart[];
  splitRemainingToAllocate: number;
  envelopes: EnvelopeItem[];
  onToggleSplitMode: () => void;
  onChangeSplitParts: (updater: (prev: SplitPart[]) => SplitPart[]) => void;
}

export function SplitExpenseSection({
  isSplitMode,
  splitParts,
  splitRemainingToAllocate,
  envelopes,
  onToggleSplitMode,
  onChangeSplitParts
}: SplitExpenseSectionProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={onToggleSplitMode}
        aria-pressed={isSplitMode}
        className={`w-full rounded-2xl border px-3 py-2 text-xs font-semibold transition ${
          isSplitMode
            ? 'border-violet-500 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-950/50 dark:text-violet-200'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
        }`}
      >
        {t('splitAcrossEnvelopes')}
      </button>

      {isSplitMode && (
        <div className="space-y-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/40 p-3 dark:border-violet-900/60 dark:bg-violet-950/20">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">
              {t('splitRemainingLabel')}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`tabular-nums ${
                  Math.abs(splitRemainingToAllocate) < 0.01
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {formatCurrency(splitRemainingToAllocate)}
              </span>
              {splitParts.length > 0 && splitRemainingToAllocate > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const lastIdx = splitParts.length - 1;
                    onChangeSplitParts((prev) =>
                      prev.map((p, i) =>
                        i === lastIdx
                          ? {
                              ...p,
                              amount: formatAmountToKeypadString(
                                parseAmountString(p.amount) + splitRemainingToAllocate
                              )
                            }
                          : p
                      )
                    );
                  }}
                  className="rounded-full bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-violet-700"
                >
                  {t('splitCompleteButton')}
                </button>
              )}
            </div>
          </div>

          {splitParts.map((part, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <select
                value={part.envelopeId}
                onChange={(e) =>
                  onChangeSplitParts((prev) =>
                    prev.map((p, i) => (i === idx ? { ...p, envelopeId: e.target.value } : p))
                  )
                }
                aria-label={t('splitEnvelopeAria', { index: idx + 1 })}
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {envelopes.map((env) => (
                  <option key={env.id} value={env.id}>
                    {env.icon} {env.name}
                  </option>
                ))}
              </select>
              <div className="relative w-24 shrink-0">
                <input
                  type="text"
                  inputMode="decimal"
                  value={part.amount}
                  onChange={(e) =>
                    onChangeSplitParts((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, amount: e.target.value } : p))
                    )
                  }
                  placeholder="0,00"
                  aria-label={t('splitAmountAria', { index: idx + 1 })}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-2.5 pr-6 text-right text-xs font-semibold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400"
                >
                  €
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## `frontend/src/features/transactions/add-expense/useAddExpenseForm.ts`

```ts
import { QueryClient, QueryClientContext, useQuery } from '@tanstack/react-query';
import { type ChangeEvent, type FormEvent, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  formatAmountToKeypadString,
  parseAmountString
} from '../../../components/ui/NumericKeypad';
import { useReceiptScanner } from '../../../hooks/useReceiptScanner';
import { useSpeechRecognition } from '../../../hooks/useSpeechRecognition';
import { useTranslation } from '../../../i18n';
import { fetchPayeeRules } from '../../../services/payeeRule.service';
import type {
  EnvelopeAnomalyThreshold,
  SplitTransactionPayload,
  TransactionSuggestion
} from '../../../services/transaction.service';
import type {
  EnvelopeItem,
  QuickTemplateItem,
  TransactionItem
} from '../../../types/budget.types';
import { applyPayeeRules } from '../../../utils/applyPayeeRules';
import { suggestEnvelope } from '../../../utils/smartCategorizer';
import { recordEnvelopeUsage } from '../../../utils/envelopeUsage';
import { formatCurrency, toDateInputValue } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';
import { parseNaturalExpense } from '../../../utils/parseNaturalExpense';
import type { ParsedReceipt } from '../../../utils/parseReceiptText';
import { loadProgressiveDisclosureState } from '../../../utils/progressiveDisclosure';
import type { QuickAddPrefill } from '../../../utils/quickAddDeepLink';
import type { AddExpensePayload } from '../AddExpenseSheet';

function normalizeEnvelopeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface UseAddExpenseFormParams {
  isOpen: boolean;
  onClose: () => void;
  envelope?: EnvelopeItem | null;
  initialPrefill?: QuickAddPrefill | null;
  defaultDate?: string;
  initialTransaction?: TransactionItem | null;
  currentUserId?: string;
  isSharedBudget: boolean;
  envelopes: EnvelopeItem[];
  anomalyThresholds: Record<string, EnvelopeAnomalyThreshold>;
  onSplitSubmit?: (payload: SplitTransactionPayload) => Promise<void>;
  onSaveQuickTemplate?: (payload: {
    label: string;
    envelopeName: string;
    defaultAmount?: number;
  }) => Promise<void>;
  onSubmit: (payload: AddExpensePayload) => Promise<void> | void;
  onDelete?: (transactionId: string) => Promise<void> | void;
}

const FALLBACK_QUERY_CLIENT = new QueryClient();

export function useAddExpenseForm({
  isOpen,
  onClose,
  envelope = null,
  initialPrefill = null,
  defaultDate,
  initialTransaction = null,
  currentUserId,
  isSharedBudget,
  envelopes,
  anomalyThresholds,
  onSplitSubmit,
  onSaveQuickTemplate,
  onSubmit,
  onDelete
}: UseAddExpenseFormParams) {
  const { t } = useTranslation('transactionsDomain');
  const isEditing = Boolean(initialTransaction);
  const resolvedDefaultDate = useMemo(
    () => defaultDate ?? toDateInputValue(new Date()),
    [defaultDate]
  );

  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState<string>(
    envelope?.id ?? envelopes[0]?.id ?? ''
  );
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>('expense');
  const [amountInput, setAmountInput] = useState('');
  const [label, setLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [isReimbursementExpected, setIsReimbursementExpected] = useState(false);
  const [reimbursementExpectedInput, setReimbursementExpectedInput] = useState('');
  const [reimbursementFrom, setReimbursementFrom] = useState('');
  const [dateValue, setDateValue] = useState(resolvedDefaultDate);
  const [paidByUserId, setPaidByUserId] = useState<string | undefined>(currentUserId);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSplitMode, setIsSplitMode] = useState(false);
  const [splitParts, setSplitParts] = useState<Array<{ envelopeId: string; amount: string }>>([]);

  const activeBudgetId = envelope?.budgetId ?? envelopes[0]?.budgetId ?? null;
  const lastAutoRuleKeyRef = useRef<string | null>(null);
  const queryClient = useContext(QueryClientContext);

  const payeeRulesQuery = useQuery(
    {
      queryKey: ['payee-rules', activeBudgetId],
      queryFn: () => fetchPayeeRules(activeBudgetId!),
      enabled: Boolean(queryClient) && isOpen && Boolean(activeBudgetId) && !isEditing,
      staleTime: 60_000
    },
    queryClient ?? FALLBACK_QUERY_CLIENT
  );

  useEffect(() => {
    if (!isOpen) {
      lastAutoRuleKeyRef.current = null;
      manualEnvelopeLockRef.current = false;
      setSuggestedEnvelopeId(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isEditing || envelope || manualEnvelopeLockRef.current) return;
    const rules = payeeRulesQuery.data ?? [];

    const numericAmount = parseAmountString(amountInput);
    const amountForRule =
      Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : undefined;
    if (!label.trim() && amountForRule === undefined) return;

    const match =
      rules.length > 0
        ? applyPayeeRules(label, transactionType, rules, envelopes, amountForRule)
        : null;

    if (match) {
      const ruleKey = `${match.matchedRule.id}:${match.resolvedEnvelopeId ?? ''}`;
      if (lastAutoRuleKeyRef.current === ruleKey) return;
      lastAutoRuleKeyRef.current = ruleKey;

      if (match.resolvedEnvelopeId) {
        setSelectedEnvelopeId(match.resolvedEnvelopeId);
        setSuggestedEnvelopeId(match.resolvedEnvelopeId);
      }
      if (match.addTags.length > 0) {
        setTags((prev) => Array.from(new Set([...prev, ...match.addTags])).slice(0, 5));
      }
      return;
    }

    if (label.trim().length >= 3) {
      const smartMatch = suggestEnvelope({
        rawLabel: label,
        amount: amountForRule,
        transactionType,
        envelopes
      });
      if (!smartMatch) return;

      const smartKey = `smart:${smartMatch.source}:${smartMatch.envelopeId}`;
      if (lastAutoRuleKeyRef.current === smartKey) return;
      lastAutoRuleKeyRef.current = smartKey;

      setSelectedEnvelopeId(smartMatch.envelopeId);
      setSuggestedEnvelopeId(smartMatch.envelopeId);
    }
  }, [
    isOpen,
    isEditing,
    envelope,
    payeeRulesQuery.data,
    label,
    amountInput,
    transactionType,
    envelopes
  ]);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [suggestedEnvelopeId, setSuggestedEnvelopeId] = useState<string | null>(null);
  const manualEnvelopeLockRef = useRef(false);
  const [isKeypadOpen, setIsKeypadOpen] = useState(true);
  const [savingTemplate, setSavingTemplate] = useState(false);

  const receiptScanner = useReceiptScanner();

  const handleReceiptFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const parsed: ParsedReceipt | null = await receiptScanner.scanFile(file);
    if (parsed && (parsed.amount !== null || parsed.merchant || parsed.date)) {
      if (parsed.amount !== null) {
        setAmountInput(formatAmountToKeypadString(parsed.amount));
      }
      if (parsed.merchant) {
        setLabel(parsed.merchant);
      }
      if (parsed.date) {
        setDateValue(parsed.date);
      }
      setErrorMessage(null);
      triggerHaptic('light');
    }
  };

  const applyNaturalText = useCallback(
    (raw: string) => {
      if (!raw.trim()) return;
      const parsed = parseNaturalExpense(raw, { envelopes });
      if (parsed.amount !== undefined && parsed.amount !== null) {
        setAmountInput(formatAmountToKeypadString(parsed.amount));
      }
      if (parsed.label) {
        setLabel(parsed.label);
      }
      if (parsed.envelopeId) {
        setSelectedEnvelopeId(parsed.envelopeId);
      }
      if (parsed.date) {
        setDateValue(parsed.date);
      }
    },
    [envelopes]
  );

  const speech = useSpeechRecognition({
    lang: 'fr-FR',
    onFinalTranscript: (transcript) => {
      applyNaturalText(transcript);
      triggerHaptic('light');
    }
  });

  const initializedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      initializedKeyRef.current = null;
      return;
    }

    const sessionKey = `${initialTransaction?.id ?? 'new'}:${envelope?.id ?? ''}:${initialPrefill?.envelopeId ?? ''}:${initialPrefill?.label ?? ''}:${initialPrefill?.amount ?? ''}:${initialPrefill?.date ?? ''}`;
    if (initializedKeyRef.current === sessionKey) {
      return;
    }
    initializedKeyRef.current = sessionKey;

    const alwaysAdvanced = loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions;

    if (initialTransaction) {
      const hasReimbursement = Boolean(
        initialTransaction.reimbursementStatus && initialTransaction.reimbursementStatus !== 'none'
      );
      setSelectedEnvelopeId(initialTransaction.envelopeId ?? envelope?.id ?? envelopes[0]?.id ?? '');
      setTransactionType(initialTransaction.type === 'income' ? 'income' : 'expense');
      setAmountInput(formatAmountToKeypadString(initialTransaction.amount));
      setLabel(initialTransaction.label);
      setNotes(initialTransaction.notes ?? '');
      setTags(initialTransaction.tags ?? []);
      setDateValue(toDateInputValue(initialTransaction.date));
      setPaidByUserId(initialTransaction.paidByUserId ?? currentUserId);
      setIsReimbursementExpected(hasReimbursement);
      setReimbursementExpectedInput(
        hasReimbursement && (initialTransaction.reimbursementExpectedAmount ?? 0) > 0
          ? formatAmountToKeypadString(initialTransaction.reimbursementExpectedAmount!)
          : ''
      );
      setReimbursementFrom(initialTransaction.reimbursementFrom ?? '');
      setShowAdvancedOptions(
        alwaysAdvanced ||
        initialTransaction.type === 'income' ||
        hasReimbursement ||
        Boolean(initialTransaction.notes?.trim()) ||
        (initialTransaction.tags?.length ?? 0) > 0
      );
    } else {
      let nextEnvelopeId = envelope?.id ?? envelopes[0]?.id ?? '';
      if (initialPrefill?.envelopeId) {
        const byId = envelopes.find((env) => env.id === initialPrefill.envelopeId);
        if (byId) nextEnvelopeId = byId.id;
      } else if (initialPrefill?.envelopeName) {
        const target = normalizeEnvelopeName(initialPrefill.envelopeName);
        const byName = envelopes.find((env) => normalizeEnvelopeName(env.name) === target);
        if (byName) nextEnvelopeId = byName.id;
      }
      setSelectedEnvelopeId(nextEnvelopeId);
      setTransactionType('expense');
      setAmountInput(
        initialPrefill?.amount !== undefined
          ? formatAmountToKeypadString(initialPrefill.amount)
          : ''
      );
      setLabel(initialPrefill?.label ?? '');
      setNotes('');
      setTags(initialPrefill?.tags ?? []);
      setDateValue(initialPrefill?.date ?? resolvedDefaultDate);
      setPaidByUserId(currentUserId);
      setIsReimbursementExpected(false);
      setReimbursementExpectedInput('');
      setReimbursementFrom('');
      setShowAdvancedOptions(alwaysAdvanced);
    }

    setIsSplitMode(false);
    setSplitParts([]);
    setIsKeypadOpen(true);
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [isOpen, initialTransaction, initialPrefill, envelope, envelopes, resolvedDefaultDate, currentUserId]);

  const activeEnvelope = useMemo(
    () =>
      envelopes.find((env) => env.id === selectedEnvelopeId) ??
      envelope ??
      envelopes[0] ??
      null,
    [envelopes, selectedEnvelopeId, envelope]
  );

  const numericAmount = parseAmountString(amountInput);
  const isRefund = transactionType === 'income';

  const splitAllocatedSum = useMemo(
    () =>
      Math.round(
        splitParts.reduce((sum, part) => sum + parseAmountString(part.amount), 0) * 100
      ) / 100,
    [splitParts]
  );
  const splitRemainingToAllocate =
    Math.round((numericAmount - splitAllocatedSum) * 100) / 100;

  const projectedRemainingInEnvelope = useMemo(() => {
    if (!activeEnvelope) return 0;
    const available = activeEnvelope.allocatedAmount + (activeEnvelope.rolloverAmount ?? 0);
    const previousSignedSpent =
      initialTransaction && initialTransaction.envelopeId === activeEnvelope.id
        ? initialTransaction.type === 'income'
          ? -initialTransaction.amount
          : initialTransaction.amount
        : 0;
    const nextSignedSpent = transactionType === 'income' ? -numericAmount : numericAmount;
    const projectedSpent = activeEnvelope.spentOrPaidAmount - previousSignedSpent + nextSignedSpent;
    const raw = available - projectedSpent;
    return Math.round((raw + Number.EPSILON) * 100) / 100;
  }, [activeEnvelope, initialTransaction, numericAmount, transactionType]);

  const anomalyThreshold = activeEnvelope ? anomalyThresholds[activeEnvelope.id] : undefined;
  const isAnomalyWarning =
    !isRefund &&
    !isSplitMode &&
    Boolean(
      anomalyThreshold &&
      anomalyThreshold.warningThreshold !== null &&
      numericAmount > 0 &&
      numericAmount >= anomalyThreshold.warningThreshold
    );

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeEnvelope) return;
    setErrorMessage(null);

    if (numericAmount <= 0) {
      setErrorMessage(t('errorAmountPositive'));
      return;
    }

    const trimmedLabel = label.trim();
    if (!trimmedLabel) {
      setErrorMessage(
        isRefund ? t('errorRefundLabelRequired') : t('errorExpenseLabelRequired')
      );
      return;
    }

    const isoDate = new Date(`${dateValue}T12:00:00.000Z`).toISOString();

    if (isSplitMode && onSplitSubmit) {
      const validParts = splitParts
        .map((part) => ({
          envelopeId: part.envelopeId,
          amount: parseAmountString(part.amount)
        }))
        .filter((part) => part.envelopeId && part.amount > 0);

      if (validParts.length < 2) {
        setErrorMessage(t('splitMinPartsError'));
        return;
      }
      if (Math.abs(splitRemainingToAllocate) >= 0.01) {
        setErrorMessage(t('splitSumMismatchError'));
        return;
      }

      try {
        await onSplitSubmit({
          label: trimmedLabel,
          date: isoDate,
          parts: validParts,
          ...(isSharedBudget && paidByUserId ? { paidByUserId } : {}),
          ...(tags.length > 0 ? { tags } : {})
        });
        triggerHaptic('success');
        onClose();
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : t('errorSaveOperation'));
      }
      return;
    }

    const trimmedNotes = notes.trim();
    const shouldSendNotes =
      trimmedNotes.length > 0 || (isEditing && Boolean(initialTransaction?.notes));

    try {
      await onSubmit({
        envelopeId: activeEnvelope.id,
        type: transactionType,
        amount: numericAmount,
        label: trimmedLabel,
        date: isoDate,
        ...(isSharedBudget && paidByUserId ? { paidByUserId } : {}),
        ...(shouldSendNotes ? { notes: trimmedNotes } : {}),
        ...(tags.length > 0 || (isEditing && (initialTransaction?.tags?.length ?? 0) > 0)
          ? { tags }
          : {}),
        ...(isReimbursementExpected && transactionType === 'expense'
          ? {
            reimbursementStatus:
              isEditing &&
                initialTransaction?.reimbursementStatus &&
                initialTransaction.reimbursementStatus !== 'none'
                ? initialTransaction.reimbursementStatus
                : ('expected' as const),
            reimbursementExpectedAmount:
              parseAmountString(reimbursementExpectedInput) > 0
                ? parseAmountString(reimbursementExpectedInput)
                : numericAmount,
            ...(reimbursementFrom.trim() ? { reimbursementFrom: reimbursementFrom.trim() } : {})
          }
          : isEditing &&
            initialTransaction?.reimbursementStatus &&
            initialTransaction.reimbursementStatus !== 'none'
            ? { reimbursementStatus: 'none' as const }
            : {})
      });
      recordEnvelopeUsage(activeEnvelope);
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorSaveOperation'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialTransaction || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialTransaction.id);
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorDeleteExpense'));
    }
  };

  const handleSelectSuggestion = (s: TransactionSuggestion) => {
    setLabel(s.label);
    if (!amountInput && s.lastAmount > 0) {
      setAmountInput(formatAmountToKeypadString(s.lastAmount));
    }
    const matched = envelopes.find(
      (env) => normalizeEnvelopeName(env.name) === normalizeEnvelopeName(s.envelopeName)
    );
    if (matched) {
      manualEnvelopeLockRef.current = true;
      setSuggestedEnvelopeId(null);
      setSelectedEnvelopeId(matched.id);
    }
  };

  const handleApplyQuickTemplate = (tpl: QuickTemplateItem) => {
    setLabel(tpl.label);
    if (tpl.defaultAmount && tpl.defaultAmount > 0) {
      setAmountInput(formatAmountToKeypadString(tpl.defaultAmount));
    }
    const matched = envelopes.find(
      (env) => normalizeEnvelopeName(env.name) === normalizeEnvelopeName(tpl.envelopeName)
    );
    if (matched) setSelectedEnvelopeId(matched.id);
    triggerHaptic('light');
  };

  const handleSaveTemplate =
    onSaveQuickTemplate && activeEnvelope
      ? async () => {
        setSavingTemplate(true);
        try {
          await onSaveQuickTemplate({
            label: label.trim(),
            envelopeName: activeEnvelope.name,
            ...(numericAmount > 0 ? { defaultAmount: numericAmount } : {})
          });
        } finally {
          setSavingTemplate(false);
        }
      }
      : undefined;

  const handleToggleSplitMode = () => {
    if (!activeEnvelope) return;
    setIsSplitMode((prev) => {
      const next = !prev;
      if (next && splitParts.length === 0) {
        const other = envelopes.find((e) => e.id !== activeEnvelope.id) ?? envelopes[0];
        setSplitParts([
          { envelopeId: activeEnvelope.id, amount: '' },
          { envelopeId: other.id, amount: '' }
        ]);
      }
      return next;
    });
  };

  const sheetTitle = activeEnvelope
    ? isEditing
      ? isRefund
        ? t('editRefundTitle')
        : t('editExpenseTitle')
      : isRefund
        ? t('addRefundTitle', { name: activeEnvelope.name })
        : t('addExpenseTitle', { name: activeEnvelope.name })
    : '';

  const subtitleText =
    projectedRemainingInEnvelope < 0
      ? t('remainingInEnvelopeOverspent', {
        amount: formatCurrency(projectedRemainingInEnvelope)
      })
      : t('remainingInEnvelope', {
        amount: formatCurrency(projectedRemainingInEnvelope)
      });

  const envelopeAvailable = activeEnvelope
    ? activeEnvelope.allocatedAmount + (activeEnvelope.rolloverAmount ?? 0)
    : 0;

  return {
    isEditing,
    activeEnvelope,
    selectedEnvelopeId,
    setSelectedEnvelopeId,
    suggestedEnvelopeId,
    setSuggestedEnvelopeId,
    lockManualEnvelope: () => {
      manualEnvelopeLockRef.current = true;
    },
    transactionType,
    setTransactionType,
    amountInput,
    setAmountInput,
    numericAmount,
    isRefund,
    label,
    setLabel,
    notes,
    setNotes,
    tags,
    setTags,
    isReimbursementExpected,
    setIsReimbursementExpected,
    reimbursementExpectedInput,
    setReimbursementExpectedInput,
    reimbursementFrom,
    setReimbursementFrom,
    dateValue,
    setDateValue,
    paidByUserId,
    setPaidByUserId,
    isConfirmingDelete,
    setIsConfirmingDelete,
    errorMessage,
    isSplitMode,
    splitParts,
    setSplitParts,
    splitRemainingToAllocate,
    showAdvancedOptions,
    setShowAdvancedOptions,
    isKeypadOpen,
    setIsKeypadOpen,
    savingTemplate,
    receiptScanner,
    speech,
    projectedRemainingInEnvelope,
    anomalyThreshold,
    isAnomalyWarning,
    sheetTitle,
    subtitleText,
    envelopeAvailable,
    handleReceiptFileChange,
    handleFormSubmit,
    handleConfirmDelete,
    handleSelectSuggestion,
    handleApplyQuickTemplate,
    handleSaveTemplate,
    handleToggleSplitMode
  };
}
```
