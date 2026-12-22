import { useQuery } from '@tanstack/react-query';
import { lazy, Suspense, useEffect } from 'react';
import { getPeriodPredictions } from '../../services/period.service';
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

  const whatIfPredictionsQuery = useQuery({
    queryKey: ['period-predictions', activeBudgetId, activePeriod?.id],
    queryFn: () => getPeriodPredictions(activeBudgetId!, activePeriod!.id),
    enabled: isWhatIfOpen && Boolean(activeBudgetId) && Boolean(activePeriod?.id),
    staleTime: 5 * 60_000,
    retry: false
  });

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
            predictions={whatIfPredictionsQuery.data?.predictions ?? null}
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
            budgetId={activeBudgetId}
            periodId={activePeriod?.id}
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
