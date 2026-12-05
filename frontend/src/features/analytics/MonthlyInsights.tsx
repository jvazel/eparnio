import {
  Activity,
  CalendarCheck2,
  HeartPulse,
  LayoutDashboard,
  Lock,
  Scale,
  Wrench
} from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { useTranslation } from '../../i18n';
import type { BudgetTrendItem } from '../../services/analytics.service';
import type { DetectedAnomalyItem } from '../../services/transaction.service';
import type {
  AllocationTarget,
  BudgetViewMode,
  DashboardLayout,
  DashboardWidgetId,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../../types/budget.types';
import { computeActiveAccountBalance } from '../../utils/activeBalance';
import { formatCurrency, formatFullDate } from '../../utils/format';
import { ExportActionsCard } from '../budget/ExportActionsCard';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import { AllocationDonutCard } from './AllocationDonut';
import { AllocationTargetSheet } from './AllocationTargetSheet';
import { AnomalousExpensesCard } from './AnomalousExpensesCard';
import { BudgetKpiStrip } from './BudgetKpiStrip';
import { CashFlowSummaryCard } from './CashFlowSummaryCard';
import { DailyBudgetCard } from './DailyBudgetCard';
import {
  DASHBOARD_SECTION_ORDER,
  type DashboardSectionId,
  resolveDashboardLayout,
  WIDGET_SECTION_MAP
} from './dashboardWidgets';
import { EnvelopeBreakdownCard } from './EnvelopeBreakdownCard';
import { EnvelopeComparisonCard } from './EnvelopeComparisonCard';
import { EnvelopeRecalibrationCard } from './EnvelopeRecalibrationCard';
import { EnvelopesAtRiskCard } from './EnvelopesAtRiskCard';
import { HabitMilestonesCard } from './HabitMilestonesCard';
import { MemberBreakdownCard } from './MemberBreakdownCard';
import { MonthVsEnvelopesCard } from './MonthVsEnvelopesCard';
import { PaceProjectionCard } from './PaceProjectionCard';
import { SavingsHealthCard } from './SavingsHealthCard';
import { SerenityDetailSheet } from './SerenityDetailSheet';
import { SerenityScoreCard } from './SerenityScoreCard';
import { SharedActivityCard } from './SharedActivityCard';
import { TagAnalyticsCard, type TagAnalyticsCardProps } from './TagAnalyticsCard';
import { TrendsCard } from './TrendsCard';
import { WeeklyDigestCard, type WeeklyDigestCardProps } from './WeeklyDigestCard';

export interface MonthlyInsightsProps
  extends Pick<
    ZeroBasedQuickActions,
    'goals' | 'isAutoBalancing' | 'onAutoBalanceToEnvelope' | 'onAutoBalanceToGoal' | 'onNavigateToTab'
  > {
  analytics: PeriodAnalytics;
  envelopes?: EnvelopeItem[];
  trends?: BudgetTrendItem[];
  totalSavingsGoals?: number;
  emergencyFundAmount?: number;
  hasLiquidAssets?: boolean;
  currentUserId?: string;
  isPeriodClosed?: boolean;
  periodClosedAt?: string;
  onOpenMonthClosing?: () => void;
  onExportCsv?: () => Promise<string | void> | string | void;
  onExportPdf?: () => Promise<string | void> | string | void;
  onExportAnnualPdf?: () => Promise<string | void> | string | void;
  milestones?: import('../../services/weeklyHabit.service').HabitMilestoneItem[] | null;
  showMilestones?: boolean;
  onExportJson?: () => Promise<string | void> | string | void;
  onOpenCalculator?: () => void;
  onOpenCsvImport?: () => void;
  onOpenBalanceReconcile?: () => void;
  onOpenWhatIf?: () => void;
  onOpenWrapped?: () => void;
  onOpenMonthComparator?: () => void;
  anomalies?: DetectedAnomalyItem[];
  onDismissAnomaly?: (transactionId: string) => void;
  budgetViewMode?: BudgetViewMode;
  dashboardLayout?: DashboardLayout;
  onChangeBudgetViewMode?: (mode: BudgetViewMode) => void;
  allocationTarget?: AllocationTarget;
  onUpdateAllocationTarget?: (target: AllocationTarget) => Promise<void> | void;
  isSavingAllocationTarget?: boolean;
  onApplyRecalibration?: (envelopeId: string, suggestedAllocated: number) => Promise<void> | void;
  weeklyDigest?: WeeklyDigestCardProps['digest'] | null;
  onOpenWeeklyDigest?: () => void;
  tags?: TagAnalyticsCardProps['tags'];
  onSelectTag?: (tag: string) => void;
  activeBalance?: number;
  checkingAccountNode?: ReactNode;
}

/**
 * Vue `Budget → Synthèse` sans FAB (+) :
 * Ruban KPI horizontal en tête + regroupement des widgets en 4 sections pliables
 * (L'essentiel du mois, Santé & Enveloppes, Tendances & Habitudes, Outils & Actions).
 */
export function MonthlyInsights({
  analytics,
  envelopes = [],
  trends = [],
  totalSavingsGoals = 0,
  emergencyFundAmount,
  hasLiquidAssets = false,
  currentUserId,
  isPeriodClosed = false,
  periodClosedAt,
  onOpenMonthClosing,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  milestones,
  showMilestones = true,
  onExportJson,
  onOpenCalculator,
  onOpenCsvImport,
  onOpenBalanceReconcile,
  onOpenWhatIf,
  onOpenWrapped,
  onOpenMonthComparator,
  anomalies = [],
  onDismissAnomaly,
  budgetViewMode = 'essential',
  dashboardLayout,
  allocationTarget,
  onUpdateAllocationTarget,
  isSavingAllocationTarget = false,
  onApplyRecalibration,
  goals = [],
  isAutoBalancing = false,
  onAutoBalanceToEnvelope,
  onAutoBalanceToGoal,
  onNavigateToTab,
  weeklyDigest,
  onOpenWeeklyDigest,
  tags,
  onSelectTag,
  activeBalance,
  checkingAccountNode
}: MonthlyInsightsProps) {
  const { t, language } = useTranslation('analyticsDomain');
  const isEn = language === 'en';
  const [activeSection, setActiveSection] = useState<DashboardSectionId>('essential');
  const isSharedBudget = analytics.budgetType === 'shared';
  const [isSerenityDetailOpen, setIsSerenityDetailOpen] = useState(false);
  const [isAllocationTargetOpen, setIsAllocationTargetOpen] = useState(false);

  const effectiveAllocationTarget =
    allocationTarget ?? analytics.serenityScore?.allocationComparison.target;

  const variableEnvelopes = useMemo(
    () => envelopes.filter((item) => item.pillar === 'variable_envelope'),
    [envelopes]
  );

  const activeBalanceMetrics = useMemo(
    () =>
      envelopes.length > 0
        ? computeActiveAccountBalance(envelopes, analytics.cashFlow)
        : null,
    [envelopes, analytics.cashFlow]
  );

  const zeroBasedProps: {
    variableEnvelopes: EnvelopeItem[];
    goals: SavingsGoalItem[];
    isAutoBalancing: boolean;
    currentTab: TabId;
    onAutoBalanceToEnvelope?: (envelope: EnvelopeItem, amount: number) => Promise<void> | void;
    onAutoBalanceToGoal?: (goal: SavingsGoalItem, amount: number) => Promise<void> | void;
    onNavigateToTab?: (tab: TabId) => void;
  } = {
    variableEnvelopes,
    goals,
    isAutoBalancing,
    currentTab: 'budget',
    onAutoBalanceToEnvelope,
    onAutoBalanceToGoal,
    onNavigateToTab
  };

  const resolvedLayout = useMemo(
    () => resolveDashboardLayout(dashboardLayout, budgetViewMode),
    [dashboardLayout, budgetViewMode]
  );

  // Nombre d'alertes dans la section Santé & Enveloppes (enveloppes en tension >= 90 % + anomalies)
  const healthAlertCount = useMemo(() => {
    const atRiskCount = variableEnvelopes.filter((env) => {
      const available = env.allocatedAmount + (env.rolloverAmount ?? 0);
      return available > 0 && env.spentOrPaidAmount / available >= 0.9;
    }).length;
    return atRiskCount + anomalies.length;
  }, [variableEnvelopes, anomalies.length]);

  const widgetsBySection = useMemo(() => {
    const grouped: Record<DashboardSectionId, DashboardWidgetId[]> = {
      essential: [],
      health: [],
      trends: [],
      tools: []
    };
    for (const widgetId of resolvedLayout.visibleOrder) {
      const section = WIDGET_SECTION_MAP[widgetId] ?? 'essential';
      grouped[section].push(widgetId);
    }
    return grouped;
  }, [resolvedLayout.visibleOrder]);

  const renderWidget = (widgetId: DashboardWidgetId): ReactNode => {
    switch (widgetId) {
      case 'cash_flow':
        return (
          <CashFlowSummaryCard
            key={widgetId}
            cashFlow={analytics.cashFlow}
            activeBalance={activeBalanceMetrics?.activeBalance}
            upcomingFixedCharges={activeBalanceMetrics?.upcomingFixedCharges}
          />
        );
      case 'daily_budget':
        return <DailyBudgetCard key={widgetId} dailyBudget={analytics.dailyBudget} />;
      case 'zero_based_banner':
        return (
          <ZeroBasedBanner
            key={widgetId}
            remainingToAllocate={analytics.zeroBased.remainingToAllocate}
            plannedIncome={analytics.zeroBased.plannedIncome}
            {...zeroBasedProps}
          />
        );
      case 'allocation_donut':
        return (
          <AllocationDonutCard
            key={widgetId}
            allocation={analytics.allocation}
            allocationTarget={effectiveAllocationTarget}
            onEditTarget={
              onUpdateAllocationTarget ? () => setIsAllocationTargetOpen(true) : undefined
            }
          />
        );
      case 'serenity_score':
        return analytics.serenityScore ? (
          <SerenityScoreCard
            key={widgetId}
            serenityScore={analytics.serenityScore}
            onOpenDetail={() => setIsSerenityDetailOpen(true)}
          />
        ) : null;
      case 'envelope_breakdown':
        return <EnvelopeBreakdownCard key={widgetId} envelopes={envelopes} />;
      case 'envelope_recalibration':
        return analytics.recalibrationSuggestions &&
          analytics.recalibrationSuggestions.length > 0 &&
          onApplyRecalibration ? (
          <EnvelopeRecalibrationCard
            key={widgetId}
            suggestions={analytics.recalibrationSuggestions}
            onApplySuggestion={onApplyRecalibration}
          />
        ) : null;
      case 'envelopes_at_risk':
        return (
          <EnvelopesAtRiskCard
            key={widgetId}
            envelopes={envelopes}
            totalDays={analytics.dailyBudget.totalDays}
            daysRemaining={analytics.dailyBudget.daysRemaining}
          />
        );
      case 'pace_projection':
        return (
          <div key={widgetId} className="space-y-4">
            <PaceProjectionCard
              remainingToLive={analytics.cashFlow.remainingToLive}
              spentVariables={analytics.cashFlow.spentVariables}
              remainingDays={analytics.dailyBudget.daysRemaining}
              startDate={analytics.dailyBudget.startDate}
            />
            <MonthVsEnvelopesCard
              totalDays={analytics.dailyBudget.totalDays}
              daysRemaining={analytics.dailyBudget.daysRemaining}
              spentVariables={analytics.cashFlow.spentVariables}
              plannedEnvelopes={analytics.cashFlow.plannedEnvelopes}
            />
            {analytics.envelopeComparisons && analytics.envelopeComparisons.length > 0 ? (
              <EnvelopeComparisonCard comparisons={analytics.envelopeComparisons} />
            ) : null}
            <SavingsHealthCard
              plannedIncome={analytics.cashFlow.plannedIncome}
              plannedSavings={analytics.cashFlow.plannedSavings}
              plannedFixedCharges={analytics.cashFlow.plannedFixedCharges}
              totalSavingsGoals={totalSavingsGoals}
              emergencyFundAmount={emergencyFundAmount}
              hasLiquidAssets={hasLiquidAssets}
              ageOfMoney={analytics.ageOfMoney}
            />
          </div>
        );
      case 'trends':
        return trends.length > 0 ? (
          <TrendsCard key={widgetId} items={trends} />
        ) : (
          <Card key={widgetId} className="space-y-2 py-6 text-center">
            <EmptyStateIllustration variant="trends" className="mx-auto h-20 w-24" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {t('multiMonthTitle')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('multiMonthEmpty')}
            </p>
          </Card>
        );
      case 'anomalies':
        return anomalies.length > 0 && onDismissAnomaly ? (
          <AnomalousExpensesCard
            key={widgetId}
            anomalies={anomalies}
            onDismiss={onDismissAnomaly}
          />
        ) : null;
      case 'tags':
        return tags && onSelectTag ? (
          <TagAnalyticsCard key={widgetId} tags={tags} onSelectTag={onSelectTag} />
        ) : null;
      case 'weekly_digest':
        return weeklyDigest && onOpenWeeklyDigest ? (
          <WeeklyDigestCard
            key={widgetId}
            digest={weeklyDigest}
            onOpenDigest={onOpenWeeklyDigest}
          />
        ) : null;
      case 'habit_milestones':
        return milestones && showMilestones ? (
          <HabitMilestonesCard key={widgetId} milestones={milestones} />
        ) : null;
      case 'checking_account':
        return checkingAccountNode ? <div key={widgetId}>{checkingAccountNode}</div> : null;
      case 'member_breakdown':
        return isSharedBudget ? (
          <div key={widgetId} className="space-y-3">
            <MemberBreakdownCard
              members={analytics.memberBreakdown}
              currentUserId={currentUserId}
            />
            {onOpenCalculator ? (
              <Button type="button" variant="secondary" fullWidth onClick={onOpenCalculator}>
                <Scale className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                {t('calculatorBtn')}
              </Button>
            ) : null}
          </div>
        ) : null;
      case 'shared_activity':
        return isSharedBudget ? <SharedActivityCard key={widgetId} envelopes={envelopes} /> : null;
      case 'export_actions':
        return onExportCsv || onExportPdf || onExportJson ? (
          <ExportActionsCard
            key={widgetId}
            variant="card"
            onExportCsv={onExportCsv}
            onExportPdf={onExportPdf}
            onExportAnnualPdf={onExportAnnualPdf}
            onExportJson={onExportJson}
          />
        ) : null;
      default:
        return null;
    }
  };

  const monthClosingCard = isPeriodClosed ? (
    <Card className="border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/40">
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300"
          aria-hidden="true"
        >
          <Lock className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-emerald-900 dark:text-emerald-100">
            {t('monthClosedTitle')}
          </p>
          <p className="text-xs text-emerald-800/85 dark:text-emerald-200/85">
            {periodClosedAt
              ? t('monthClosedAt', { date: formatFullDate(periodClosedAt) })
              : t('monthClosedFallback')}
          </p>
        </div>
      </div>
    </Card>
  ) : onOpenMonthClosing ? (
    <Card className="space-y-3 border-violet-100 dark:border-violet-900/60">
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
          aria-hidden="true"
        >
          <CalendarCheck2 className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900 dark:text-slate-50">
            {t('monthClosingTitle')}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('monthClosingDesc')}
          </p>
        </div>
      </div>
      <Button type="button" variant="secondary" fullWidth onClick={onOpenMonthClosing}>
        <CalendarCheck2 className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
        {t('closeMonthBtn')}
      </Button>
    </Card>
  ) : null;

  const hasSecondarySections =
    widgetsBySection.health.length > 0 ||
    widgetsBySection.trends.length > 0 ||
    widgetsBySection.tools.length > 0 ||
    budgetViewMode === 'advanced';

  const isEssentialOnly = budgetViewMode === 'essential' && !hasSecondarySections;

  const renderSectionContent = (sectionId: DashboardSectionId): ReactNode => {
    const widgets = widgetsBySection[sectionId].map((id) => renderWidget(id));
    if (sectionId === 'tools') {
      return (
        <>
          {(onOpenWhatIf || onOpenWrapped || onOpenMonthComparator) && (
            <div className="grid grid-cols-2 gap-2">
              {onOpenWhatIf ? (
                <button
                  type="button"
                  onClick={onOpenWhatIf}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm"
                >
                  <span aria-hidden="true">✨</span>
                  <span>{t('whatIfQuickBtn')}</span>
                </button>
              ) : null}
              {onOpenWrapped ? (
                <button
                  type="button"
                  onClick={onOpenWrapped}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-500 px-3 py-2.5 text-xs font-semibold text-white shadow-sm"
                >
                  <span aria-hidden="true">🎉</span>
                  <span>{t('wrappedQuickBtn')}</span>
                </button>
              ) : null}
              {onOpenMonthComparator ? (
                <button
                  type="button"
                  onClick={onOpenMonthComparator}
                  className="col-span-2 flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <span aria-hidden="true">⇄</span>
                  <span>Comparer 2 mois</span>
                </button>
              ) : null}
            </div>
          )}
          {(onOpenCsvImport || onOpenBalanceReconcile) && (
            <Card className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('manualBankTracking')}
              </p>
              <div className="flex flex-wrap gap-2">
                {onOpenCsvImport ? (
                  <Button type="button" variant="secondary" onClick={onOpenCsvImport}>
                    {t('importCsvBtn')}
                  </Button>
                ) : null}
                {onOpenBalanceReconcile ? (
                  <Button type="button" variant="secondary" onClick={onOpenBalanceReconcile}>
                    {t('reconcileBalanceBtn')}
                  </Button>
                ) : null}
              </div>
            </Card>
          )}
          {monthClosingCard}
          {widgets}
        </>
      );
    }
    return widgets;
  };

  const sectionMeta: Record<
    DashboardSectionId,
    { title: string; icon: ReactNode; summary: string; alertBadge?: string; defaultOpen: boolean }
  > = {
    essential: {
      title: t('sectionEssentialTitle'),
      icon: <LayoutDashboard className="h-4 w-4" />,
      summary: t('sectionEssentialSummary', {
        amount: formatCurrency(analytics.cashFlow.remainingToLive)
      }),
      defaultOpen: true
    },
    health: {
      title: t('sectionHealthTitle'),
      icon: <HeartPulse className="h-4 w-4" />,
      summary: t('sectionHealthSummary'),
      alertBadge:
        healthAlertCount > 0
          ? healthAlertCount === 1
            ? t('sectionHealthAlertSingle')
            : t('sectionHealthAlertPlural', { count: healthAlertCount })
          : undefined,
      defaultOpen: false
    },
    trends: {
      title: t('sectionTrendsTitle'),
      icon: <Activity className="h-4 w-4" />,
      summary: t('sectionTrendsSummary'),
      defaultOpen: false
    },
    tools: {
      title: t('sectionToolsTitle'),
      icon: <Wrench className="h-4 w-4" />,
      summary: t('sectionToolsSummary'),
      defaultOpen: false
    }
  };

  return (
    <>
      <div className="space-y-4">
        <BudgetKpiStrip
          analytics={analytics}
          budgetViewMode={budgetViewMode}
          activeBalance={activeBalance ?? activeBalanceMetrics?.activeBalance}
          showCheckingKpi={!resolvedLayout.hiddenSet.has('checking_account')}
          onSelectSerenity={
            analytics.serenityScore ? () => setIsSerenityDetailOpen(true) : undefined
          }
          onSelectReconcile={onOpenBalanceReconcile}
        />

        {isEssentialOnly ? (
          <div className="space-y-4">
            {widgetsBySection.essential.map((id) => renderWidget(id))}
            {(isPeriodClosed || analytics.dailyBudget.daysRemaining <= 5) && monthClosingCard}
          </div>
        ) : (
          (() => {
            const availableSections = DASHBOARD_SECTION_ORDER.filter((sectionId) => {
              const hasToolsExtras =
                sectionId === 'tools' &&
                Boolean(
                  onOpenWhatIf ||
                    onOpenWrapped ||
                    onOpenMonthComparator ||
                    onOpenCsvImport ||
                    onOpenBalanceReconcile ||
                    monthClosingCard
                );
              return widgetsBySection[sectionId].length > 0 || hasToolsExtras;
            });

            const effectiveSection: DashboardSectionId = availableSections.includes(activeSection)
              ? activeSection
              : (availableSections[0] ?? 'essential');

            const shortLabels: Record<DashboardSectionId, string> = {
              essential: isEn ? 'Essential' : 'Essentiel',
              health: isEn ? 'Health' : 'Santé',
              trends: isEn ? 'Trends' : 'Tendances',
              tools: isEn ? 'Tools' : 'Outils'
            };

            return (
              <div className="space-y-4">
                <div
                  role="tablist"
                  aria-label={isEn ? 'Synthesis sections' : 'Sections de la synthèse'}
                  className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
                >
                  {availableSections.map((sectionId) => {
                    const meta = sectionMeta[sectionId];
                    const isActive = effectiveSection === sectionId;
                    return (
                      <button
                        key={sectionId}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSection(sectionId)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[#7C3AED] text-white shadow-sm'
                            : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                        }`}
                      >
                        <span className="shrink-0" aria-hidden="true">
                          {meta.icon}
                        </span>
                        <span>{shortLabels[sectionId]}</span>
                        {meta.alertBadge ? (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            }`}
                          >
                            {meta.alertBadge}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                <div
                  key={effectiveSection}
                  role="tabpanel"
                  className="animate-eparnio-fade-in space-y-4"
                >
                  {renderSectionContent(effectiveSection)}
                </div>
              </div>
            );
          })()
        )}
      </div>

      {analytics.serenityScore ? (
        <SerenityDetailSheet
          isOpen={isSerenityDetailOpen}
          onClose={() => setIsSerenityDetailOpen(false)}
          serenityScore={analytics.serenityScore}
          onEditAllocationTarget={
            onUpdateAllocationTarget ? () => setIsAllocationTargetOpen(true) : undefined
          }
        />
      ) : null}

      {onUpdateAllocationTarget ? (
        <AllocationTargetSheet
          isOpen={isAllocationTargetOpen}
          onClose={() => setIsAllocationTargetOpen(false)}
          initialTarget={effectiveAllocationTarget}
          plannedIncome={analytics.cashFlow.plannedIncome}
          isSaving={isSavingAllocationTarget}
          onSave={onUpdateAllocationTarget}
        />
      ) : null}
    </>
  );
}
