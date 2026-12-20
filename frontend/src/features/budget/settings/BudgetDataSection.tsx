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
