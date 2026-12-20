import {
  budgetToolsAutomationAndRulesEn,
  budgetToolsAutomationAndRulesFr
} from './budgetTools/automationAndRules';
import {
  budgetToolsCalendarAndPatrimoineEn,
  budgetToolsCalendarAndPatrimoineFr
} from './budgetTools/calendarAndPatrimoine';
import {
  budgetToolsSearchClosingAndExportEn,
  budgetToolsSearchClosingAndExportFr
} from './budgetTools/searchClosingAndExport';
import {
  budgetToolsToolsAndReconcileEn,
  budgetToolsToolsAndReconcileFr
} from './budgetTools/toolsAndReconcile';

export const budgetToolsDomainFr = {
  ...budgetToolsCalendarAndPatrimoineFr,
  ...budgetToolsToolsAndReconcileFr,
  ...budgetToolsAutomationAndRulesFr,
  ...budgetToolsSearchClosingAndExportFr
};

export const budgetToolsDomainEn: Record<keyof typeof budgetToolsDomainFr, string> = {
  ...budgetToolsCalendarAndPatrimoineEn,
  ...budgetToolsToolsAndReconcileEn,
  ...budgetToolsAutomationAndRulesEn,
  ...budgetToolsSearchClosingAndExportEn
};
