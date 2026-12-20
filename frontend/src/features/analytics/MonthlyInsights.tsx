import {
  Activity,
  CalendarCheck2,
  ChevronDown,
  Lock,
  Scale
} from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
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
import { triggerHaptic } from '../../utils/haptics';
import { ExportActionsCard } from '../budget/export/ExportActionsCard';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import { AllocationDonutCard } from './AllocationDonut';
import { AllocationTargetSheet } from './AllocationTargetSheet';
import { AnomalousExpensesCard } from './AnomalousExpensesCard';
import { BudgetKpiStrip } from './BudgetKpiStrip';
import { CashFlowSummaryCard } from './CashFlowSummaryCard';
import { DailyBudgetCard } from './DailyBudgetCard';
import {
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
import { PaceProjectionCard } from './PaceProjectionCard';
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
  const isSharedBudget = analytics.budgetType === 'shared';
  const [isSerenityDetailOpen, setIsSerenityDetailOpen] = useState(false);
  const [isAllocationTargetOpen, setIsAllocationTargetOpen] = useState(false);
  const [isCashFlowDetailOpen, setIsCashFlowDetailOpen] = useState(false);
  const [isDailyBudgetDetailOpen, setIsDailyBudgetDetailOpen] = useState(false);
  const [isTrendsAccordionOpen, setIsTrendsAccordionOpen] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('eparnio_trends_accordion_open') === 'true';
    } catch {
      return false;
    }
  });

  const toggleTrendsAccordion = () => {
    triggerHaptic('light');
    setIsTrendsAccordionOpen((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('eparnio_trends_accordion_open', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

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

  const hasAnyExportAction = Boolean(onExportCsv || onExportPdf || onExportAnnualPdf || onExportJson);

  const widgetsBySection = useMemo(() => {
    const grouped: Record<DashboardSectionId, DashboardWidgetId[]> = {
      essential: [],
      health: [],
      trends: [],
      tools: []
    };
    for (const widgetId of resolvedLayout.visibleOrder) {
      if (widgetId === 'export_actions' && !hasAnyExportAction) continue;
      const section = WIDGET_SECTION_MAP[widgetId] ?? 'essential';
      grouped[section].push(widgetId);
    }
    return grouped;
  }, [resolvedLayout.visibleOrder, hasAnyExportAction]);

  const renderWidget = (widgetId: DashboardWidgetId): ReactNode => {
    switch (widgetId) {
      case 'cash_flow':
        return (
          <CashFlowSummaryCard
            key={widgetId}
            cashFlow={analytics.cashFlow}
            activeBalance={activeBalanceMetrics?.activeBalance}
            upcomingFixedCharges={activeBalanceMetrics?.upcomingFixedCharges}
            onOpenDetail={() => setIsCashFlowDetailOpen(true)}
          />
        );
      case 'daily_budget':
        return (
          <DailyBudgetCard
            key={widgetId}
            dailyBudget={analytics.dailyBudget}
            onOpenDetail={() => setIsDailyBudgetDetailOpen(true)}
          />
        );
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
            {analytics.envelopeComparisons && analytics.envelopeComparisons.length > 0 ? (
              <EnvelopeComparisonCard comparisons={analytics.envelopeComparisons} />
            ) : null}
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
    <Card className="space-y-3 border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/40">
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300"
          aria-hidden="true"
        >
          <Lock className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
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
      {onOpenMonthClosing && (
        <Button type="button" variant="secondary" fullWidth onClick={onOpenMonthClosing}>
          {t('reopenMonthBtn')}
        </Button>
      )}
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

  const renderSafeWidget = (id: DashboardWidgetId): ReactNode => {
    const content = renderWidget(id);
    if (!content) return null;
    return (
      <SectionErrorBoundary key={id} variant="widget" resetKey={id}>
        {content}
      </SectionErrorBoundary>
    );
  };

  const isWidgetEnabled = (id: DashboardWidgetId) =>
    resolvedLayout.isCustom ? !resolvedLayout.hiddenSet.has(id) : true;

  const canShowRecalibration =
    isWidgetEnabled('envelope_recalibration') &&
    (isPeriodClosed || analytics.dailyBudget.daysRemaining <= 5) &&
    Boolean(analytics.recalibrationSuggestions?.length) &&
    Boolean(onApplyRecalibration);

  const deepAnalysisWidgets: DashboardWidgetId[] = (
    ['trends', 'tags', 'weekly_digest', 'habit_milestones'] as DashboardWidgetId[]
  ).filter((id) => isWidgetEnabled(id));

  // Unused legacy helpers kept voided for prop backward compatibility
  void onOpenWhatIf;
  void onOpenWrapped;
  void onOpenMonthComparator;
  void onOpenCsvImport;
  void healthAlertCount;
  void formatCurrency;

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
        />

        {/* 1. Surface calme : les 3 cartes essentielles (+ budget partagé si actif) */}
        <div className="space-y-4">
          {widgetsBySection.essential.map((id) => renderSafeWidget(id))}
        </div>

        {/* 2. Cartes Just-in-Time : visibles uniquement lorsqu'une action est pertinente */}
        <div className="space-y-4">
          {isWidgetEnabled('envelopes_at_risk') ? renderSafeWidget('envelopes_at_risk') : null}
          {canShowRecalibration ? renderSafeWidget('envelope_recalibration') : null}
          {isWidgetEnabled('anomalies') && anomalies.length > 0 && onDismissAnomaly
            ? renderSafeWidget('anomalies')
            : null}
        </div>

        {(isPeriodClosed || analytics.dailyBudget.daysRemaining <= 5) && monthClosingCard}

        {/* 3. Section Analyses & Tendances repliée par défaut */}
        {deepAnalysisWidgets.length > 0 ? (
          <section
            aria-label={isEn ? 'Analytics & Trends' : 'Analyses & Tendances'}
            className="rounded-3xl border border-slate-200/80 bg-white/80 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
          >
            <button
              type="button"
              aria-expanded={isTrendsAccordionOpen}
              onClick={toggleTrendsAccordion}
              className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300"
                  aria-hidden="true"
                >
                  <Activity className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-slate-900 dark:text-slate-50">
                    {isEn ? 'Analytics & Trends' : 'Analyses & Tendances'}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn
                      ? 'Multi-month trends, tags, weekly digest'
                      : 'Tendances multi-mois, tags, bilan hebdo'}
                  </span>
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                  isTrendsAccordionOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isTrendsAccordionOpen ? (
              <div className="space-y-4 border-t border-slate-100 px-3 pb-4 pt-3 dark:border-slate-800">
                {deepAnalysisWidgets.map((id) => renderSafeWidget(id))}
              </div>
            ) : null}
          </section>
        ) : null}
      </div>

      {/* Drill-down 1 : Entrées & sorties → Répartition 50/30/20 + Tendances (si >= 2 mois) */}
      <BottomSheet
        isOpen={isCashFlowDetailOpen}
        onClose={() => setIsCashFlowDetailOpen(false)}
        title={isEn ? 'Breakdown & Trends' : 'Répartition & Tendances'}
      >
        <div className="space-y-4 pb-6">
          {renderSafeWidget('allocation_donut')}
          {trends.length >= 2 ? renderSafeWidget('trends') : null}
        </div>
      </BottomSheet>

      {/* Drill-down 2 : Budget quotidien → Projection fin de mois */}
      <BottomSheet
        isOpen={isDailyBudgetDetailOpen}
        onClose={() => setIsDailyBudgetDetailOpen(false)}
        title={isEn ? 'End-of-Month Forecast' : 'Projection fin de mois'}
      >
        <div className="space-y-4 pb-6">
          {renderSafeWidget('pace_projection')}
        </div>
      </BottomSheet>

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
