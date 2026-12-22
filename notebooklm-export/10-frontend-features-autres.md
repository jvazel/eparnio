# Eparnio — Frontend Features (Autres)

> Export généré automatiquement pour NotebookLM — **101 fichiers**.

## Table des matières

- `frontend/src/features/analytics/ActivationChecklistCard.tsx`
- `frontend/src/features/analytics/AllocationDonut.tsx`
- `frontend/src/features/analytics/AllocationTargetSheet.tsx`
- `frontend/src/features/analytics/AnomalousExpensesCard.tsx`
- `frontend/src/features/analytics/BehavioralInsightsCard.tsx`
- `frontend/src/features/analytics/BudgetDashboardConfigSheet.tsx`
- `frontend/src/features/analytics/BudgetKpiStrip.tsx`
- `frontend/src/features/analytics/CashFlowSummaryCard.tsx`
- `frontend/src/features/analytics/CollapsibleSection.tsx`
- `frontend/src/features/analytics/ContextualNudgeBanner.tsx`
- `frontend/src/features/analytics/DailyBudgetCard.tsx`
- `frontend/src/features/analytics/EnvelopeBreakdownCard.tsx`
- `frontend/src/features/analytics/EnvelopeComparisonCard.tsx`
- `frontend/src/features/analytics/EnvelopeRecalibrationCard.tsx`
- `frontend/src/features/analytics/EnvelopesAtRiskCard.tsx`
- `frontend/src/features/analytics/GettingStartedCard.tsx`
- `frontend/src/features/analytics/GettingStartedMiniBar.tsx`
- `frontend/src/features/analytics/HabitMilestonesCard.tsx`
- `frontend/src/features/analytics/MemberBreakdownCard.tsx`
- `frontend/src/features/analytics/MonthComparatorSheet.tsx`
- `frontend/src/features/analytics/MonthlyInsights.tsx`
- `frontend/src/features/analytics/PaceProjectionCard.tsx`
- `frontend/src/features/analytics/PendingReimbursementsCard.tsx`
- `frontend/src/features/analytics/ResilienceCard.tsx`
- `frontend/src/features/analytics/SavingsHealthCard.tsx`
- `frontend/src/features/analytics/SerenityDetailSheet.tsx`
- `frontend/src/features/analytics/SerenityScoreCard.tsx`
- `frontend/src/features/analytics/SharedActivityCard.tsx`
- `frontend/src/features/analytics/SilentDriftsCard.tsx`
- `frontend/src/features/analytics/TagAnalyticsCard.tsx`
- `frontend/src/features/analytics/TagDetailModal.tsx`
- `frontend/src/features/analytics/TrendsCard.tsx`
- `frontend/src/features/analytics/ViewModePillBar.tsx`
- `frontend/src/features/analytics/WeeklyDigestCard.tsx`
- `frontend/src/features/analytics/WeeklyDigestSheet.tsx`
- `frontend/src/features/analytics/dashboardWidgets.ts`
- `frontend/src/features/app/AppModalsHost.tsx`
- `frontend/src/features/app/AppStatusBanner.tsx`
- `frontend/src/features/app/AppTabContent.tsx`
- `frontend/src/features/app/AuthSplashFallback.tsx`
- `frontend/src/features/app/EnvelopeDetailContainer.tsx`
- `frontend/src/features/app/EnvelopeSavingsTransferHost.tsx`
- `frontend/src/features/app/SavingsModalsHost.tsx`
- `frontend/src/features/app/TransactionModalsHost.tsx`
- `frontend/src/features/app/WorkspaceModalsHost.tsx`
- `frontend/src/features/app/splashTips.ts`
- `frontend/src/features/app/useAppShellController.ts`
- `frontend/src/features/auth/AuthScreen.tsx`
- `frontend/src/features/auth/NotificationsSettingsSection.tsx`
- `frontend/src/features/auth/OnboardingWizard.tsx`
- `frontend/src/features/auth/ProfileSheet.tsx`
- `frontend/src/features/auth/onboarding/OnboardingStep4Form.tsx`
- `frontend/src/features/auth/onboarding/onboardingPresets.ts`
- `frontend/src/features/auth/profile/ProfileDangerZone.tsx`
- `frontend/src/features/auth/profile/ProfileIdentitySection.tsx`
- `frontend/src/features/auth/profile/ProfilePreferencesSection.tsx`
- `frontend/src/features/auth/profile/ProfileSecurityExtras.tsx`
- `frontend/src/features/auth/profile/ProfileSecuritySection.tsx`
- `frontend/src/features/auth/screen/AuthLoginExtras.tsx`
- `frontend/src/features/auth/screen/AuthModeHeader.tsx`
- `frontend/src/features/auth/screen/AuthPasswordField.tsx`
- `frontend/src/features/auth/screen/AuthRegisterIdentityFields.tsx`
- `frontend/src/features/auth/screen/AuthResetRecoveryField.tsx`
- `frontend/src/features/auth/screen/authScreen.utils.ts`
- `frontend/src/features/savings/GoalContributionSheet.tsx`
- `frontend/src/features/savings/GoalDetailSheet.tsx`
- `frontend/src/features/savings/GoalForecastSheet.tsx`
- `frontend/src/features/savings/GoalFormSheet.tsx`
- `frontend/src/features/savings/GoalWithdrawalSheet.tsx`
- `frontend/src/features/savings/SavingsGoalCard.tsx`
- `frontend/src/features/savings/SavingsGoalMovementsList.tsx`
- `frontend/src/features/savings/SavingsGoalsList.tsx`
- `frontend/src/features/savings/sinkingFund.ts`
- `frontend/src/features/shared-budget/ActivityFeedSheet.tsx`
- `frontend/src/features/shared-budget/ContributionCalculatorSheet.tsx`
- `frontend/src/features/shared-budget/InvitePartnerSheet.tsx`
- `frontend/src/features/shared-budget/MembersList.tsx`
- `frontend/src/features/shared-budget/QrCodeModal.tsx`
- `frontend/src/features/tabs/BudgetTab.tsx`
- `frontend/src/features/tabs/EnvelopesTab.tsx`
- `frontend/src/features/tabs/FixedChargesTab.tsx`
- `frontend/src/features/tabs/RevenuesTab.tsx`
- `frontend/src/features/tabs/SavingsTab.tsx`
- `frontend/src/features/tabs/index.ts`
- `frontend/src/features/tabs/useBudgetTabController.ts`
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

## `frontend/src/features/analytics/ActivationChecklistCard.tsx`

```tsx
import { CheckCircle2, ChevronDown, ChevronUp, Circle, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { useTranslation } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export const ACTIVATION_CHECKLIST_DISMISSED_KEY = 'eparnio_activation_checklist_dismissed_v1';
const ACTIVATION_PWA_DONE_KEY = 'eparnio_activation_pwa_done_v1';

export interface ActivationChecklistCardProps {
  envelopes: EnvelopeItem[];
  summary: Pick<BudgetPeriodSummary, 'plannedIncome' | 'spentVariables'>;
  onNavigateToTab: (tab: TabId) => void;
  onOpenQuickAdd?: () => void;
}

interface ActivationStep {
  id: 'check_income' | 'first_expense' | 'install_pwa';
  label: string;
  done: boolean;
  onAction: () => void;
}

function isRunningAsStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const matchStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches ?? false;
  const iosStandalone = Boolean((window.navigator as { standalone?: boolean }).standalone);
  return matchStandalone || iosStandalone;
}

function readBooleanStorage(key: string): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeBooleanStorage(key: string, value: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    if (value) {
      window.localStorage.setItem(key, '1');
    } else {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Carte pliable/fermable « Premiers pas » post-onboarding sur l'onglet Budget.
 * Guide l'utilisateur sur ses 3 premières actions concrètes et se coche automatiquement.
 */
export function ActivationChecklistCard({
  envelopes,
  summary,
  onNavigateToTab,
  onOpenQuickAdd
}: ActivationChecklistCardProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  const [dismissed, setDismissed] = useState<boolean>(() =>
    readBooleanStorage(ACTIVATION_CHECKLIST_DISMISSED_KEY)
  );
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [pwaAcknowledged, setPwaAcknowledged] = useState<boolean>(
    () => isRunningAsStandalonePwa() || readBooleanStorage(ACTIVATION_PWA_DONE_KEY)
  );
  const [pwaHintVisible, setPwaHintVisible] = useState(false);

  useEffect(() => {
    if (isRunningAsStandalonePwa()) {
      setPwaAcknowledged(true);
    }
  }, []);

  // N'afficher la checklist d'activation que si le mois est déjà initialisé (au moins 1 revenu prévu)
  const hasPlannedIncome =
    summary.plannedIncome > 0 ||
    envelopes.some((env) => env.pillar === 'income' && env.allocatedAmount > 0);

  if (dismissed || !hasPlannedIncome) {
    return null;
  }

  const hasCheckedIncome = envelopes.some((env) => env.pillar === 'income' && env.isPaid);
  const hasFirstExpense =
    summary.spentVariables > 0 ||
    envelopes.some((env) => env.pillar === 'variable_envelope' && env.spentOrPaidAmount > 0);

  const handleInstallPwaClick = () => {
    setPwaAcknowledged(true);
    setPwaHintVisible(true);
    writeBooleanStorage(ACTIVATION_PWA_DONE_KEY, true);
  };

  const steps: ActivationStep[] = [
    {
      id: 'check_income',
      label: isEn ? 'Check off your 1st income (✓)' : 'Pointer ton 1er revenu (✓)',
      done: hasCheckedIncome,
      onAction: () => onNavigateToTab('revenus')
    },
    {
      id: 'first_expense',
      label: isEn
        ? 'Log your 1st expense with the + button'
        : 'Saisir ta 1re dépense avec le bouton +',
      done: hasFirstExpense,
      onAction: () => {
        if (onOpenQuickAdd) {
          onOpenQuickAdd();
        } else {
          onNavigateToTab('enveloppes');
        }
      }
    },
    {
      id: 'install_pwa',
      label: isEn
        ? 'Install Eparnio on your home screen (PWA)'
        : 'Installer Eparnio sur l’écran d’accueil (PWA)',
      done: pwaAcknowledged,
      onAction: handleInstallPwaClick
    }
  ];

  const completedCount = steps.filter((s) => s.done).length;
  const totalCount = steps.length;

  if (completedCount === totalCount && !pwaHintVisible) {
    return null;
  }

  const progressPct = Math.round((completedCount / totalCount) * 100);

  const handleDismiss = () => {
    setDismissed(true);
    writeBooleanStorage(ACTIVATION_CHECKLIST_DISMISSED_KEY, true);
  };

  return (
    <section
      aria-label={isEn ? 'First steps checklist' : 'Checklist Premiers pas'}
      className="rounded-2xl border border-violet-200/80 bg-white p-3.5 shadow-card dark:border-violet-800/50 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-100">
              {isEn
                ? `First steps · ${completedCount}/${totalCount}`
                : `Premiers pas · ${completedCount}/${totalCount}`}
            </span>
            <span className="mt-1 block h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <span
                className="block h-full rounded-full bg-violet-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </span>
          </span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={isEn ? 'Dismiss first steps' : 'Fermer la checklist Premiers pas'}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {isExpanded ? (
        <ul className="mt-3 space-y-1.5">
          {steps.map((step) => (
            <li key={step.id}>
              <button
                type="button"
                onClick={step.onAction}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  step.done
                    ? 'bg-emerald-50/70 text-emerald-700 line-through dark:bg-emerald-950/30 dark:text-emerald-300'
                    : 'bg-slate-50 text-slate-700 hover:bg-violet-50 hover:text-violet-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-violet-950/40'
                }`}
              >
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1">{step.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {pwaHintVisible && isExpanded ? (
        <p className="mt-2 rounded-xl bg-violet-50 px-2.5 py-1.5 text-[11px] text-violet-800 dark:bg-violet-950/40 dark:text-violet-200">
          {isEn
            ? 'Tip: use your browser menu → "Add to Home Screen" to launch Eparnio like a native app.'
            : 'Astuce : utilise le menu de ton navigateur → « Ajouter à l’écran d’accueil » pour lancer Eparnio en 1 tap.'}
        </p>
      ) : null}
    </section>
  );
}

```

---

## `frontend/src/features/analytics/AllocationDonut.tsx`

```tsx
import { SlidersHorizontal } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { AllocationAnalytics, AllocationTarget } from '../../types/budget.types';

export interface AllocationDonutProps {
  allocation: AllocationAnalytics;
  allocationTarget?: AllocationTarget;
  onEditTarget?: () => void;
}

/**
 * Carte 3 de l'onglet « Budget » (« Part des dépenses par rapport aux revenus ») :
 * Donut 3 couleurs (Fixe violet, Variable bleu, Épargne vert) et légende en pourcentages.
 */
export function AllocationDonutCard({
  allocation,
  allocationTarget,
  onEditTarget
}: AllocationDonutProps) {
  const { t } = useTranslation('analytics');
  const size = 112;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const positiveItems = allocation.items.filter((item) => item.amount > 0);
  const segmentsTotal = positiveItems.reduce((acc, item) => acc + item.amount, 0);
  let cumulativeOffset = 0;

  const targetByKey: Record<'fixed' | 'variable' | 'savings', number> | null = allocationTarget
    ? {
        fixed: allocationTarget.fixedPct,
        variable: allocationTarget.variablePct,
        savings: allocationTarget.savingsPct
      }
    : null;

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('allocation.title')}
        </h2>
        {onEditTarget && allocationTarget ? (
          <button
            type="button"
            onClick={onEditTarget}
            aria-label={t('allocation.editTargetAria')}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-slate-600 transition hover:bg-violet-50 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-violet-950/50 dark:hover:text-violet-300"
          >
            <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
            <span>
              {t('allocation.targetBadge', {
                fixed: allocationTarget.fixedPct,
                variable: allocationTarget.variablePct,
                savings: allocationTarget.savingsPct
              })}
            </span>
          </button>
        ) : null}
      </div>
      <div className="flex items-center gap-4">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={
            segmentsTotal > 0
              ? `Répartition des dépenses : ${allocation.items
                  .map((item) => `${item.label} ${item.percentage.toFixed(1)}%`)
                  .join(', ')}`
              : 'Aucune dépense ou épargne saisie sur la période'
          }
          className="shrink-0 -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
          />
          {segmentsTotal > 0
            ? positiveItems.map((item) => {
                const ratio = item.amount / segmentsTotal;
                const dashLength = ratio * circumference;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += dashLength;

                return (
                  <circle
                    key={item.key}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={item.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${dashLength} ${circumference}`}
                    strokeDashoffset={dashOffset}
                  />
                );
              })
            : null}
        </svg>

        <ul className="min-w-0 flex-1 space-y-2.5">
          {allocation.items.map((item) => (
            <li key={item.key} className="flex items-center justify-between gap-2 text-xs">
              <span className="flex min-w-0 items-center gap-2 text-slate-700">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="truncate font-medium">{item.label}</span>
              </span>
              <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {item.percentage.toFixed(1)}%
                {targetByKey ? (
                  <span className="ml-1 text-[11px] font-normal text-slate-400">
                    (cible {targetByKey[item.key]}%)
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export { AllocationDonutCard as AllocationDonut };

```

---

## `frontend/src/features/analytics/AllocationTargetSheet.tsx`

```tsx
import { Check, Lock, Minus, Plus, Unlock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { AllocationTarget, AllocationTargetPreset } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export const ALLOCATION_PRESETS: Array<{
  id: Exclude<AllocationTargetPreset, 'custom'>;
  emoji: string;
  label: string;
  subtitle: string;
  fixedPct: number;
  variablePct: number;
  savingsPct: number;
}> = [
  {
    id: 'classic',
    emoji: '⚖️',
    label: 'Classique',
    subtitle: '50 / 30 / 20',
    fixedPct: 50,
    variablePct: 30,
    savingsPct: 20
  },
  {
    id: 'tight',
    emoji: '🏙️',
    label: 'Loyer élevé',
    subtitle: '65 / 25 / 10',
    fixedPct: 65,
    variablePct: 25,
    savingsPct: 10
  },
  {
    id: 'saver',
    emoji: '🚀',
    label: 'Épargne forte',
    subtitle: '50 / 20 / 30',
    fixedPct: 50,
    variablePct: 20,
    savingsPct: 30
  }
];

type AllocationKey = 'fixedPct' | 'variablePct' | 'savingsPct';

/**
 * Rééquilibre automatiquement les 3 pourcentages pour garantir une somme strictement égale à 100 %.
 */
export function rebalanceAllocationPercentages(
  current: Pick<AllocationTarget, 'fixedPct' | 'variablePct' | 'savingsPct'>,
  changedKey: AllocationKey,
  nextRawValue: number,
  lockedKey: AllocationKey | null = null
): Pick<AllocationTarget, 'fixedPct' | 'variablePct' | 'savingsPct'> {
  const keys: AllocationKey[] = ['fixedPct', 'variablePct', 'savingsPct'];
  const otherKeys = keys.filter((k) => k !== changedKey);

  const effectiveLock = lockedKey && lockedKey !== changedKey ? lockedKey : null;
  const maxAllowed = effectiveLock ? 100 - current[effectiveLock] : 100;
  const clampedValue = Math.max(0, Math.min(maxAllowed, Math.round(nextRawValue)));

  const next = { ...current, [changedKey]: clampedValue };
  const remaining = 100 - clampedValue;

  if (effectiveLock) {
    const freeKey = otherKeys.find((k) => k !== effectiveLock)!;
    next[freeKey] = Math.max(0, remaining - next[effectiveLock]);
    return next;
  }

  const [firstOther, secondOther] = otherKeys;
  const otherSum = current[firstOther] + current[secondOther];

  if (otherSum === 0) {
    const firstVal = Math.floor(remaining / 2);
    next[firstOther] = firstVal;
    next[secondOther] = remaining - firstVal;
  } else {
    const firstVal = Math.max(
      0,
      Math.min(remaining, Math.round((current[firstOther] / otherSum) * remaining))
    );
    next[firstOther] = firstVal;
    next[secondOther] = remaining - firstVal;
  }

  return next;
}

export interface AllocationTargetSheetProps {
  isOpen: boolean;
  onClose: () => void;
  initialTarget?: AllocationTarget;
  plannedIncome?: number;
  isSaving?: boolean;
  onSave: (target: AllocationTarget) => Promise<void> | void;
}

const DEFAULT_TARGET: AllocationTarget = {
  preset: 'classic',
  fixedPct: 50,
  variablePct: 30,
  savingsPct: 20
};

/**
 * Tiroir Mobile-First permettant de choisir un profil type ou de personnaliser librement
 * la répartition cible (Fixes / Variables / Épargne = 100 %).
 */
export function AllocationTargetSheet({
  isOpen,
  onClose,
  initialTarget,
  plannedIncome = 0,
  isSaving = false,
  onSave
}: AllocationTargetSheetProps) {
  const { t } = useTranslation('analyticsDomain');
  const [target, setTarget] = useState<AllocationTarget>(initialTarget ?? DEFAULT_TARGET);
  const [lockedKey, setLockedKey] = useState<AllocationKey | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const presetLabels: Record<Exclude<AllocationTargetPreset, 'custom'>, string> = {
    classic: t('allocPresetClassic'),
    tight: t('allocPresetTight'),
    saver: t('allocPresetSaver')
  };

  useEffect(() => {
    if (isOpen) {
      setTarget(initialTarget ?? DEFAULT_TARGET);
      setLockedKey(null);
      setErrorMessage(null);
    }
  }, [isOpen, initialTarget]);

  const handleSelectPreset = (presetId: Exclude<AllocationTargetPreset, 'custom'>) => {
    const found = ALLOCATION_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setLockedKey(null);
    setTarget({
      preset: found.id,
      fixedPct: found.fixedPct,
      variablePct: found.variablePct,
      savingsPct: found.savingsPct
    });
  };

  const handleChangeValue = (key: AllocationKey, value: number) => {
    const rebalanced = rebalanceAllocationPercentages(target, key, value, lockedKey);
    const matchingPreset = ALLOCATION_PRESETS.find(
      (p) =>
        p.fixedPct === rebalanced.fixedPct &&
        p.variablePct === rebalanced.variablePct &&
        p.savingsPct === rebalanced.savingsPct
    );
    setTarget({
      preset: matchingPreset ? matchingPreset.id : 'custom',
      ...rebalanced
    });
  };

  const handleSubmit = async () => {
    setErrorMessage(null);
    try {
      await onSave(target);
      onClose();
    } catch {
      setErrorMessage(t('allocSaveError'));
    }
  };

  const rows: Array<{
    key: AllocationKey;
    label: string;
    color: string;
    barCls: string;
  }> = [
    { key: 'fixedPct', label: t('allocFixedLabel'), color: '#8B5CF6', barCls: 'bg-violet-500' },
    { key: 'variablePct', label: t('allocVariableLabel'), color: '#3B82F6', barCls: 'bg-blue-500' },
    { key: 'savingsPct', label: t('allocSavingsLabel'), color: '#22C55E', barCls: 'bg-emerald-500' }
  ];

  const totalPct = target.fixedPct + target.variablePct + target.savingsPct;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('allocSheetTitle')}
      errorMessage={errorMessage}
    >
      <div className="space-y-4 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('allocSheetDesc')}
        </p>

        {/* Grille 2x2 des profils types + Personnalisé */}
        <div className="grid grid-cols-2 gap-2.5">
          {ALLOCATION_PRESETS.map((preset) => {
            const isActive = target.preset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`flex min-h-11 flex-col items-start rounded-2xl border p-3 text-left transition ${
                  isActive
                    ? 'border-violet-500 bg-violet-50/80 dark:border-violet-400 dark:bg-violet-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70'
                }`}
              >
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {preset.emoji} {presetLabels[preset.id]}
                </span>
                <span className="mt-0.5 text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                  {preset.subtitle}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setTarget((prev) => ({ ...prev, preset: 'custom' }))}
            className={`flex min-h-11 flex-col items-start rounded-2xl border p-3 text-left transition ${
              target.preset === 'custom'
                ? 'border-violet-500 bg-violet-50/80 dark:border-violet-400 dark:bg-violet-950/40'
                : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70'
            }`}
          >
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
              🎛️ {t('allocCustomLabel')}
            </span>
            <span className="mt-0.5 text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
              {target.fixedPct} / {target.variablePct} / {target.savingsPct}
            </span>
          </button>
        </div>

        {/* Barre empilée visuelle en direct */}
        <div className="space-y-1.5">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {target.fixedPct > 0 ? (
              <div
                className="h-full bg-violet-500 transition-all duration-150"
                style={{ width: `${target.fixedPct}%` }}
              />
            ) : null}
            {target.variablePct > 0 ? (
              <div
                className="h-full bg-blue-500 transition-all duration-150"
                style={{ width: `${target.variablePct}%` }}
              />
            ) : null}
            {target.savingsPct > 0 ? (
              <div
                className="h-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${target.savingsPct}%` }}
              />
            ) : null}
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>{t('allocAutoBalanced')}</span>
            <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {t('allocTotalPct', { pct: totalPct })}
            </span>
          </div>
        </div>

        {/* 3 lignes de réglage tactile */}
        <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          {rows.map((row) => {
            const value = target[row.key];
            const isLocked = lockedKey === row.key;
            const euroPreview =
              plannedIncome > 0 ? Math.round((plannedIncome * value) / 100) : null;

            return (
              <div key={row.key} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: row.color }}
                      aria-hidden="true"
                    />
                    {row.label}
                  </span>

                  <div className="flex items-center gap-2">
                    {euroPreview !== null ? (
                      <span
                        data-sensitive-amount="true"
                        className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400"
                      >
                        ≈ {formatCurrency(euroPreview)}
                      </span>
                    ) : null}
                    <span className="min-w-[42px] text-right text-xs font-bold tabular-nums text-slate-900 dark:text-slate-50">
                      {value} %
                    </span>
                    <button
                      type="button"
                      onClick={() => setLockedKey(isLocked ? null : row.key)}
                      aria-label={
                        isLocked
                          ? t('allocUnlockAria', { label: row.label })
                          : t('allocLockAria', { label: row.label })
                      }
                      className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                        isLocked
                          ? 'border-violet-400 bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300'
                          : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600 dark:border-slate-700 dark:bg-slate-800'
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isLocked || value <= 0}
                    onClick={() => handleChangeValue(row.key, value - 5)}
                    aria-label={t('allocDecreaseAria', { label: row.label })}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    disabled={isLocked}
                    value={value}
                    aria-label={t('allocRangeAria', { label: row.label })}
                    onChange={(e) => handleChangeValue(row.key, Number(e.target.value))}
                    className="h-2 flex-1 cursor-pointer accent-violet-600 disabled:opacity-40"
                  />

                  <button
                    type="button"
                    disabled={isLocked || value >= 100}
                    onClick={() => handleChangeValue(row.key, value + 5)}
                    aria-label={t('allocIncreaseAria', { label: row.label })}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          disabled={isSaving || totalPct !== 100}
          onClick={() => void handleSubmit()}
          className="min-h-12 w-full rounded-2xl bg-eparnio-blue py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 disabled:opacity-50"
        >
          {isSaving ? t('allocSaving') : t('allocSaveBtn')}
        </button>
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/analytics/AnomalousExpensesCard.tsx`

```tsx
import { AlertTriangle, Check } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { DetectedAnomalyItem } from '../../services/transaction.service';
import { formatCurrency } from '../../utils/format';

export interface AnomalousExpensesCardProps {
  anomalies: DetectedAnomalyItem[];
  onDismiss: (transactionId: string) => void;
}

export function AnomalousExpensesCard({ anomalies, onDismiss }: AnomalousExpensesCardProps) {
  const { t } = useTranslation('analyticsDomain');
  if (anomalies.length === 0) return null;

  return (
    <Card className="space-y-3 border-amber-200/80 bg-amber-50/50 dark:border-amber-900/60 dark:bg-amber-950/20">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('anomaliesTitle')}
        </h3>
      </div>

      <div className="space-y-2">
        {anomalies.map((item) => (
          <div
            key={item.transactionId}
            className="flex items-start justify-between gap-2 rounded-2xl border border-amber-200/70 bg-white/90 p-3 dark:border-amber-900/40 dark:bg-slate-900/70"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.label} · {formatCurrency(item.amount)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {item.envelopeName} — {item.reason}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(item.transactionId)}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Check className="h-3.5 w-3.5" />
              {t('anomaliesNormalBtn')}
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/BehavioralInsightsCard.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { CalendarClock, Clock, Sparkles } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { fetchBehavioralInsights } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

const DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export interface BehavioralInsightsCardProps {
  budgetId: string | null | undefined;
  periodId: string | null | undefined;
  showEmptyState?: boolean;
}

/**
 * Carte Just-in-Time « Habitudes & Timing » :
 * n'affiche rien en Cold Start sauf si `showEmptyState` est activé dans un onglet dédié.
 */
export function BehavioralInsightsCard({
  budgetId,
  periodId,
  showEmptyState = false
}: BehavioralInsightsCardProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';

  const { data } = useQuery({
    queryKey: ['behavioral-insights', budgetId, periodId],
    queryFn: () => fetchBehavioralInsights(budgetId!, periodId!),
    enabled: Boolean(budgetId && periodId),
    staleTime: 300_000,
    retry: false
  });

  if (!data) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        {isEn
          ? 'Not enough history yet to surface spending habits.'
          : 'Pas encore assez d’historique pour dégager des habitudes.'}
      </div>
    ) : null;
  }

  const { spendingRhythm, seasonality, reimbursementDelays } = data;
  const hasPeakDays = spendingRhythm.peakDays.length > 0;
  const hasFrontLoaded = spendingRhythm.frontLoadedEnvelopes.length > 0;
  const hasSeasonality = seasonality.hasEnoughHistory && seasonality.suggestedMonthlySinkingFund > 0;
  const hasDelays = reimbursementDelays.length > 0;

  if (!hasPeakDays && !hasFrontLoaded && !hasSeasonality && !hasDelays) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        {isEn
          ? 'No notable spending pattern yet — keep tracking your expenses.'
          : 'Pas encore de motif marquant détecté — continuez votre suivi.'}
      </div>
    ) : null;
  }

  return (
    <div className="space-y-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/60 p-3.5 dark:border-violet-800/60 dark:bg-violet-950/25">
      <p className="flex items-center gap-1.5 text-xs font-bold text-violet-800 dark:text-violet-300">
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span>{isEn ? 'Spending habits' : 'Habitudes & rythme'}</span>
      </p>

      {hasPeakDays && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90">
          <div className="flex min-w-0 items-center gap-2">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-eparnio-violet" />
            <p className="truncate text-slate-800 dark:text-slate-100">
              {isEn
                ? `${DAY_NAMES_EN[spendingRhythm.peakDays[0].dayOfWeek] ?? spendingRhythm.peakDays[0].dayName}: ${spendingRhythm.peakDays[0].ratioToAverage}× avg spend`
                : `${spendingRhythm.peakDays[0].dayName} : ${spendingRhythm.peakDays[0].ratioToAverage}× la moyenne`}
            </p>
          </div>
          <span className="privacy-amount shrink-0 font-semibold tabular-nums text-slate-600 dark:text-slate-300">
            {formatCurrency(spendingRhythm.peakDays[0].averageAmount)}
          </span>
        </div>
      )}

      {hasFrontLoaded && (
        <div className="rounded-xl bg-white/90 px-3 py-2 text-xs text-slate-800 dark:bg-slate-900/90 dark:text-slate-100">
          {isEn
            ? `${spendingRhythm.frontLoadedEnvelopes[0].envelopeName}: ${spendingRhythm.frontLoadedEnvelopes[0].earlySharePercent}% spent in first 10 days`
            : `${spendingRhythm.frontLoadedEnvelopes[0].envelopeName} : ${spendingRhythm.frontLoadedEnvelopes[0].earlySharePercent} % consommé dès J1–J10`}
        </div>
      )}

      {hasSeasonality && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90">
          <span className="text-slate-700 dark:text-slate-200">
            {isEn ? 'Suggested seasonal sinking fund' : 'Lissage saisonnier conseillé'}
          </span>
          <span className="privacy-amount shrink-0 font-bold tabular-nums text-eparnio-violet dark:text-violet-300">
            {formatCurrency(seasonality.suggestedMonthlySinkingFund)}/mois
          </span>
        </div>
      )}

      {hasDelays && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90">
          <span className="flex min-w-0 items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="truncate">{reimbursementDelays[0].sourceLabel}</span>
          </span>
          <span className="shrink-0 font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
            ~{reimbursementDelays[0].medianDays} j
          </span>
        </div>
      )}
    </div>
  );
}

```

---

## `frontend/src/features/analytics/BudgetDashboardConfigSheet.tsx`

```tsx
import { ArrowDown, ArrowUp, GripVertical, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { markGestureHintSeen, useGestureHint } from '../../hooks/useGestureHint';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import type {
  BudgetViewMode,
  DashboardLayout,
  DashboardSubViewId,
  DashboardWidgetId
} from '../../types/budget.types';
import {
  DASHBOARD_SECTION_ORDER,
  DASHBOARD_SUB_VIEWS,
  DASHBOARD_WIDGET_REGISTRY,
  resolveDashboardLayout,
  type DashboardSectionId
} from './dashboardWidgets';

export interface BudgetDashboardConfigSheetProps {
  isOpen: boolean;
  onClose: () => void;
  dashboardLayout?: DashboardLayout;
  budgetViewMode: BudgetViewMode;
  isSharedBudget: boolean;
  isSaving?: boolean;
  onSave: (
    layout: DashboardLayout | null,
    nextViewMode?: BudgetViewMode
  ) => Promise<void> | void;
}

const WIDGET_MAP = new Map(DASHBOARD_WIDGET_REGISTRY.map((item) => [item.id, item]));

export function BudgetDashboardConfigSheet({
  isOpen,
  onClose,
  dashboardLayout,
  budgetViewMode,
  isSharedBudget,
  isSaving = false,
  onSave
}: BudgetDashboardConfigSheetProps) {
  const { t, language } = useTranslation('analytics');
  const isEn = language === 'en';
  const { t: tCommon } = useTranslation('common');
  const { t: tBudget } = useTranslation('budget');
  const [order, setOrder] = useState<DashboardWidgetId[]>([]);
  const [hidden, setHidden] = useState<DashboardWidgetId[]>([]);
  const [hiddenSubViews, setHiddenSubViews] = useState<DashboardSubViewId[]>([]);
  const [activeSectionTab, setActiveSectionTab] = useState<DashboardSectionId>('essential');

  useEffect(() => {
    if (!isOpen) return;
    const resolved = resolveDashboardLayout(dashboardLayout, budgetViewMode);
    setOrder(resolved.order);
    setHidden(Array.from(resolved.hiddenSet));
    setHiddenSubViews(resolved.hiddenSubViews);
  }, [isOpen, dashboardLayout, budgetViewMode]);

  const visibleWidgetsInList = order.filter((id) => {
    const def = WIDGET_MAP.get(id);
    if (!def || def.hiddenFromConfig) return false;
    if (def.requiresSharedBudget && !isSharedBudget) return false;
    return true;
  });

  const visibleSectionTabs = DASHBOARD_SECTION_ORDER.filter((sectionId) =>
    visibleWidgetsInList.some((id) => WIDGET_MAP.get(id)?.section === sectionId)
  );

  const sectionWidgets = visibleWidgetsInList.filter(
    (id) => WIDGET_MAP.get(id)?.section === activeSectionTab
  );

  const sectionLabels: Record<DashboardSectionId, string> = {
    essential: isEn ? 'Essential' : 'Essentiel',
    health: isEn ? 'Health' : 'Santé',
    trends: isEn ? 'Trends' : 'Tendances',
    tools: isEn ? 'Tools' : 'Outils'
  };

  const toggleWidget = (id: DashboardWidgetId) => {
    setHidden((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleReorderSectionWidgets = useCallback(
    (reorderedSectionIds: string[]) => {
      setOrder((prev) => {
        const sectionSet = new Set(reorderedSectionIds);
        let cursor = 0;
        return prev.map((widgetId) => {
          if (!sectionSet.has(widgetId)) return widgetId;
          const nextId = reorderedSectionIds[cursor] as DashboardWidgetId | undefined;
          cursor += 1;
          return nextId ?? widgetId;
        });
      });
    },
    []
  );

  const shouldPeekDragHandle = useGestureHint(
    'drag_reorder_handle',
    isOpen && sectionWidgets.length >= 2
  );

  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sectionWidgets,
    onReorder: (reorderedIds) => {
      markGestureHintSeen('drag_reorder_handle');
      handleReorderSectionWidgets(reorderedIds);
    },
    disabled: !isOpen || sectionWidgets.length < 2,
    axis: 'y'
  });

  const moveWidget = (id: DashboardWidgetId, direction: 'up' | 'down') => {
    const currentVisibleIdx = sectionWidgets.indexOf(id);
    if (currentVisibleIdx === -1) return;
    const targetVisibleIdx = direction === 'up' ? currentVisibleIdx - 1 : currentVisibleIdx + 1;
    if (targetVisibleIdx < 0 || targetVisibleIdx >= sectionWidgets.length) return;

    const targetId = sectionWidgets[targetVisibleIdx];
    if (!targetId) return;

    setOrder((prev) => {
      const next = [...prev];
      const idxA = next.indexOf(id);
      const idxB = next.indexOf(targetId);
      if (idxA === -1 || idxB === -1) return prev;
      [next[idxA], next[idxB]] = [next[idxB]!, next[idxA]!];
      return next;
    });
  };

  const toggleSubView = (subViewId: DashboardSubViewId) => {
    setHiddenSubViews((prev) =>
      prev.includes(subViewId) ? prev.filter((item) => item !== subViewId) : [...prev, subViewId]
    );
  };

  const handleSave = async () => {
    await onSave({
      order,
      hidden,
      hiddenSubViews
    });
    onClose();
  };

  const handleReset = async () => {
    await onSave(null);
    onClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('customizeDashboard')}
      size="full"
      footer={
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            fullWidth
            onClick={() => {
              triggerHaptic('success');
              void handleSave();
            }}
            disabled={isSaving}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            {isSaving ? tCommon('saving') : t('saveLayout')}
          </Button>
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              triggerHaptic('medium');
              void handleReset();
            }}
            disabled={isSaving}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {tCommon('reset')}
          </Button>
        </div>
      }
    >
      <div className="space-y-5 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('customizeDescription')}
        </p>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('visibleSubViews')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {DASHBOARD_SUB_VIEWS.map((subView) => {
              const isVisible = !hiddenSubViews.includes(subView.id);
              return (
                <button
                  key={subView.id}
                  type="button"
                  role="switch"
                  aria-checked={isVisible}
                  onClick={() => {
                    triggerHaptic('light');
                    toggleSubView(subView.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-2xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    isVisible
                      ? 'border-violet-300 bg-violet-50/80 text-violet-900 dark:border-violet-700 dark:bg-violet-950/40 dark:text-violet-100'
                      : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <span>{tBudget(`subViews.${subView.id}`)}</span>
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-full ${
                      isVisible ? 'bg-violet-600 dark:bg-violet-400' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Cartes d’analyse ({visibleWidgetsInList.filter((id) => !hidden.includes(id)).length}/
              {visibleWidgetsInList.length})
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Widget sections' : 'Onglets de cartes'}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {visibleSectionTabs.map((sectionId) => {
              const itemsInSection = visibleWidgetsInList.filter(
                (id) => WIDGET_MAP.get(id)?.section === sectionId
              );
              if (itemsInSection.length === 0) return null;
              const enabledInSection = itemsInSection.filter((id) => !hidden.includes(id)).length;
              const isActive = activeSectionTab === sectionId;
              return (
                <button
                  key={sectionId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (!isActive) triggerHaptic('light');
                    setActiveSectionTab(sectionId);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-eparnio-violet text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span>{sectionLabels[sectionId]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {enabledInSection}/{itemsInSection.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {sectionWidgets.map((widgetId, index) => {
              const def = WIDGET_MAP.get(widgetId);
              if (!def) return null;
              const isEnabled = !hidden.includes(widgetId);
              const isBeingDragged = draggingId === widgetId;
              const isDropTarget = overId === widgetId && draggingId !== null && draggingId !== widgetId;
              return (
                <div
                  key={widgetId}
                  ref={registerItemRef(widgetId)}
                  style={
                    isBeingDragged
                      ? { transform: `translate3d(0, ${dragOffset.y}px, 0)` }
                      : undefined
                  }
                  className={`flex items-center justify-between gap-2 rounded-2xl border p-2.5 transition-shadow ${
                    isBeingDragged
                      ? 'relative z-20 scale-[1.02] border-[#7C3AED] bg-white shadow-lg ring-2 ring-violet-400/40 dark:border-violet-400 dark:bg-slate-800'
                      : isDropTarget
                        ? 'border-dashed border-[#7C3AED] bg-violet-50/70 dark:border-violet-400 dark:bg-violet-950/30'
                        : 'border-slate-200/80 bg-white dark:border-slate-700/80 dark:bg-slate-800/70'
                  }`}
                >
                  {sectionWidgets.length >= 2 ? (
                    <button
                      type="button"
                      {...getHandleProps(widgetId)}
                      aria-label={tCommon('reorder.dragHandleAria', { name: def.label })}
                      title={tCommon('reorder.dragHandleTitle')}
                      data-gesture-peek={shouldPeekDragHandle && index === 0 ? 'true' : undefined}
                      className={`flex h-11 w-8 shrink-0 cursor-grab items-center justify-center rounded-xl transition-all hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing dark:hover:bg-slate-700 dark:hover:text-slate-200 ${
                        shouldPeekDragHandle && index === 0
                          ? 'animate-pulse bg-violet-50 text-eparnio-violet ring-2 ring-violet-300/70 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-500/50'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      <GripVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    role="switch"
                    aria-checked={isEnabled}
                    aria-label={`${isEnabled ? 'Masquer' : 'Afficher'} ${def.label}`}
                    onClick={() => {
                      triggerHaptic('light');
                      toggleWidget(widgetId);
                    }}
                    className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 text-left"
                  >
                    <span
                      className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                        isEnabled ? 'bg-violet-600' : 'bg-slate-300 dark:bg-slate-600'
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                          isEnabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {def.label}
                      </span>
                      <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {def.description}
                      </span>
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light');
                        moveWidget(widgetId, 'up');
                      }}
                      disabled={index === 0}
                      aria-label={`Monter ${def.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light');
                        moveWidget(widgetId, 'down');
                      }}
                      disabled={index === sectionWidgets.length - 1}
                      aria-label={`Descendre ${def.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/analytics/BudgetKpiStrip.tsx`

```tsx
import { Landmark, ShieldCheck } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { BudgetViewMode, PeriodAnalytics } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface BudgetKpiStripProps {
  analytics: PeriodAnalytics;
  budgetViewMode: BudgetViewMode;
  activeBalance?: number | null;
  showCheckingKpi?: boolean;
  onSelectSerenity?: () => void;
  onSelectReconcile?: () => void;
  onSelectZeroBased?: () => void;
}

/**
 * Ruban compact en tête de `Budget → Synthèse` affichant uniquement les 2 indicateurs
 * qui n'ont pas de carte dédiée en dessous (Indice de Sérénité & Solde estimé).
 */
export function BudgetKpiStrip({
  analytics,
  budgetViewMode,
  activeBalance,
  showCheckingKpi = false,
  onSelectSerenity,
  onSelectReconcile,
  onSelectZeroBased
}: BudgetKpiStripProps) {
  const { t } = useTranslation('analyticsDomain');
  const serenityScore = analytics.serenityScore;

  void budgetViewMode;
  void onSelectZeroBased;
  const isSerenityVisible = Boolean(serenityScore);
  const isCheckingVisible = showCheckingKpi && typeof activeBalance === 'number';

  if (!isSerenityVisible && !isCheckingVisible) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t('kpiStripAria')}
      data-testid="budget-kpi-strip"
      className={`grid gap-2.5 ${isSerenityVisible && isCheckingVisible ? 'grid-cols-2' : 'grid-cols-1'}`}
    >
      {/* 1. Indice de Sérénité */}
      {isSerenityVisible && serenityScore ? (
        <button
          type="button"
          onClick={onSelectSerenity}
          className="rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
            <span className="truncate">{t('kpiSerenity')}</span>
          </div>
          <p className="mt-1 text-base font-extrabold tabular-nums text-violet-600 dark:text-violet-300">
            {serenityScore.score}/100
          </p>
        </button>
      ) : null}

      {/* 2. Solde estimé */}
      {isCheckingVisible && typeof activeBalance === 'number' ? (
        <button
          type="button"
          onClick={onSelectReconcile}
          disabled={!onSelectReconcile}
          className="rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-violet-300 disabled:cursor-default dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-600"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <Landmark className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
            <span className="truncate">{t('kpiCheckingBalance')}</span>
          </div>
          <p className="mt-1 text-base font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(activeBalance)}
          </p>
        </button>
      ) : null}
    </div>
  );
}

```

---

## `frontend/src/features/analytics/CashFlowSummaryCard.tsx`

```tsx
import { ChevronRight, CreditCard, Landmark, Mail, PiggyBank, Wallet } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { getLanguage, useTranslation } from '../../i18n';
import type { CashFlowAnalytics } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

export interface CashFlowSummaryCardProps {
  cashFlow: CashFlowAnalytics;
  activeBalance?: number;
  upcomingFixedCharges?: number;
  onOpenDetail?: () => void;
}

function MoneyBagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 3h6l-1.5 3h-3L9 3Z" />
      <path d="M8.5 6h7c2.8 2.2 4.5 5.4 4.5 9a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5c0-3.6 1.7-6.8 4.5-9Z" />
      <path d="M12 10v6" />
      <path d="M10 12h4" />
    </svg>
  );
}

/**
 * Carte 1 de l'onglet « Budget » (calibrée sur Finzee : « Entrées et sorties d'argent »)
 * présentant Revenus, Dépenses fixes, Dépenses variables, Epargne et Restant en gras.
 */
export function CashFlowSummaryCard({
  cashFlow,
  activeBalance,
  upcomingFixedCharges = 0,
  onOpenDetail
}: CashFlowSummaryCardProps) {
  const { t } = useTranslation('analytics');
  const isEn = getLanguage() === 'en';
  const rows = [
    {
      id: 'income',
      label: t('cashFlow.income'),
      amount: cashFlow.plannedIncome,
      badgeClass: 'bg-blue-50 text-blue-600',
      Icon: Wallet,
      isBold: false,
      amountClass: 'text-slate-800'
    },
    {
      id: 'fixed',
      label: t('cashFlow.fixed'),
      amount: cashFlow.plannedFixedCharges,
      badgeClass: 'bg-violet-50 text-violet-600',
      Icon: CreditCard,
      isBold: false,
      amountClass: 'text-slate-800'
    },
    {
      id: 'variable',
      label: t('cashFlow.variable'),
      amount: cashFlow.spentVariables,
      badgeClass: 'bg-indigo-50 text-indigo-600',
      Icon: Mail,
      isBold: false,
      amountClass: 'text-slate-800'
    },
    {
      id: 'savings',
      label: t('cashFlow.savings'),
      amount: cashFlow.plannedSavings,
      badgeClass: 'bg-sky-50 text-sky-600',
      Icon: PiggyBank,
      isBold: false,
      amountClass: 'text-slate-800'
    },
    {
      id: 'remaining',
      label: t('cashFlow.remaining'),
      amount: cashFlow.remainingToLive,
      badgeClass: 'bg-emerald-50 text-emerald-600',
      Icon: MoneyBagIcon,
      isBold: true,
      amountClass: cashFlow.remainingToLive < 0 ? 'text-red-600' : 'text-slate-900'
    }
  ];

  return (
    <Card>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('cashFlow.title')}
        </h2>
        {onOpenDetail ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onOpenDetail();
            }}
            className="inline-flex min-h-[32px] items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/40"
          >
            <span>{isEn ? 'Breakdown' : 'Répartition'}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {rows.map(({ id, label, amount, badgeClass, Icon, isBold, amountClass }) => (
          <li key={id} className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${badgeClass}`}
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>
              <span
                className={`truncate text-sm ${
                  isBold
                    ? 'font-bold text-slate-900 dark:text-slate-50'
                    : 'font-medium text-slate-700 dark:text-slate-300'
                }`}
              >
                {label}
              </span>
            </div>
            <span
              className={`shrink-0 text-sm tabular-nums ${
                isBold ? 'font-bold' : 'font-semibold'
              } ${amountClass} dark:text-slate-100`}
            >
              {formatCurrency(amount)}
            </span>
          </li>
        ))}
      </ul>

      {typeof activeBalance === 'number' && (
        <div className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
              aria-hidden="true"
            >
              <Landmark className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                Solde estimé en compte
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {upcomingFixedCharges > 0
                  ? `Hors ${formatCurrency(upcomingFixedCharges)} de charges à venir`
                  : 'Revenus perçus − dépenses passées'}
              </p>
            </div>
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

## `frontend/src/features/analytics/CollapsibleSection.tsx`

```tsx
import { ChevronDown } from 'lucide-react';
import { type ReactNode, useEffect, useId, useState } from 'react';

export const COLLAPSIBLE_SECTION_STORAGE_PREFIX = 'eparnio_budget_section_';

function readStoredOpenState(storageKey: string, defaultOpen: boolean): boolean {
  if (typeof window === 'undefined') {
    return defaultOpen;
  }
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    return defaultOpen;
  } catch {
    return defaultOpen;
  }
}

function writeStoredOpenState(storageKey: string, isOpen: boolean): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(storageKey, String(isOpen));
  } catch {
    // Ignorer les erreurs de stockage en navigation privée restreinte.
  }
}

export interface CollapsibleSectionProps {
  sectionId: string;
  title: string;
  icon: ReactNode;
  summary?: string;
  alertBadge?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * Section pliable accessible pour regrouper les cartes analytiques de `Budget → Synthèse`
 * avec résumé dynamique ou badge d'alerte lorsqu'elle est repliée, et mémorisation en session.
 */
export function CollapsibleSection({
  sectionId,
  title,
  icon,
  summary,
  alertBadge,
  defaultOpen = false,
  children
}: CollapsibleSectionProps) {
  const storageKey = `${COLLAPSIBLE_SECTION_STORAGE_PREFIX}${sectionId}`;
  const panelId = useId();
  const [isOpen, setIsOpen] = useState<boolean>(() =>
    readStoredOpenState(storageKey, defaultOpen)
  );

  useEffect(() => {
    setIsOpen(readStoredOpenState(storageKey, defaultOpen));
  }, [storageKey, defaultOpen]);

  const toggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      writeStoredOpenState(storageKey, next);
      return next;
    });
  };

  return (
    <section
      aria-label={title}
      data-testid={`collapsible-section-${sectionId}`}
      className="space-y-3"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggle}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 text-left shadow-sm transition-colors hover:border-violet-200 dark:border-slate-700/80 dark:bg-slate-800/90 dark:hover:border-violet-700/70"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300"
            aria-hidden="true"
          >
            {icon}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
              {title}
            </p>
            {!isOpen && summary ? (
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {summary}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!isOpen && alertBadge ? (
            <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-600 dark:bg-red-950/70 dark:text-red-300">
              {alertBadge}
            </span>
          ) : null}
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 dark:text-slate-500 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      {isOpen ? (
        <div id={panelId} className="space-y-4">
          {children}
        </div>
      ) : null}
    </section>
  );
}

```

---

## `frontend/src/features/analytics/ContextualNudgeBanner.tsx`

```tsx
import { Sparkles, X } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { ContextualNudgeId } from '../../utils/progressiveDisclosure';

export interface ContextualNudgeBannerProps {
  nudgeId: ContextualNudgeId;
  onAction: (nudgeId: ContextualNudgeId) => void;
  onDismiss: (nudgeId: ContextualNudgeId) => void;
}

const NUDGE_COPY: Record<
  ContextualNudgeId,
  {
    fr: { text: string; cta: string };
    en: { text: string; cta: string };
  }
> = {
  month_closing: {
    fr: {
      text: 'Ton cycle se termine bientôt : prépare le mois suivant en 1 minute.',
      cta: 'Clôturer le mois'
    },
    en: {
      text: 'Your cycle ends soon: wrap up and prepare next month in 1 minute.',
      cta: 'Close month'
    }
  },
  pilotage_preset: {
    fr: {
      text: '3 mois d’historique atteints ! Tes Tendances & Recalibrage sont prêts.',
      cta: 'Activer Pilotage'
    },
    en: {
      text: '3 months of history reached! Your Trends & Smart Recalibration are ready.',
      cta: 'Enable Pilotage'
    }
  },
  quick_templates: {
    fr: {
      text: 'Astuce : crée un Favori 1-Tap pour enregistrer tes achats fréquents en 1 seconde.',
      cta: 'Découvrir'
    },
    en: {
      text: 'Tip: create a 1-Tap Favorite to log frequent purchases in 1 second.',
      cta: 'Explore'
    }
  }
};

export function ContextualNudgeBanner({
  nudgeId,
  onAction,
  onDismiss
}: ContextualNudgeBannerProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';
  const copy = isEn ? NUDGE_COPY[nudgeId].en : NUDGE_COPY[nudgeId].fr;

  return (
    <div
      role="status"
      className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/80 px-3.5 py-3 text-xs text-slate-700 shadow-sm dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200"
    >
      <Sparkles className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      <p className="flex-1 leading-snug">{copy.text}</p>
      <button
        type="button"
        onClick={() => onAction(nudgeId)}
        className="shrink-0 rounded-xl bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700"
      >
        {copy.cta}
      </button>
      <button
        type="button"
        onClick={() => onDismiss(nudgeId)}
        aria-label={isEn ? 'Dismiss tip' : 'Ignorer cette astuce'}
        className="inline-flex h-11 w-11 -mr-1.5 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-blue-100 hover:text-slate-600 dark:hover:bg-blue-900/50 dark:hover:text-slate-200"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

```

---

## `frontend/src/features/analytics/DailyBudgetCard.tsx`

```tsx
import { ChevronRight, Info } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { getLanguage, useTranslation } from '../../i18n';
import type { DailyBudgetAnalytics } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

export interface DailyBudgetCardProps {
  dailyBudget: DailyBudgetAnalytics;
  onOpenDetail?: () => void;
}

/**
 * Carte 2 de l'onglet « Budget » (calibrée sur Finzee : « Gestion du budget quotidien »)
 * affichant les jours restants en rouge (#EF4444) et le montant à dépenser par jour en vert (#22C55E).
 */
export function DailyBudgetCard({ dailyBudget, onOpenDetail }: DailyBudgetCardProps) {
  const { t } = useTranslation('analytics');
  const isEn = getLanguage() === 'en';
  const { daysRemaining, dailyAmount, remainingToLive } = dailyBudget;
  const daysLabel =
    daysRemaining === 1 ? t('dailyBudget.oneDay') : t('dailyBudget.manyDays', { days: daysRemaining });

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('dailyBudget.title')}
        </h2>
        {onOpenDetail ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onOpenDetail();
            }}
            className="inline-flex min-h-[32px] items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/40"
          >
            <span>{isEn ? 'Forecast' : 'Projection'}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
          aria-hidden="true"
        >
          <Info className="h-5 w-5" />
        </span>

        {daysRemaining > 0 ? (
          <p className="text-sm leading-snug text-slate-600 dark:text-slate-300">
            {t('dailyBudget.prefix')}
            <span className="font-bold tabular-nums text-[#EF4444]">{daysLabel}</span>
            {t('dailyBudget.middle')}
            <span className="font-bold tabular-nums text-[#22C55E]">
              {formatCurrency(dailyAmount)}
            </span>
            {t('dailyBudget.suffix')}
          </p>
        ) : (
          <p className="text-sm leading-snug text-slate-600 dark:text-slate-300">
            {t('dailyBudget.endedPrefix')}
            <span
              className={`font-bold tabular-nums ${
                remainingToLive < 0 ? 'text-[#EF4444]' : 'text-[#22C55E]'
              }`}
            >
              {formatCurrency(remainingToLive)}
            </span>
            ).
          </p>
        )}
      </div>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/EnvelopeBreakdownCard.tsx`

```tsx
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeBreakdownCardProps {
  envelopes: EnvelopeItem[];
}

/**
 * Carte « Détails des enveloppes » de l'onglet « Budget » :
 * Budget réparti, Budget consommé, Reste à dépenser et Donut de répartition des dépenses par enveloppe.
 */
export function EnvelopeBreakdownCard({ envelopes }: EnvelopeBreakdownCardProps) {
  const { t } = useTranslation('analytics');
  const variableEnvelopes = envelopes.filter((env) => env.pillar === 'variable_envelope');
  const totalAllocated = variableEnvelopes.reduce((acc, env) => acc + env.allocatedAmount, 0);
  const totalSpent = variableEnvelopes.reduce((acc, env) => acc + env.spentOrPaidAmount, 0);
  const remaining = totalAllocated - totalSpent;

  const spentEnvelopes = variableEnvelopes.filter((env) => env.spentOrPaidAmount > 0);
  const positiveTotalSpent = spentEnvelopes.reduce((acc, env) => acc + env.spentOrPaidAmount, 0);
  const size = 112;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  return (
    <Card>
      <h2 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-50">
        {t('envelopeBreakdown.title')}
      </h2>

      <div className="mb-3 grid grid-cols-2 gap-3 text-center">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('envelopeBreakdown.allocated')}
          </p>
          <p className="mt-0.5 text-base font-bold tabular-nums text-blue-600 dark:text-blue-400">
            {formatCurrency(totalAllocated)}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('envelopeBreakdown.spent')}
          </p>
          <p className="mt-0.5 text-base font-bold tabular-nums text-blue-600 dark:text-blue-400">
            {formatCurrency(totalSpent)}
          </p>
        </div>
      </div>

      <p className="mb-4 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
        {t('envelopeBreakdown.remainingPrefix')}
        <span className="font-bold tabular-nums text-red-500 dark:text-red-400">
          {formatCurrency(remaining)}
        </span>
        {t('envelopeBreakdown.remainingSuffix')}
      </p>

      {spentEnvelopes.length === 0 || positiveTotalSpent <= 0 ? (
        <p className="rounded-xl bg-slate-50 py-4 text-center text-xs font-medium text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
          {t('envelopeBreakdown.empty')}
        </p>
      ) : (
        <div className="flex items-center gap-4">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`Répartition du budget consommé : ${spentEnvelopes
              .map(
                (env) =>
                  `${env.name} ${((env.spentOrPaidAmount / positiveTotalSpent) * 100).toFixed(1)}%`
              )
              .join(', ')}`}
            className="shrink-0 -rotate-90"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-700"
              strokeWidth={strokeWidth}
            />
            {spentEnvelopes.map((env) => {
              const ratio = env.spentOrPaidAmount / positiveTotalSpent;
              const dashLength = ratio * circumference;
              const dashOffset = -cumulativeOffset;
              cumulativeOffset += dashLength;

              return (
                <circle
                  key={env.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="transparent"
                  stroke={env.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${dashLength} ${circumference}`}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </svg>

          <ul className="min-w-0 flex-1 space-y-2">
            {spentEnvelopes.map((env) => {
              const percentage = (env.spentOrPaidAmount / positiveTotalSpent) * 100;
              return (
                <li key={env.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex min-w-0 items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: env.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{env.name} :</span>
                  </span>
                  <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-50">
                    {percentage.toFixed(1)} %
                  </span>
                </li>
              );
            })}
            <li className="border-t border-slate-100 pt-1.5 text-xs font-bold text-slate-900 dark:border-slate-800 dark:text-slate-50">
              Total : 100%
            </li>
          </ul>
        </div>
      )}
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/EnvelopeComparisonCard.tsx`

```tsx
import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { EnvelopeComparisonItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeComparisonCardProps {
  comparisons: EnvelopeComparisonItem[];
  onSelectEnvelope?: (envelopeId: string) => void;
}

/**
 * Carte Pilotage (Mode Détaillé) — Comparaison de chaque enveloppe variable
 * face à sa moyenne réelle sur 3 mois ou au mois précédent (M-1).
 */
export function EnvelopeComparisonCard({
  comparisons,
  onSelectEnvelope
}: EnvelopeComparisonCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const [mode, setMode] = useState<'avg3m' | 'prev'>('avg3m');

  const itemsWithHistory = comparisons
    .filter((item) =>
      mode === 'avg3m' ? item.average3mSpent !== null : item.previousMonthSpent !== null
    )
    .sort((a, b) => {
      const deltaA = Math.abs((mode === 'avg3m' ? a.deltaVsAverage3m : a.deltaVsPrevious) ?? 0);
      const deltaB = Math.abs((mode === 'avg3m' ? b.deltaVsAverage3m : b.deltaVsPrevious) ?? 0);
      return deltaB - deltaA;
    });

  if (itemsWithHistory.length === 0) {
    return null;
  }

  return (
    <Card className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('envCompTitle')}
        </h3>
        <div
          role="group"
          aria-label={t('envCompModeAria')}
          className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] font-semibold dark:bg-slate-800"
        >
          <button
            type="button"
            onClick={() => setMode('avg3m')}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              mode === 'avg3m'
                ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t('envCompAvg3m')}
          </button>
          <button
            type="button"
            onClick={() => setMode('prev')}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              mode === 'prev'
                ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t('envCompPrevMonth')}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {itemsWithHistory.slice(0, 6).map((item) => {
          const delta = mode === 'avg3m' ? item.deltaVsAverage3m ?? 0 : item.deltaVsPrevious ?? 0;
          const refAmount =
            mode === 'avg3m' ? item.average3mSpent ?? 0 : item.previousMonthSpent ?? 0;
          const pct =
            mode === 'avg3m'
              ? item.percentVsAverage3m
              : refAmount > 0
                ? Math.round((delta / refAmount) * 100)
                : null;
          const isHigher = delta > 0.01;
          const isLower = delta < -0.01;

          return (
            <button
              key={item.envelopeId}
              type="button"
              onClick={() => onSelectEnvelope?.(item.envelopeId)}
              className="flex w-full items-center justify-between gap-2 rounded-2xl bg-slate-50 px-3 py-2.5 text-left transition-colors hover:bg-slate-100 dark:bg-slate-800/70 dark:hover:bg-slate-800"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="text-base" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {item.name}
                  </p>
                  <p className="text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                    {formatCurrency(item.currentSpent)} vs {formatCurrency(refAmount)}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums ${
                  isHigher
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : isLower
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {delta > 0 ? '+' : ''}
                {formatCurrency(delta)}
                {pct !== null ? ` (${pct > 0 ? '+' : ''}${pct} %)` : ''}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/EnvelopeRecalibrationCard.tsx`

```tsx
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { EnvelopeRecalibrationSuggestion } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeRecalibrationCardProps {
  suggestions: EnvelopeRecalibrationSuggestion[];
  onApplySuggestion: (envelopeId: string, suggestedAllocated: number) => Promise<void> | void;
}

/**
 * Carte « Recalibrage intelligent des enveloppes » (Étape 88) :
 * Compare les plafonds actuels à la moyenne réelle sur 3 mois et propose un ajustement en 1 tap.
 */
export function EnvelopeRecalibrationCard({
  suggestions,
  onApplySuggestion
}: EnvelopeRecalibrationCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  if (suggestions.length === 0) {
    return null;
  }

  const handleApply = async (item: EnvelopeRecalibrationSuggestion) => {
    setApplyingId(item.envelopeId);
    try {
      await onApplySuggestion(item.envelopeId, item.suggestedAllocated);
      setAppliedIds((prev) => ({ ...prev, [item.envelopeId]: true }));
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300"
          aria-hidden="true"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            {t('recalibTitle')}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('recalibSubtitle')}
          </p>
        </div>
      </div>

      <ul className="space-y-2.5">
        {suggestions.map((item) => {
          const isApplying = applyingId === item.envelopeId;
          const isApplied = Boolean(appliedIds[item.envelopeId]);
          const isIncrease = item.direction === 'underestimated';

          return (
            <li
              key={item.envelopeId}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </span>
                </div>
                <p className="mt-0.5 flex flex-wrap items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span data-sensitive-amount="true" className="tabular-nums">
                    {formatCurrency(item.currentAllocated)}
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <strong
                    data-sensitive-amount="true"
                    className={`tabular-nums ${
                      isIncrease
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {formatCurrency(item.suggestedAllocated)}
                  </strong>
                  <span className="text-[10px]">
                    {t('recalibAvgPrefix')}
                    <span data-sensitive-amount="true" className="tabular-nums">
                      {formatCurrency(item.average3mSpent)}
                    </span>
                    {t('recalibAvgSuffix')}
                  </span>
                </p>
              </div>

              <button
                type="button"
                disabled={isApplying || isApplied}
                onClick={() => void handleApply(item)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  isApplied
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50'
                }`}
              >
                {isApplied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('recalibApplied')}
                  </>
                ) : isApplying ? (
                  '…'
                ) : (
                  t('recalibApply')
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/EnvelopesAtRiskCard.tsx`

```tsx
import { AlertCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopesAtRiskCardProps {
  envelopes: EnvelopeItem[];
  totalDays: number;
  daysRemaining: number;
}

/**
 * Met en avant les 2 à 3 enveloppes variables dont la consommation dépasse le plus l'avancement du mois.
 */
export function EnvelopesAtRiskCard({
  envelopes,
  totalDays,
  daysRemaining
}: EnvelopesAtRiskCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const safeTotalDays = Math.max(1, totalDays);
  const elapsedDays = Math.min(safeTotalDays, Math.max(1, safeTotalDays - Math.max(0, daysRemaining)));
  const monthRatio = elapsedDays / safeTotalDays;

  const atRisk = envelopes
    .filter((env) => env.pillar === 'variable_envelope')
    .map((env) => {
      const available = env.allocatedAmount + (env.rolloverAmount ?? 0);
      const ratio = available > 0 ? env.spentOrPaidAmount / available : 0;
      return {
        env,
        available,
        ratio,
        percent: Math.round(ratio * 100)
      };
    })
    .filter((item) => item.available > 0 && (item.ratio > monthRatio + 0.1 || item.ratio >= 0.8))
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, 3);

  if (atRisk.length === 0) {
    return null;
  }

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <AlertCircle className="h-4 w-4 text-amber-500" aria-hidden="true" />
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('envAtRiskTitle')}
        </h3>
      </div>

      <div className="space-y-2.5">
        {atRisk.map(({ env, available, percent }) => (
          <div key={env.id} className="flex items-center justify-between text-xs">
            <div className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true">{env.icon}</span>
              <span className="truncate font-semibold text-slate-800 dark:text-slate-100">
                {env.name}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-slate-500 tabular-nums dark:text-slate-400">
                {formatCurrency(env.spentOrPaidAmount)} / {formatCurrency(available)}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                  percent >= 100
                    ? 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400'
                    : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                }`}
              >
                {percent}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/GettingStartedCard.tsx`

```tsx
import { CheckCircle2, Circle, Sparkles, X } from 'lucide-react';
import type { TabId } from '../../components/layout/BottomNav';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type {
  GettingStartedChecklistResult,
  GettingStartedStepId
} from '../../utils/progressiveDisclosure';

export interface GettingStartedCardProps {
  checklist: GettingStartedChecklistResult;
  onNavigateToTab: (tab: TabId) => void;
  onDismiss: () => void;
}

const STEP_COPY: Record<GettingStartedStepId, { fr: string; en: string }> = {
  income: {
    fr: 'Ajouter ton premier revenu',
    en: 'Add your first income'
  },
  fixed_charge: {
    fr: 'Ajouter une charge fixe',
    en: 'Add a fixed expense'
  },
  envelopes: {
    fr: 'Créer au moins 2 enveloppes variables',
    en: 'Create at least 2 variable envelopes'
  },
  zero_based: {
    fr: 'Équilibrer ton budget à 0 €',
    en: 'Balance your budget to 0 €'
  }
};

export function GettingStartedCard({
  checklist,
  onNavigateToTab,
  onDismiss
}: GettingStartedCardProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  if (checklist.isComplete) {
    return null;
  }

  const progressPct = Math.round((checklist.completedCount / checklist.totalCount) * 100);

  return (
    <Card className="border border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-blue-50/50 dark:border-violet-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/30">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isEn ? 'Getting started' : 'Premiers pas'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? `${checklist.completedCount} / ${checklist.totalCount} steps completed`
                : `${checklist.completedCount} / ${checklist.totalCount} étapes complétées`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={isEn ? 'Hide getting started' : 'Masquer les premiers pas'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ul className="mt-3 space-y-1.5">
        {checklist.steps.map((step) => {
          const label = isEn ? STEP_COPY[step.id].en : STEP_COPY[step.id].fr;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onNavigateToTab(step.targetTab)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  step.done
                    ? 'text-slate-400 line-through dark:text-slate-500'
                    : 'text-slate-700 hover:bg-white/80 dark:text-slate-200 dark:hover:bg-slate-800/70'
                }`}
              >
                {step.done ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="h-4 w-4 shrink-0 text-violet-400 dark:text-violet-500"
                    aria-hidden="true"
                  />
                )}
                <span className="flex-1">{label}</span>
                {!step.done && (
                  <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    →
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/GettingStartedMiniBar.tsx`

```tsx
import { ArrowRight, Sparkles, X } from 'lucide-react';
import type { TabId } from '../../components/layout/BottomNav';
import { useTranslation } from '../../i18n';
import type {
  GettingStartedChecklistResult,
  GettingStartedStepId
} from '../../utils/progressiveDisclosure';

export interface GettingStartedMiniBarProps {
  checklist: GettingStartedChecklistResult;
  onNavigateToTab: (tab: TabId) => void;
  onDismiss: () => void;
}

const NEXT_STEP_COPY: Record<GettingStartedStepId, { fr: string; en: string }> = {
  income: {
    fr: 'Ajouter un revenu',
    en: 'Add an income'
  },
  fixed_charge: {
    fr: 'Ajouter une charge fixe',
    en: 'Add a fixed expense'
  },
  envelopes: {
    fr: 'Créer 2 enveloppes',
    en: 'Create 2 envelopes'
  },
  zero_based: {
    fr: 'Équilibrer à 0 €',
    en: 'Balance to €0'
  }
};

export function GettingStartedMiniBar({
  checklist,
  onNavigateToTab,
  onDismiss
}: GettingStartedMiniBarProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  if (checklist.isComplete) {
    return null;
  }

  const nextStep = checklist.steps.find((step) => !step.done);
  if (!nextStep) {
    return null;
  }

  const nextLabel = isEn ? NEXT_STEP_COPY[nextStep.id].en : NEXT_STEP_COPY[nextStep.id].fr;

  return (
    <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-violet-200/80 bg-violet-50/80 px-3 py-2 text-xs dark:border-violet-800/60 dark:bg-violet-950/40">
      <button
        type="button"
        onClick={() => onNavigateToTab(nextStep.targetTab)}
        className="flex min-w-0 flex-1 items-center gap-2 text-left"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="truncate font-semibold text-violet-900 dark:text-violet-100">
          {isEn
            ? `Getting started ${checklist.completedCount}/${checklist.totalCount}`
            : `Premiers pas ${checklist.completedCount}/${checklist.totalCount}`}
          <span className="font-normal text-violet-700 dark:text-violet-300">
            {' '}
            · {nextLabel}
          </span>
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={isEn ? 'Hide getting started' : 'Masquer les premiers pas'}
        className="inline-flex h-11 w-11 -mr-1.5 shrink-0 items-center justify-center rounded-full text-violet-500 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-900/60"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

```

---

## `frontend/src/features/analytics/HabitMilestonesCard.tsx`

```tsx
import { Award, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { useTranslation } from '../../i18n';
import type { HabitMilestoneItem } from '../../services/weeklyHabit.service';

export interface HabitMilestonesCardProps {
  milestones: HabitMilestoneItem[];
}

export function HabitMilestonesCard({ milestones }: HabitMilestonesCardProps) {
  const { t } = useTranslation('analyticsDomain');
  if (milestones.length === 0) return null;

  const unlocked = milestones.filter((m) => m.unlocked);
  const nextMilestone =
    milestones
      .filter((m) => !m.unlocked)
      .sort((a, b) => b.progress - a.progress)[0] ?? null;

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300"
            aria-hidden="true"
          >
            <Award className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {t('milestonesTitle')}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t('milestonesSubtitle')}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          {unlocked.length}/{milestones.length}
        </span>
      </div>

      {unlocked.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {unlocked.map((item) => (
            <span
              key={item.id}
              title={item.description}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              {item.title}
            </span>
          ))}
        </div>
      )}

      {nextMilestone ? (
        <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {t('milestonesNext', { title: nextMilestone.title })}
            </span>
            <span className="font-bold tabular-nums text-violet-600 dark:text-violet-300">
              {nextMilestone.progress} %
            </span>
          </div>
          <ProgressBar value={nextMilestone.progress} max={100} color="#7C3AED" />
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {nextMilestone.description}
          </p>
        </div>
      ) : (
        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
          {t('milestonesAllUnlocked')}
        </p>
      )}
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/MemberBreakdownCard.tsx`

```tsx
import { CheckCircle2, Users } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { MemberBreakdownItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface SettlementSuggestion {
  fromName: string;
  toName: string;
  amount: number;
}

/**
 * Calcule la régularisation minimale entre membres pour équilibrer les dépenses du mois.
 */
export function computeSettlementSuggestion(
  members: MemberBreakdownItem[]
): SettlementSuggestion | null {
  if (members.length < 2) return null;
  const totalExpenses = members.reduce((acc, m) => acc + m.expensesPaid, 0);
  if (totalExpenses <= 0) return null;

  const fairShare = totalExpenses / members.length;
  const balances = members.map((m) => ({
    name: m.displayName,
    diff: Math.round((m.expensesPaid - fairShare) * 100) / 100
  }));

  const debtor = [...balances].sort((a, b) => a.diff - b.diff)[0];
  const creditor = [...balances].sort((a, b) => b.diff - a.diff)[0];
  if (!debtor || !creditor || debtor.diff >= -0.01 || creditor.diff <= 0.01) {
    return null;
  }

  const amount = Math.round(Math.min(Math.abs(debtor.diff), creditor.diff) * 100) / 100;
  if (amount <= 0) return null;

  return {
    fromName: debtor.name,
    toName: creditor.name,
    amount
  };
}

export interface MemberBreakdownCardProps {
  members: MemberBreakdownItem[];
  currentUserId?: string;
}

/**
 * Carte d'analyse comparée par membre affichée sur l'onglet « Budget »
 * lorsque l'espace actif est un budget partagé (`shared`).
 */
export function MemberBreakdownCard({ members, currentUserId }: MemberBreakdownCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const [isSettled, setIsSettled] = useState(false);

  if (members.length === 0) {
    return null;
  }

  const settlement = computeSettlementSuggestion(members);

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600"
            aria-hidden="true"
          >
            <Users className="h-4 w-4" />
          </span>
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            {t('memberBreakdownTitle')}
          </h2>
        </div>
        <Badge tone="violet">{t('memberSharedBadge')}</Badge>
      </div>

      {settlement ? (
        <div className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-violet-50 px-3 py-2 text-xs text-violet-900 dark:bg-violet-950/40 dark:text-violet-100">
          {isSettled ? (
            <span className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {t('memberSettled')}
            </span>
          ) : (
            <>
              <span>
                <strong>{settlement.fromName}</strong>
                {t('memberOwes')}
                <strong className="tabular-nums">{formatCurrency(settlement.amount)}</strong>
                {t('memberTo')}
                <strong>{settlement.toName}</strong>
              </span>
              <button
                type="button"
                onClick={() => setIsSettled(true)}
                className="shrink-0 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-700"
              >
                {t('memberMarkSettled')}
              </button>
            </>
          )}
        </div>
      ) : null}

      <ul className="space-y-3">
        {members.map((member) => {
          const isSelf = Boolean(currentUserId && member.userId === currentUserId);
          return (
            <li
              key={member.userId}
              className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base shadow-sm"
                    style={{ borderColor: member.color }}
                    aria-hidden="true"
                  >
                    {member.avatarEmoji}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: member.color }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-sm font-bold text-slate-900">
                        {member.displayName}
                      </span>
                      {isSelf && <Badge tone="neutral">{t('memberSelfBadge')}</Badge>}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {t('memberIncomeShare')}
                      <span className="font-semibold tabular-nums">
                        {member.incomeSharePercentage.toFixed(1)}%
                      </span>{' '}
                      · {t('memberExpensesShare')}
                      <span className="font-semibold tabular-nums">
                        {member.expensesSharePercentage.toFixed(1)}%
                      </span>
                    </p>
                  </div>
                </div>

                <Badge tone={member.netBalance >= 0 ? 'emerald' : 'red'}>
                  {member.netBalance >= 0 ? '+' : ''}
                  {formatCurrency(member.netBalance)}
                </Badge>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-slate-200/70 pt-2 text-xs">
                <div>
                  <p className="text-[11px] text-slate-500">{t('memberContributions')}</p>
                  <p className="font-bold tabular-nums text-emerald-700">
                    {formatCurrency(member.incomeContributed)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-500">{t('memberExpensesPaid')}</p>
                  <p className="font-bold tabular-nums text-slate-900">
                    {formatCurrency(member.expensesPaid)}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/MonthComparatorSheet.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { ArrowLeftRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getPeriodByMonth } from '../../services/period.service';
import type { EnvelopeItem } from '../../types/budget.types';
import { roundCurrency } from '../../utils/currency';
import { formatCurrency } from '../../utils/format';

export interface YearMonth {
  year: number;
  month: number; // 1..12
}

export interface MonthComparatorSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string;
  initialYear: number;
  initialMonth: number;
}

type EnvelopeDeltaFilter = 'all' | 'up' | 'down';

export function shiftYearMonth(ym: YearMonth, deltaMonths: number): YearMonth {
  const date = new Date(Date.UTC(ym.year, ym.month - 1 + deltaMonths, 1));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1
  };
}

function formatYearMonthLabel(ym: YearMonth, isEn: boolean): string {
  const date = new Date(Date.UTC(ym.year, ym.month - 1, 1));
  const raw = date.toLocaleDateString(isEn ? 'en-US' : 'fr-FR', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function formatDeltaPercent(current: number, reference: number): string | null {
  if (Math.abs(reference) < 0.01) {
    return Math.abs(current) < 0.01 ? '0 %' : null;
  }
  const pct = Math.round(((current - reference) / Math.abs(reference)) * 100);
  return `${pct > 0 ? '+' : ''}${pct} %`;
}

function getDeltaTone(delta: number, higherIsBetter: boolean): string {
  if (Math.abs(delta) < 0.01) return 'text-slate-500 dark:text-slate-400';
  const isGood = higherIsBetter ? delta > 0 : delta < 0;
  return isGood
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-rose-600 dark:text-rose-400';
}

interface EnvelopeComparisonRow {
  key: string;
  name: string;
  icon: string;
  color: string;
  amountA: number;
  amountB: number;
  delta: number;
  pct: string | null;
}

function buildEnvelopeRows(
  envelopesA: EnvelopeItem[],
  envelopesB: EnvelopeItem[]
): EnvelopeComparisonRow[] {
  const map = new Map<
    string,
    { name: string; icon: string; color: string; amountA: number; amountB: number }
  >();

  for (const env of envelopesA) {
    if (env.pillar !== 'variable_envelope') continue;
    const key = env.name.trim().toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.amountA += env.spentOrPaidAmount ?? 0;
    } else {
      map.set(key, {
        name: env.name,
        icon: env.icon || '🛍️',
        color: env.color || '#3B82F6',
        amountA: env.spentOrPaidAmount ?? 0,
        amountB: 0
      });
    }
  }

  for (const env of envelopesB) {
    if (env.pillar !== 'variable_envelope') continue;
    const key = env.name.trim().toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.amountB += env.spentOrPaidAmount ?? 0;
    } else {
      map.set(key, {
        name: env.name,
        icon: env.icon || '🛍️',
        color: env.color || '#3B82F6',
        amountA: 0,
        amountB: env.spentOrPaidAmount ?? 0
      });
    }
  }

  return Array.from(map.entries())
    .map(([key, item]) => {
      const amountA = roundCurrency(item.amountA);
      const amountB = roundCurrency(item.amountB);
      const delta = roundCurrency(amountA - amountB);
      return {
        key,
        name: item.name,
        icon: item.icon,
        color: item.color,
        amountA,
        amountB,
        delta,
        pct: formatDeltaPercent(amountA, amountB)
      };
    })
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}

export function MonthComparatorSheet({
  isOpen,
  onClose,
  budgetId,
  initialYear,
  initialMonth
}: MonthComparatorSheetProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  const [monthA, setMonthA] = useState<YearMonth>({ year: initialYear, month: initialMonth });
  const [monthB, setMonthB] = useState<YearMonth>(() =>
    shiftYearMonth({ year: initialYear, month: initialMonth }, -1)
  );
  const [envFilter, setEnvFilter] = useState<EnvelopeDeltaFilter>('all');

  useEffect(() => {
    if (!isOpen) return;
    const base = { year: initialYear, month: initialMonth };
    setMonthA(base);
    setMonthB(shiftYearMonth(base, -1));
    setEnvFilter('all');
  }, [isOpen, initialYear, initialMonth]);

  const queryA = useQuery({
    queryKey: ['period-compare', budgetId, monthA.year, monthA.month],
    queryFn: () => getPeriodByMonth(budgetId, monthA.year, monthA.month),
    enabled: isOpen && Boolean(budgetId),
    staleTime: 60_000,
    retry: false
  });

  const queryB = useQuery({
    queryKey: ['period-compare', budgetId, monthB.year, monthB.month],
    queryFn: () => getPeriodByMonth(budgetId, monthB.year, monthB.month),
    enabled: isOpen && Boolean(budgetId),
    staleTime: 60_000,
    retry: false
  });

  const summaryRows = useMemo(() => {
    const sA = queryA.data?.period.summary;
    const sB = queryB.data?.period.summary;
    if (!sA || !sB) return [];
    const restA = Math.round(
      (sA.plannedIncome - sA.plannedFixedCharges - sA.spentVariables - sA.plannedSavings) * 100
    ) / 100;
    const restB = Math.round(
      (sB.plannedIncome - sB.plannedFixedCharges - sB.spentVariables - sB.plannedSavings) * 100
    ) / 100;

    return [
      {
        id: 'income',
        label: isEn ? 'Income' : 'Revenus',
        a: sA.plannedIncome,
        b: sB.plannedIncome,
        higherIsBetter: true
      },
      {
        id: 'fixed',
        label: isEn ? 'Fixed charges' : 'Dépenses fixes',
        a: sA.plannedFixedCharges,
        b: sB.plannedFixedCharges,
        higherIsBetter: false
      },
      {
        id: 'variable',
        label: isEn ? 'Variable expenses' : 'Variables',
        a: sA.spentVariables,
        b: sB.spentVariables,
        higherIsBetter: false
      },
      {
        id: 'savings',
        label: isEn ? 'Savings' : 'Épargne',
        a: sA.plannedSavings,
        b: sB.plannedSavings,
        higherIsBetter: true
      },
      {
        id: 'remaining',
        label: isEn ? 'Remaining' : 'Restant',
        a: restA,
        b: restB,
        higherIsBetter: true
      }
    ].map((row) => {
      const delta = roundCurrency(row.a - row.b);
      return {
        ...row,
        delta,
        pct: formatDeltaPercent(row.a, row.b)
      };
    });
  }, [queryA.data, queryB.data, isEn]);

  const envelopeRows = useMemo(() => {
    if (!queryA.data || !queryB.data) return [];
    const all = buildEnvelopeRows(queryA.data.envelopes, queryB.data.envelopes);
    if (envFilter === 'up') return all.filter((row) => row.delta > 0.01);
    if (envFilter === 'down') return all.filter((row) => row.delta < -0.01);
    return all;
  }, [queryA.data, queryB.data, envFilter]);

  const isLoading = queryA.isLoading || queryB.isLoading;
  const hasError = queryA.isError || queryB.isError;

  const labelA = formatYearMonthLabel(monthA, isEn);
  const labelB = formatYearMonthLabel(monthB, isEn);

  const getDeltaBadgeTone = (delta: number, higherIsBetter: boolean): string => {
    if (Math.abs(delta) < 0.01) {
      return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
    }
    const isGood = higherIsBetter ? delta > 0 : delta < 0;
    return isGood
      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300';
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEn ? 'Compare 2 months' : 'Comparer 2 mois'}
      size="full"
    >
      <div className="space-y-4 pb-2">
        {/* Sélecteurs Mois A vs Mois B + Inversion */}
        <div className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-3 dark:border-slate-700/80 dark:bg-slate-800/70">
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex flex-1 items-center justify-between rounded-xl bg-white px-1.5 py-1 shadow-sm dark:bg-slate-900">
              <button
                type="button"
                aria-label={isEn ? 'Previous Month A' : 'Mois A précédent'}
                onClick={() => setMonthA((prev) => shiftYearMonth(prev, -1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {labelA}
              </span>
              <button
                type="button"
                aria-label={isEn ? 'Next Month A' : 'Mois A suivant'}
                onClick={() => setMonthA((prev) => shiftYearMonth(prev, 1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              aria-label={isEn ? 'Swap months' : 'Inverser les deux mois'}
              onClick={() => {
                setMonthA(monthB);
                setMonthB(monthA);
              }}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-eparnio-violet transition-transform active:scale-95 dark:bg-violet-950/60 dark:text-violet-300"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <div className="flex flex-1 items-center justify-between rounded-xl bg-white px-1.5 py-1 shadow-sm dark:bg-slate-900">
              <button
                type="button"
                aria-label={isEn ? 'Previous Month B' : 'Mois B précédent'}
                onClick={() => setMonthB((prev) => shiftYearMonth(prev, -1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {labelB}
              </span>
              <button
                type="button"
                aria-label={isEn ? 'Next Month B' : 'Mois B suivant'}
                onClick={() => setMonthB((prev) => shiftYearMonth(prev, 1))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setMonthB(shiftYearMonth(monthA, -1))}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-violet-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {isEn ? 'Last month' : 'Mois dernier'}
            </button>
            <button
              type="button"
              onClick={() => setMonthB(shiftYearMonth(monthA, -3))}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-violet-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {isEn ? '3 months ago' : 'Il y a 3 mois'}
            </button>
            <button
              type="button"
              onClick={() => setMonthB(shiftYearMonth(monthA, -12))}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-violet-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {isEn ? 'Last year' : 'An dernier'}
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2 py-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-10 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : hasError ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
            {isEn
              ? 'No data available for one of the selected months.'
              : 'Aucune donnée disponible pour l’un des deux mois sélectionnés.'}
          </div>
        ) : (
          <>
            {/* Synthèse globale */}
            <div className="space-y-1.5">
              <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                {isEn ? 'Overview' : 'Synthèse globale'}
              </p>
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                {summaryRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-2 px-3.5 py-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 dark:text-slate-100">
                        {row.label}
                      </p>
                      <p className="privacy-amount mt-0.5 text-[11px] tabular-nums text-slate-400">
                        {formatCurrency(row.a)} vs {formatCurrency(row.b)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right tabular-nums">
                      <span
                        className={`privacy-amount inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getDeltaBadgeTone(
                          row.delta,
                          row.higherIsBetter
                        )}`}
                      >
                        {row.delta > 0 ? '+' : ''}
                        {formatCurrency(row.delta)}
                      </span>
                      {row.pct ? (
                        <p className={`mt-0.5 text-[10px] font-semibold ${getDeltaTone(row.delta, row.higherIsBetter)}`}>
                          {row.pct}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Détail par enveloppe */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  {isEn ? 'By envelope' : 'Par enveloppe'}
                </p>
                <div
                  role="group"
                  aria-label={isEn ? 'Filter envelope deltas' : 'Filtrer les écarts'}
                  className="inline-flex items-center gap-1"
                >
                  {(
                    [
                      { id: 'all', label: isEn ? 'All' : 'Toutes' },
                      { id: 'up', label: isEn ? 'Increases' : 'Hausses' },
                      { id: 'down', label: isEn ? 'Decreases' : 'Baisses' }
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={envFilter === opt.id}
                      onClick={() => setEnvFilter(opt.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        envFilter === opt.id
                          ? 'bg-eparnio-violet text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {envelopeRows.length === 0 ? (
                <p className="rounded-2xl bg-slate-50 p-4 text-center text-xs text-slate-400 dark:bg-slate-800/50">
                  {isEn ? 'No envelopes match this filter.' : 'Aucune enveloppe pour ce filtre.'}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-end gap-3 px-3.5 py-2 text-[10px] font-semibold text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-eparnio-violet" aria-hidden="true" />
                      {labelA}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
                      {labelB}
                    </span>
                  </div>
                  {envelopeRows.map((row) => {
                    const maxVal = Math.max(row.amountA, row.amountB, 1);
                    const pctA = Math.round((row.amountA / maxVal) * 100);
                    const pctB = Math.round((row.amountB / maxVal) * 100);
                    return (
                      <div
                        key={row.key}
                        className="space-y-1.5 px-3.5 py-3 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm"
                              style={{ backgroundColor: `${row.color}1F` }}
                              aria-hidden="true"
                            >
                              {row.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-slate-800 dark:text-slate-100">
                                {row.name}
                              </p>
                              <p className="privacy-amount text-[11px] tabular-nums text-slate-400">
                                {formatCurrency(row.amountA)} vs {formatCurrency(row.amountB)}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 text-right tabular-nums">
                            <span
                              className={`privacy-amount inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getDeltaBadgeTone(
                                row.delta,
                                false
                              )}`}
                            >
                              {row.delta > 0 ? '+' : ''}
                              {formatCurrency(row.delta)}
                            </span>
                            {row.pct ? (
                              <p className={`mt-0.5 text-[10px] font-semibold ${getDeltaTone(row.delta, false)}`}>
                                {row.pct}
                              </p>
                            ) : null}
                          </div>
                        </div>
                        <div className="space-y-1 pl-10" aria-hidden="true">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className="h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none"
                              style={{ width: `${pctA}%`, backgroundColor: row.color }}
                            />
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className="h-full rounded-full bg-slate-300 transition-[width] duration-300 motion-reduce:transition-none dark:bg-slate-600"
                              style={{ width: `${pctB}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/analytics/MonthlyInsights.tsx`

```tsx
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

```

---

## `frontend/src/features/analytics/PaceProjectionCard.tsx`

```tsx
import { AlertTriangle, CheckCircle2, Info, TrendingDown } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { getIntlLocale, useTranslation } from '../../i18n';
import { formatCurrency } from '../../utils/format';

export type PaceStatus = 'no_data' | 'already_negative' | 'warning' | 'healthy';

export interface PaceProjectionResult {
  status: PaceStatus;
  burnRate: number;
  projectedEndBalance: number;
  daysUntilNegative: number | null;
  negativeDate: Date | null;
}

/**
 * Calcule la projection de fin de cycle (Burn Rate) à partir des dépenses variables déjà saisies.
 */
export function computePaceProjection(params: {
  remainingToLive: number;
  spentVariables: number;
  remainingDays: number;
  startDate: string | Date;
  today?: Date;
}): PaceProjectionResult {
  const { remainingToLive, spentVariables, remainingDays } = params;
  const today = params.today ? new Date(params.today) : new Date();
  const start = new Date(params.startDate);

  const msPerDay = 24 * 60 * 60 * 1000;
  const rawElapsed = Math.floor((today.getTime() - start.getTime()) / msPerDay) + 1;
  const elapsedDays = Math.max(1, rawElapsed);

  if (remainingToLive < 0) {
    const burnRate = spentVariables > 0 ? Math.round((spentVariables / elapsedDays) * 100) / 100 : 0;
    return {
      status: 'already_negative',
      burnRate,
      projectedEndBalance: remainingToLive,
      daysUntilNegative: 0,
      negativeDate: today
    };
  }

  if (spentVariables <= 0) {
    return {
      status: 'no_data',
      burnRate: 0,
      projectedEndBalance: remainingToLive,
      daysUntilNegative: null,
      negativeDate: null
    };
  }

  const burnRate = Math.round((spentVariables / elapsedDays) * 100) / 100;
  const projectedEndBalance =
    Math.round((remainingToLive - burnRate * Math.max(0, remainingDays)) * 100) / 100;

  if (projectedEndBalance < 0 && burnRate > 0) {
    const daysUntilNegative = Math.max(0, Math.floor(remainingToLive / burnRate));
    const negativeDate = new Date(today.getTime() + daysUntilNegative * msPerDay);
    return {
      status: 'warning',
      burnRate,
      projectedEndBalance,
      daysUntilNegative,
      negativeDate
    };
  }

  return {
    status: 'healthy',
    burnRate,
    projectedEndBalance,
    daysUntilNegative: null,
    negativeDate: null
  };
}

export interface PaceProjectionCardProps {
  remainingToLive: number;
  spentVariables: number;
  remainingDays: number;
  startDate: string;
  today?: Date;
}

/**
 * Carte d'indicateur de rythme de dépense (Burn Rate) et de projection de fin de cycle.
 */
export function PaceProjectionCard({
  remainingToLive,
  spentVariables,
  remainingDays,
  startDate,
  today
}: PaceProjectionCardProps) {
  const { t, language } = useTranslation('analyticsDomain');
  const projection = computePaceProjection({
    remainingToLive,
    spentVariables,
    remainingDays,
    startDate,
    today
  });

  const formattedNegativeDate = projection.negativeDate
    ? new Intl.DateTimeFormat(getIntlLocale(language), { day: 'numeric', month: 'short' }).format(
        projection.negativeDate
      )
    : '';

  const stylesByStatus: Record<
    PaceStatus,
    { badgeBg: string; icon: JSX.Element; border: string }
  > = {
    healthy: {
      badgeBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
      icon: <CheckCircle2 className="h-5 w-5" aria-hidden="true" />,
      border: 'border-emerald-100 dark:border-emerald-900/40'
    },
    warning: {
      badgeBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
      icon: <AlertTriangle className="h-5 w-5" aria-hidden="true" />,
      border: 'border-amber-200 dark:border-amber-900/50'
    },
    already_negative: {
      badgeBg: 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400',
      icon: <TrendingDown className="h-5 w-5" aria-hidden="true" />,
      border: 'border-red-200 dark:border-red-900/50'
    },
    no_data: {
      badgeBg: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
      icon: <Info className="h-5 w-5" aria-hidden="true" />,
      border: 'border-slate-100 dark:border-slate-800'
    }
  };

  const currentStyle = stylesByStatus[projection.status];

  return (
    <Card className={`border ${currentStyle.border}`}>
      <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-50">
        {t('paceTitle')}
      </h3>

      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${currentStyle.badgeBg}`}
        >
          {currentStyle.icon}
        </div>

        <p className="text-sm leading-snug text-slate-700 dark:text-slate-200">
          {projection.status === 'no_data' ? (
            <>{t('paceNoData')}</>
          ) : projection.status === 'already_negative' ? (
            <>
              {t('paceAlreadyNegPrefix')}
              <span className="font-bold text-red-600 dark:text-red-400">
                {formatCurrency(remainingToLive)}
              </span>
              {t('paceAlreadyNegSuffix')}
            </>
          ) : projection.status === 'warning' ? (
            <>
              {t('paceWarningPrefix')}
              <span className="font-semibold tabular-nums">
                {t('pacePerDay', { amount: formatCurrency(projection.burnRate) })}
              </span>
              {t('paceWarningMid')}
              <span className="font-bold text-amber-600 dark:text-amber-400">
                {formattedNegativeDate}
              </span>{' '}
              {t('paceWarningIn')}
              <span className="font-bold">
                {projection.daysUntilNegative}{' '}
                {projection.daysUntilNegative === 1 ? t('paceDaySingular') : t('paceDayPlural')}
              </span>
              ).
            </>
          ) : (
            <>
              {t('paceHealthyPrefix')}
              <span className="font-semibold tabular-nums">
                {t('pacePerDay', { amount: formatCurrency(projection.burnRate) })}
              </span>
              {t('paceHealthyMid')}
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                +{formatCurrency(projection.projectedEndBalance)}
              </span>
              {t('paceHealthySuffix')}
            </>
          )}
        </p>
      </div>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/PendingReimbursementsCard.tsx`

```tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Clock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import {
  listPendingReimbursements,
  reimburseTransaction
} from '../../services/transaction.service';
import type { PendingReimbursementItem } from '../../types/budget.types';
import { formatCurrency, formatFullDate } from '../../utils/format';

export interface PendingReimbursementsCardProps {
  budgetId: string;
}

/**
 * Carte de suivi des remboursements en attente (tous mois confondus),
 * compatible mode discret (`privacy-amount`) et encaissement en 1 tap.
 */
export function PendingReimbursementsCard({ budgetId }: PendingReimbursementsCardProps) {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['reimbursements', budgetId],
    queryFn: () => listPendingReimbursements(budgetId),
    enabled: Boolean(budgetId)
  });

  const reimburseMutation = useMutation({
    mutationFn: (item: PendingReimbursementItem) =>
      reimburseTransaction(item.budgetPeriodId, item.id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['reimbursements', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['transactions'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const items = data?.items ?? [];
  const totalPending = data?.totalPending ?? 0;

  if (isLoading || items.length === 0) {
    return null;
  }

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Remboursements en attente
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {items.length} dépense(s) avancée(s)
            </p>
          </div>
        </div>
        <span className="privacy-amount rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold tabular-nums text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          {formatCurrency(totalPending)}
        </span>
      </div>

      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm dark:bg-slate-800"
                aria-hidden="true"
              >
                {item.envelopeIcon}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {item.label}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {item.reimbursementFrom ? `${item.reimbursementFrom} · ` : ''}
                  {formatFullDate(item.date)}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="privacy-amount text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(item.remainingAmount)}
              </span>
              <button
                type="button"
                disabled={reimburseMutation.isPending}
                onClick={() => reimburseMutation.mutate(item)}
                className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <Check className="h-3 w-3" aria-hidden="true" />
                <span>Reçu</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/ResilienceCard.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { ShieldCheck, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from '../../i18n';
import { fetchResilienceMetrics, type RunwayTier } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

export interface ResilienceCardProps {
  budgetId: string | null | undefined;
  periodId: string | null | undefined;
}

const TIER_STYLES: Record<RunwayTier, { badge: string; labelFr: string; labelEn: string }> = {
  critical: {
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    labelFr: 'Critique',
    labelEn: 'Critical'
  },
  fragile: {
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    labelFr: 'Fragile',
    labelEn: 'Fragile'
  },
  solid: {
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    labelFr: 'Correct',
    labelEn: 'Solid'
  },
  serene: {
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    labelFr: 'Serein',
    labelEn: 'Serene'
  }
};

/**
 * Carte compacte « Résilience (Runway) & Capacité d'achat ».
 */
export function ResilienceCard({ budgetId, periodId }: ResilienceCardProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const [amountInput, setAmountInput] = useState('');
  const [debouncedInput, setDebouncedInput] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedInput(amountInput), 250);
    return () => window.clearTimeout(timer);
  }, [amountInput]);

  const parsed = Number(debouncedInput.replace(',', '.').trim());
  const checkAmount = Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;

  const { data } = useQuery({
    queryKey: ['resilience-metrics', budgetId, periodId, checkAmount ?? null],
    queryFn: () => fetchResilienceMetrics(budgetId!, periodId!, checkAmount),
    enabled: Boolean(budgetId && periodId),
    staleTime: 60_000,
    placeholderData: (prev) => prev,
    retry: false
  });

  if (!data) return null;

  const { runway, safePurchase } = data;
  const tierMeta = TIER_STYLES[runway.tier];
  const pct = Math.min(100, Math.round((runway.runwayMonths / 6) * 100));

  const verdictStyle =
    safePurchase.verdict === 'ok'
      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300'
      : safePurchase.verdict === 'tight'
        ? 'border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300'
        : 'border-rose-200 bg-rose-50/70 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300';

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
      {/* Runway */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-eparnio-violet" />
            <span>{isEn ? 'Emergency runway' : 'Mois de survie (Runway)'}</span>
          </p>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tierMeta.badge}`}>
            {isEn ? tierMeta.labelEn : tierMeta.labelFr}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <span className="privacy-amount text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
            {runway.runwayMonths.toFixed(1)} {isEn ? 'months' : 'mois'}
          </span>
          {runway.nextTargetMonths !== null && runway.amountToNextTarget > 0 && (
            <span className="privacy-amount text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              {isEn
                ? `+${formatCurrency(runway.amountToNextTarget)} for ${runway.nextTargetMonths} mo`
                : `+${formatCurrency(runway.amountToNextTarget)} pour ${runway.nextTargetMonths} mois`}
            </span>
          )}
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-eparnio-violet transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Capacité d'achat */}
      <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-eparnio-blue" />
          <span>{isEn ? 'Can I afford this?' : 'Tester un achat avant fin de cycle'}</span>
        </label>
        <input
          type="text"
          inputMode="decimal"
          value={amountInput}
          onChange={(e) => setAmountInput(e.target.value)}
          placeholder={isEn ? 'Amount (€), e.g. 120' : 'Montant (€), ex. 120'}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs tabular-nums text-slate-900 placeholder:text-slate-400 focus:border-eparnio-blue focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        <div className={`rounded-xl border px-3 py-2 text-xs ${verdictStyle}`}>
          <p className="font-medium">{safePurchase.reason}</p>
        </div>
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/analytics/SavingsHealthCard.tsx`

```tsx
import { Hourglass, Info, PiggyBank, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { AgeOfMoneyAnalytics } from '../../types/budget.types';

export { computeEmergencyFundAmount } from '../../utils/emergencyFund';

const AGE_OF_MONEY_TARGET_DAYS = 30;

export interface SavingsHealthCardProps {
  plannedIncome: number;
  plannedSavings: number;
  plannedFixedCharges: number;
  totalSavingsGoals?: number;
  emergencyFundAmount?: number;
  hasLiquidAssets?: boolean;
  ageOfMoney?: AgeOfMoneyAnalytics;
}

/**
 * Affiche le taux d'épargne du mois (%), le matelas de sécurité (en mois de charges fixes)
 * et l'indicateur « Âge de l'argent » (méthode FIFO, objectif 30 jours).
 */
export function SavingsHealthCard({
  plannedIncome,
  plannedSavings,
  plannedFixedCharges,
  totalSavingsGoals = 0,
  emergencyFundAmount,
  hasLiquidAssets = false,
  ageOfMoney
}: SavingsHealthCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const [showAgeInfo, setShowAgeInfo] = useState(false);

  const savingsRate =
    plannedIncome > 0 ? Math.round((plannedSavings / plannedIncome) * 1000) / 10 : 0;

  const effectiveEmergencyFund = emergencyFundAmount ?? totalSavingsGoals;

  const emergencyMonths =
    plannedFixedCharges > 0 && effectiveEmergencyFund > 0
      ? Math.round((effectiveEmergencyFund / plannedFixedCharges) * 10) / 10
      : null;

  const rateBadge =
    savingsRate >= 20
      ? { label: t('savingsRateExcellent'), cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' }
      : savingsRate >= 10
        ? { label: t('savingsRateGood'), cls: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300' }
        : { label: t('savingsRateWeak'), cls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300' };

  const ageBadge =
    ageOfMoney?.status === 'target_reached'
      ? {
          label: t('ageOfMoneyTargetReached'),
          cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
          barCls: 'bg-emerald-500'
        }
      : ageOfMoney?.status === 'growing'
        ? {
            label: t('ageOfMoneyGrowing'),
            cls: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
            barCls: 'bg-blue-500'
          }
        : {
            label: t('ageOfMoneyTight'),
            cls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
            barCls: 'bg-amber-500'
          };

  const ageProgressPct =
    ageOfMoney && ageOfMoney.ageDays !== null
      ? Math.min(100, Math.max(0, Math.round((ageOfMoney.ageDays / AGE_OF_MONEY_TARGET_DAYS) * 100)))
      : 0;

  const remainingSamples = ageOfMoney
    ? Math.max(1, ageOfMoney.minSamples - ageOfMoney.sampleSize)
    : 0;

  return (
    <Card>
      <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-50">
        {t('savingsHealthTitle')}
      </h3>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <PiggyBank className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>{t('savingsRateLabel')}</span>
          </div>
          <p className="mt-1 text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {savingsRate}%
          </p>
          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${rateBadge.cls}`}>
            {rateBadge.label}
          </span>
        </div>

        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 text-violet-500" aria-hidden="true" />
            <span>{t('emergencyFundLabel')}</span>
          </div>
          <p className="mt-1 text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {emergencyMonths !== null ? t('emergencyMonthsValue', { months: emergencyMonths }) : '—'}
          </p>
          <span className="mt-1 inline-block text-[10px] text-slate-500 dark:text-slate-400">
            {emergencyMonths !== null
              ? hasLiquidAssets
                ? t('emergencyFixedWithLiquid')
                : t('emergencyFixedOnly')
              : t('emergencyAddPrompt')}
          </span>
        </div>
      </div>

      {ageOfMoney && (
        <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Hourglass className="h-4 w-4 text-blue-500" aria-hidden="true" />
              <span>{t('ageOfMoneyLabel')}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowAgeInfo((prev) => !prev)}
              aria-expanded={showAgeInfo}
              aria-label={t('ageOfMoneyInfoAria')}
              className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {showAgeInfo && (
            <p className="mt-2 rounded-lg bg-white/90 p-2 text-[11px] leading-relaxed text-slate-600 shadow-xs dark:bg-slate-900/80 dark:text-slate-300">
              {t('ageOfMoneyInfoPrefix')}
              <strong>{t('ageOfMoneyInfoTarget')}</strong>
              {t('ageOfMoneyInfoSuffix')}
            </p>
          )}

          {ageOfMoney.status === 'learning' || ageOfMoney.ageDays === null ? (
            <div className="mt-1.5">
              <p className="text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
                —
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {ageOfMoney.inflowsCount === 0
                  ? t('ageOfMoneyNoInflows')
                  : remainingSamples > 1
                    ? t('ageOfMoneyNeedMoreMany', { count: remainingSamples })
                    : t('ageOfMoneyNeedMoreOne', { count: remainingSamples })}
              </p>
            </div>
          ) : (
            <div className="mt-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <p className="text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
                    {ageOfMoney.ageDays} {ageOfMoney.ageDays <= 1 ? t('paceDaySingular') : t('paceDayPlural')}
                  </p>
                  {ageOfMoney.deltaDays !== null && ageOfMoney.deltaDays !== 0 && (
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        ageOfMoney.deltaDays > 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {ageOfMoney.deltaDays > 0
                        ? t('ageOfMoneyDeltaPos', { days: ageOfMoney.deltaDays })
                        : t('ageOfMoneyDayShort', { days: ageOfMoney.deltaDays })}
                    </span>
                  )}
                </div>
                <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${ageBadge.cls}`}>
                  {ageBadge.label}
                </span>
              </div>

              <div className="mt-2">
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
                  role="progressbar"
                  aria-label={t('ageOfMoneyProgressAria')}
                  aria-valuenow={Math.min(ageOfMoney.ageDays, AGE_OF_MONEY_TARGET_DAYS)}
                  aria-valuemin={0}
                  aria-valuemax={AGE_OF_MONEY_TARGET_DAYS}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${ageBadge.barCls}`}
                    style={{ width: `${ageProgressPct}%` }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-[10px] text-slate-400 dark:text-slate-500">
                  <span>{t('ageOfMoneyZeroDays')}</span>
                  <span>{t('ageOfMoneyTargetLabel')}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/SerenityDetailSheet.tsx`

```tsx
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { SerenityScoreAnalytics } from '../../types/budget.types';

export interface SerenityDetailSheetProps {
  isOpen: boolean;
  onClose: () => void;
  serenityScore: SerenityScoreAnalytics;
  onEditAllocationTarget?: () => void;
}

/**
 * Tiroir détaillé de l'Indice de Sérénité :
 * - 5 piliers transparents (X/20)
 * - historique des 6 derniers mois
 * - comparaison Réel vs Ma Cible (avec accès à AllocationTargetSheet)
 * - 1 à 2 prochaines étapes actionnables
 */
export function SerenityDetailSheet({
  isOpen,
  onClose,
  serenityScore,
  onEditAllocationTarget
}: SerenityDetailSheetProps) {
  const { t } = useTranslation('analyticsDomain');
  const isReady = serenityScore.status === 'ready' && serenityScore.score !== null;
  const { target, actual } = serenityScore.allocationComparison;

  const comparisonRows = [
    {
      key: 'fixed',
      label: t('serenityFixed'),
      actualPct: actual.fixedPct,
      targetPct: target.fixedPct,
      barCls: 'bg-violet-500'
    },
    {
      key: 'variable',
      label: t('serenityVariable'),
      actualPct: actual.variablePct,
      targetPct: target.variablePct,
      barCls: 'bg-blue-500'
    },
    {
      key: 'savings',
      label: t('serenitySavings'),
      actualPct: actual.savingsPct,
      targetPct: target.savingsPct,
      barCls: 'bg-emerald-500'
    }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('serenityTitle')}>
      <div className="space-y-5 pb-6">
        {/* En-tête récapitulatif */}
        <div className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-800/70">
          <div className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {isReady ? `${serenityScore.score} / 100` : '— / 100'}
          </div>
          <p className="mt-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
            {serenityScore.levelLabel}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {serenityScore.levelDescription}
          </p>
        </div>

        {/* Détail des 5 piliers */}
        {isReady && serenityScore.pillars.length > 0 ? (
          <section className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityPillarsTitle')}
            </h4>
            <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              {serenityScore.pillars.map((pillar) => {
                const pct =
                  pillar.maxScore > 0
                    ? Math.min(100, Math.round((pillar.score / pillar.maxScore) * 100))
                    : 0;
                return (
                  <div key={pillar.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {pillar.label}
                      </span>
                      <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                        {pillar.score}/{pillar.maxScore}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-violet-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* Comparaison Réel vs Ma Cible */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityActualVsTarget', {
                fixed: target.fixedPct,
                variable: target.variablePct,
                savings: target.savingsPct
              })}
            </h4>
            {onEditAllocationTarget ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditAllocationTarget();
                }}
                className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/50 dark:text-violet-300"
              >
                <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                {t('serenityCustomize')}
              </button>
            ) : null}
          </div>

          <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            {comparisonRows.map((row) => (
              <div key={row.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {row.label}
                  </span>
                  <span className="tabular-nums">
                    <strong className="text-slate-900 dark:text-slate-50">
                      {row.actualPct.toFixed(1)} %
                    </strong>{' '}
                    <span className="text-[11px] text-slate-400">
                      {t('serenityTargetPct', { pct: row.targetPct })}
                    </span>
                  </span>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${row.barCls}`}
                    style={{ width: `${Math.min(100, row.actualPct)}%` }}
                  />
                </div>
              </div>
            ))}
            <p className="text-[11px] text-slate-400">
              {t('serenityToleranceNote')}
            </p>
          </div>
        </section>

        {/* Historique 6 mois */}
        {serenityScore.history.length >= 2 ? (
          <section className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityHistoryTitle', { count: serenityScore.history.length })}
            </h4>
            <div className="flex items-end justify-between gap-2 rounded-2xl border border-slate-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              {serenityScore.history.map((point) => (
                <div key={point.periodId} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[10px] font-bold tabular-nums text-slate-700 dark:text-slate-200">
                    {point.score}
                  </span>
                  <div className="flex h-16 w-full max-w-[28px] items-end rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                    <div
                      className="w-full rounded-md bg-violet-500"
                      style={{ height: `${Math.max(8, point.score)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400">{point.label}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Prochaines étapes */}
        {serenityScore.tips.length > 0 ? (
          <section className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('serenityNextStepsTitle')}
            </h4>
            <ul className="space-y-2">
              {serenityScore.tips.map((tip, idx) => (
                <li
                  key={`${tip.pillarKey}-${idx}`}
                  className="flex items-start gap-2 rounded-2xl bg-violet-50/70 p-3 text-xs font-medium text-violet-900 dark:bg-violet-950/40 dark:text-violet-200"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                  <span>{tip.message}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/analytics/SerenityScoreCard.tsx`

```tsx
import { ChevronRight, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { SerenityLevelKey, SerenityScoreAnalytics } from '../../types/budget.types';

export interface SerenityScoreCardProps {
  serenityScore: SerenityScoreAnalytics;
  onOpenDetail: () => void;
}

const LEVEL_STYLES: Record<
  SerenityLevelKey,
  { badgeCls: string; strokeColor: string }
> = {
  serein: {
    badgeCls:
      'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
    strokeColor: '#10B981'
  },
  solide: {
    badgeCls: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
    strokeColor: '#3B82F6'
  },
  en_construction: {
    badgeCls:
      'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
    strokeColor: '#7C3AED'
  },
  nouveau_depart: {
    badgeCls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
    strokeColor: '#F59E0B'
  }
};

/**
 * Carte compacte « Indice de Sérénité Budgétaire » (0–100) dans l'onglet Budget.
 * Affiche une jauge circulaire bienveillante, le delta mensuel et le conseil n°1.
 */
export function SerenityScoreCard({
  serenityScore,
  onOpenDetail
}: SerenityScoreCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const isReady = serenityScore.status === 'ready' && serenityScore.score !== null;
  const score = serenityScore.score ?? 0;
  const style = serenityScore.level
    ? LEVEL_STYLES[serenityScore.level]
    : {
        badgeCls: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
        strokeColor: '#94A3B8'
      };

  const size = 76;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = isReady
    ? circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference
    : circumference;

  const firstTip = serenityScore.tips[0];

  return (
    <Card className="p-0 overflow-hidden">
      <button
        type="button"
        onClick={onOpenDetail}
        aria-label={t('serenityOpenDetailAria')}
        className="flex w-full items-center gap-3.5 p-4 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
      >
        {/* Mini jauge circulaire */}
        <div className="relative flex shrink-0 items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-slate-200 dark:text-slate-700"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={style.strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold leading-none tabular-nums text-slate-900 dark:text-slate-50">
              {isReady ? score : '—'}
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-slate-400">/100</span>
          </div>
        </div>

        {/* Détails & conseil n°1 */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {t('serenityTitle')}
            </h3>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${style.badgeCls}`}
            >
              {serenityScore.levelLabel}
            </span>
          </div>

          {isReady && serenityScore.deltaFromPreviousMonth !== null ? (
            <p className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {serenityScore.deltaFromPreviousMonth >= 0 ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              )}
              <span className="tabular-nums">
                {t('serenityDeltaVsLastMonth', {
                  sign: serenityScore.deltaFromPreviousMonth >= 0 ? '+' : '',
                  delta: serenityScore.deltaFromPreviousMonth
                })}
              </span>
            </p>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {serenityScore.levelDescription}
            </p>
          )}

          {firstTip ? (
            <p className="flex items-start gap-1 text-xs font-medium text-violet-700 dark:text-violet-300">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="line-clamp-2">{firstTip.message}</span>
            </p>
          ) : null}
        </div>

        <ChevronRight
          className="h-4 w-4 shrink-0 text-slate-400"
          aria-hidden="true"
        />
      </button>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/SharedActivityCard.tsx`

```tsx
import { Activity } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface SharedActivityCardProps {
  envelopes: EnvelopeItem[];
}

/**
 * Affiche les dernières modifications / ajouts d'enveloppes et charges sur un budget partagé.
 */
export function SharedActivityCard({ envelopes }: SharedActivityCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const recent = [...envelopes]
    .sort((a, b) => {
      const timeA = new Date(a.updatedAt ?? a.date).getTime();
      const timeB = new Date(b.updatedAt ?? b.date).getTime();
      return timeB - timeA;
    })
    .slice(0, 4);

  if (recent.length === 0) {
    return null;
  }

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <Activity className="h-4 w-4 text-violet-600" aria-hidden="true" />
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('sharedActivityTitle')}
        </h3>
      </div>

      <ul className="space-y-2">
        {recent.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-200"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true">{item.icon}</span>
              <span className="truncate font-medium">{item.name}</span>
            </div>
            <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(
                item.pillar === 'variable_envelope' ? item.spentOrPaidAmount : item.allocatedAmount
              )}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/SilentDriftsCard.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Coffee, TrendingUp } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { fetchSilentDrifts } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

export interface SilentDriftsCardProps {
  budgetId: string | null | undefined;
  periodId: string | null | undefined;
  showEmptyState?: boolean;
}

/**
 * Carte Just-in-Time « Dérives silencieuses » :
 * n'affiche strictement rien lorsqu'aucune alerte n'est détectée
 * (Surface calme) sauf si `showEmptyState` est activé dans un onglet dédié.
 */
export function SilentDriftsCard({
  budgetId,
  periodId,
  showEmptyState = false
}: SilentDriftsCardProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';

  const { data } = useQuery({
    queryKey: ['silent-drifts', budgetId, periodId],
    queryFn: () => fetchSilentDrifts(budgetId!, periodId!),
    enabled: Boolean(budgetId && periodId),
    staleTime: 300_000,
    retry: false
  });

  if (!data) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        {isEn
          ? 'No drift data available right now.'
          : 'Aucune donnée de dérive disponible pour le moment.'}
      </div>
    ) : null;
  }

  const { latteClusters, priceDrifts, contextualOutliers } = data;
  const totalAlerts =
    latteClusters.length + priceDrifts.length + contextualOutliers.length;

  if (totalAlerts === 0) {
    return showEmptyState ? (
      <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-center text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
        {isEn
          ? 'No silent drift detected — everything looks under control.'
          : 'Aucune dérive silencieuse détectée — tout est sous contrôle.'}
      </div>
    ) : null;
  }

  return (
    <div className="space-y-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{isEn ? 'Silent drifts detected' : 'Dérives silencieuses'}</span>
        </p>
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
          {totalAlerts}
        </span>
      </div>

      {priceDrifts.length > 0 && (
        <div className="space-y-1.5">
          {priceDrifts.slice(0, 2).map((drift) => (
            <div
              key={drift.envelopeId}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90"
            >
              <div className="flex min-w-0 items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {drift.name}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn
                      ? `+${drift.deltaPercent}% vs baseline`
                      : `+${drift.deltaPercent} % vs habituel`}
                  </p>
                </div>
              </div>
              <span className="privacy-amount shrink-0 font-bold tabular-nums text-rose-600 dark:text-rose-400">
                +{formatCurrency(drift.delta)}
              </span>
            </div>
          ))}
        </div>
      )}

      {latteClusters.length > 0 && (
        <div className="space-y-1.5">
          {latteClusters.slice(0, 2).map((cluster) => (
            <div
              key={cluster.clusterKey}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90"
            >
              <div className="flex min-w-0 items-center gap-2">
                <Coffee className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {cluster.displayLabel}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn
                      ? `${cluster.count} small purchases`
                      : `${cluster.count} petites dépenses`}
                  </p>
                </div>
              </div>
              <span className="privacy-amount shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(cluster.totalAmount)}
              </span>
            </div>
          ))}
        </div>
      )}

      {contextualOutliers.length > 0 && (
        <div className="space-y-1.5">
          {contextualOutliers.slice(0, 2).map((outlier) => (
            <div
              key={outlier.transactionId}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/90"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                  {outlier.label} · {outlier.envelopeName}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {outlier.reason}
                </p>
              </div>
              <span className="privacy-amount shrink-0 font-bold tabular-nums text-amber-700 dark:text-amber-300">
                {formatCurrency(outlier.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

```

---

## `frontend/src/features/analytics/TagAnalyticsCard.tsx`

```tsx
import { Hash } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { TagSummaryItem } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

export interface TagAnalyticsCardProps {
  tags: TagSummaryItem[];
  onSelectTag: (tag: string) => void;
}

export function TagAnalyticsCard({ tags, onSelectTag }: TagAnalyticsCardProps) {
  const { t } = useTranslation('analyticsDomain');
  if (tags.length === 0) {
    return null;
  }

  const maxAmount = Math.max(...tags.map((t) => t.totalAmount), 1);

  return (
    <section
      aria-label={t('tagAnalyticsTitle')}
      className="rounded-3xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
            <Hash className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('tagAnalyticsTitle')}
          </h3>
        </div>
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
          {tags.length} {tags.length > 1 ? t('tagPlural') : t('tagSingular')}
        </span>
      </div>

      <div className="space-y-2.5">
        {tags.slice(0, 6).map((item) => {
          const widthPercent = Math.max(6, Math.round((item.totalAmount / maxAmount) * 100));
          return (
            <button
              key={item.tag}
              type="button"
              onClick={() => onSelectTag(item.tag)}
              className="block w-full rounded-2xl p-1.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
            >
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  #{item.tag}{' '}
                  <span className="font-normal text-slate-400 dark:text-slate-500">
                    ({item.count})
                  </span>
                </span>
                <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {formatCurrency(item.totalAmount)}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all dark:bg-violet-400"
                  style={{ width: `${widthPercent}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

```

---

## `frontend/src/features/analytics/TagDetailModal.tsx`

```tsx
import { ChevronLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getIntlLocale, useTranslation } from '../../i18n';
import {
  getTagDetailAnalytics,
  type TagDetailAnalytics
} from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

export interface TagDetailModalProps {
  isOpen: boolean;
  budgetId: string;
  tag: string | null;
  onClose: () => void;
}

export function TagDetailModal({
  isOpen,
  budgetId,
  tag,
  onClose
}: TagDetailModalProps) {
  const { t, language } = useTranslation('analyticsDomain');
  const [analytics, setAnalytics] = useState<TagDetailAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !tag) return;
    let cancelled = false;
    setIsLoading(true);
    getTagDetailAnalytics(budgetId, tag)
      .then((data) => {
        if (!cancelled) setAnalytics(data);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, budgetId, tag]);

  if (!isOpen || !tag) return null;

  const maxMonthly = analytics
    ? Math.max(...analytics.byMonth.map((m) => m.amount), 1)
    : 1;

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('tagDetailAria', { tag })}
      className="fixed inset-0 z-50 flex flex-col bg-slate-50 dark:bg-slate-950"
    >
      <header className="border-b border-slate-200/80 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label={t('tagDetailCloseAria')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              #{tag}
            </h2>
            {analytics ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {analytics.count}{' '}
                {analytics.count > 1 ? t('tagOperationPlural') : t('tagOperationSingular')} ·{' '}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {formatCurrency(analytics.totalAmount)}
                </span>
              </p>
            ) : null}
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto max-w-md space-y-4">
          {isLoading || !analytics ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {t('tagLoading')}
            </p>
          ) : (
            <>
              {analytics.byEnvelope.length > 0 && (
                <section className="rounded-3xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t('tagByEnvelopeTitle')}
                  </h3>
                  <div className="flex items-center gap-4">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-24 w-24 shrink-0 -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="12"
                        className="text-slate-100 dark:text-slate-800"
                      />
                      {analytics.byEnvelope.map((slice) => {
                        const dashLength = (slice.percentage / 100) * circumference;
                        const dashOffset = -cumulativeOffset;
                        cumulativeOffset += dashLength;
                        return (
                          <circle
                            key={slice.envelopeId}
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="transparent"
                            stroke={slice.envelopeColor}
                            strokeWidth="12"
                            strokeDasharray={`${dashLength} ${circumference}`}
                            strokeDashoffset={dashOffset}
                          />
                        );
                      })}
                    </svg>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      {analytics.byEnvelope.map((item) => (
                        <div
                          key={item.envelopeId}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="flex min-w-0 items-center gap-1.5 truncate text-slate-700 dark:text-slate-200">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: item.envelopeColor }}
                            />
                            <span className="truncate">
                              {item.envelopeIcon} {item.envelopeName}
                            </span>
                          </span>
                          <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                            {item.percentage}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {analytics.byMonth.length > 0 && (
                <section className="rounded-3xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t('tagByMonthTitle')}
                  </h3>
                  <div className="flex items-end gap-2 pt-2">
                    {analytics.byMonth.map((point) => {
                      const heightPx = Math.max(
                        12,
                        Math.round((point.amount / maxMonthly) * 80)
                      );
                      return (
                        <div
                          key={`${point.year}-${point.month}`}
                          className="flex flex-1 flex-col items-center gap-1"
                        >
                          <span className="text-[10px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                            {Math.round(point.amount)}€
                          </span>
                          <div
                            className="w-full max-w-8 rounded-t-lg bg-violet-500 dark:bg-violet-400"
                            style={{ height: `${heightPx}px` }}
                          />
                          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                            {point.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              <section className="space-y-2">
                <h3 className="px-1 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('tagAssociatedTxTitle')}
                </h3>
                {analytics.transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-card dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                        style={{ borderColor: tx.envelopeColor }}
                      >
                        {tx.envelopeIcon}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                          {tx.label}
                        </p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {tx.envelopeName} ·{' '}
                          {new Date(tx.date).toLocaleDateString(getIntlLocale(language), {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {formatCurrency(tx.amount)}
                    </span>
                  </div>
                ))}
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/analytics/TrendsCard.tsx`

```tsx
import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { BudgetTrendItem } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

type TrendFilter = 'all' | 'variables' | 'savings';

export interface TrendsCardProps {
  items: BudgetTrendItem[];
}

/**
 * Carte « Évolution multi-mois » de l'onglet « Budget » :
 * Graphique en barres SVG léger avec filtre (Tout / Variables / Épargne).
 */
export function TrendsCard({ items }: TrendsCardProps) {
  const { t } = useTranslation('analytics');
  const [filter, setFilter] = useState<TrendFilter>('all');

  if (items.length === 0) {
    return null;
  }

  const maxValue = Math.max(
    1,
    ...items.flatMap((item) => {
      if (filter === 'variables') {
        return [item.spentVariables];
      }
      if (filter === 'savings') {
        return [item.plannedSavings];
      }
      return [item.plannedFixedCharges, item.spentVariables, item.plannedSavings];
    })
  );

  const chartHeight = 110;

  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
          {t('trends.title', { count: items.length })}
        </h2>
        <div
          className="inline-flex rounded-xl bg-slate-100 p-0.5 text-[11px] font-semibold dark:bg-slate-800"
          role="group"
          aria-label={t('trends.filterAria')}
        >
          {(
            [
              { id: 'all', label: t('trends.all') },
              { id: 'variables', label: t('trends.variables') },
              { id: 'savings', label: t('trends.savings') }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`rounded-lg px-2.5 py-1 transition-colors ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-6 gap-2 pt-2" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((item) => {
          const monthWord = item.label.split(' ')[0] ?? `${item.month}`;
          const shortMonth = items.length <= 3 ? monthWord : `${monthWord.slice(0, 3)}.`;
          const bars =
            filter === 'variables'
              ? [{ key: 'var', value: item.spentVariables, color: '#3B82F6', label: 'Variables' }]
              : filter === 'savings'
                ? [{ key: 'sav', value: item.plannedSavings, color: '#22C55E', label: 'Épargne' }]
                : [
                    { key: 'fix', value: item.plannedFixedCharges, color: '#8B5CF6', label: 'Fixes' },
                    { key: 'var', value: item.spentVariables, color: '#3B82F6', label: 'Variables' },
                    { key: 'sav', value: item.plannedSavings, color: '#22C55E', label: 'Épargne' }
                  ];

          return (
            <div key={item.periodId} className="flex flex-col items-center gap-1.5">
              <div
                className="flex w-full items-end justify-center gap-1"
                style={{ height: `${chartHeight}px` }}
              >
                {bars.map((bar) => {
                  const heightPx =
                    bar.value <= 0 ? 3 : Math.max(8, Math.round((bar.value / maxValue) * chartHeight));
                  return (
                    <div
                      key={bar.key}
                      title={`${bar.label} (${item.label}) : ${formatCurrency(bar.value)}`}
                      className="w-3 rounded-t-md transition-all"
                      style={{
                        height: `${heightPx}px`,
                        backgroundColor: bar.color,
                        opacity: bar.value <= 0 ? 0.25 : 1
                      }}
                    />
                  );
                })}
              </div>
              <span className="truncate text-[11px] font-medium capitalize text-slate-500 dark:text-slate-400">
                {shortMonth}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 border-t border-slate-100 pt-2.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300">
        {filter === 'all' ? (
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-500" aria-hidden="true" />
            Fixes
          </span>
        ) : null}
        {filter !== 'savings' ? (
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" aria-hidden="true" />
            Variables
          </span>
        ) : null}
        {filter !== 'variables' ? (
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Épargne
          </span>
        ) : null}
      </div>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/ViewModePillBar.tsx`

```tsx
import { Layers, SlidersHorizontal, Sparkles, Wrench } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { BudgetViewMode } from '../../types/budget.types';

export interface ViewModePillBarProps {
  budgetViewMode: BudgetViewMode;
  isSwitching?: boolean;
  isCustomLayout?: boolean;
  onSwitchMode: (nextMode: BudgetViewMode) => Promise<void> | void;
  onOpenCustomize?: () => void;
  onOpenTools?: () => void;
}

/**
 * Barre compacte affichée en haut de l'onglet Budget (sous les sous-vues) :
 * bascule immédiate 1 tap entre Essentiel et Détaillé + accès rapide à la personnalisation.
 */
export function ViewModePillBar({
  budgetViewMode,
  isSwitching = false,
  isCustomLayout = false,
  onSwitchMode,
  onOpenCustomize,
  onOpenTools
}: ViewModePillBarProps) {
  const { language } = useTranslation();
  const { t: tAnalytics } = useTranslation('analytics');
  const { t: tTools } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const isEssential = budgetViewMode === 'essential';

  return (
    <div className="flex items-center justify-between gap-2">
      <div
        role="group"
        aria-label={isEn ? 'Display mode' : "Mode d'affichage"}
        className="inline-flex items-center rounded-full bg-slate-200/70 p-0.5 dark:bg-slate-800"
      >
        <button
          type="button"
          disabled={isSwitching}
          aria-pressed={isEssential}
          onClick={() => {
            if (!isEssential) void onSwitchMode('essential');
          }}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
            isEssential
              ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-700 dark:text-violet-300'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? 'Essential' : 'Essentiel'}</span>
        </button>

        <button
          type="button"
          disabled={isSwitching}
          aria-pressed={!isEssential}
          onClick={() => {
            if (isEssential) void onSwitchMode('advanced');
          }}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
            !isEssential
              ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-700 dark:text-violet-300'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? 'Detailed' : 'Détaillé'}</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        {onOpenTools ? (
          <button
            type="button"
            onClick={onOpenTools}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
          >
            <Wrench className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            <span>{tTools('budgetToolsBtn')}</span>
          </button>
        ) : null}

        {onOpenCustomize ? (
          <button
            type="button"
            onClick={onOpenCustomize}
            aria-label={tAnalytics('customizeDashboard')}
            title={tAnalytics('customizeDashboard')}
            className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-violet-500 dark:hover:text-violet-300"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            {isCustomLayout ? (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-eparnio-violet ring-2 ring-white dark:ring-slate-800"
              />
            ) : null}
          </button>
        ) : null}
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/analytics/WeeklyDigestCard.tsx`

```tsx
import { CalendarClock, ChevronRight, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { WeeklyDigestResult } from '../../services/weeklyHabit.service';
import { formatCurrency } from '../../utils/format';

export interface WeeklyDigestCardProps {
  digest: WeeklyDigestResult;
  onOpenDigest: () => void;
}

const RHYTHM_META = {
  serene: {
    labelKey: 'weeklyRhythmSerene',
    badgeClass:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
  },
  watch: {
    labelKey: 'weeklyRhythmWatch',
    badgeClass:
      'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
  },
  adjust: {
    labelKey: 'weeklyRhythmAdjust',
    badgeClass:
      'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
  }
} as const;

export function WeeklyDigestCard({ digest, onOpenDigest }: WeeklyDigestCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const meta = RHYTHM_META[digest.rhythmStatus];

  return (
    <Card className="p-0 overflow-hidden">
      <button
        type="button"
        onClick={onOpenDigest}
        className="flex min-h-14 w-full items-center gap-3 p-4 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/50"
      >
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300"
          aria-hidden="true"
        >
          <CalendarClock className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {t('weeklyDigestTitle')}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
            >
              {t(meta.labelKey)}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold tabular-nums text-slate-700 dark:text-slate-200">
              {t('pacePerDay', { amount: formatCurrency(digest.dailyAllowance) })}
            </span>{' '}
            ·{' '}
            {digest.upcomingFixedCharges.length > 0
              ? digest.upcomingFixedCharges.length > 1
                ? t('weeklyFixedCountMany', { count: digest.upcomingFixedCharges.length })
                : t('weeklyFixedCountOne', { count: digest.upcomingFixedCharges.length })
              : t('weeklyNoFixedCharges')}
          </p>
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
    </Card>
  );
}

```

---

## `frontend/src/features/analytics/WeeklyDigestSheet.tsx`

```tsx
import { Check, ChevronRight, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { StoryDeck, type StorySlide } from '../../components/ui/StoryDeck';
import { useTranslation } from '../../i18n';
import type { WeeklyDigestResult } from '../../services/weeklyHabit.service';
import { formatCurrency, formatShortDate } from '../../utils/format';

export interface WeeklyDigestSheetProps {
  isOpen: boolean;
  onClose: () => void;
  digest: WeeklyDigestResult | null;
  onMarkFixedChargePaid?: (periodId: string, envelopeId: string) => Promise<void> | void;
  onSelectEnvelope?: (envelopeId: string) => void;
}

const RHYTHM_STYLE = {
  serene: {
    labelKey: 'weeklyRhythmSerene',
    tone: 'emerald' as const,
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
  },
  watch: {
    labelKey: 'weeklyRhythmWatch',
    tone: 'amber' as const,
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
  },
  adjust: {
    labelKey: 'weeklyRhythmAdjust',
    tone: 'violet' as const,
    className: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
  }
} as const;

export function WeeklyDigestSheet({
  isOpen,
  onClose,
  digest,
  onMarkFixedChargePaid,
  onSelectEnvelope
}: WeeklyDigestSheetProps) {
  const { t } = useTranslation('analyticsDomain');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
    }
  }, [isOpen]);

  if (!digest) return null;

  const rhythm = RHYTHM_STYLE[digest.rhythmStatus];

  const slides: StorySlide[] = [
    {
      id: 'weekly-cap',
      tone: rhythm.tone,
      eyebrow: t('weeklyDigestTitle'),
      title: t('weeklyCapTitle'),
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${rhythm.className}`}>
              {t(rhythm.labelKey)}
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('weeklyRemainingToLive', { days: digest.daysRemaining })}
            </span>
          </div>

          <div className="rounded-2xl bg-white/85 p-4 text-center shadow-sm dark:bg-slate-800/80">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t('weeklyBudgetPerDay')}
            </p>
            <p className="mt-1 text-4xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
              {formatCurrency(digest.dailyAllowance)}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Reste à vivre :{' '}
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(digest.remainingToLive)}
              </span>
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-violet-50/80 p-3.5 text-xs text-violet-900 dark:bg-violet-950/40 dark:text-violet-200">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
              aria-hidden="true"
            />
            <p className="font-medium leading-relaxed">{digest.positiveNote}</p>
          </div>
        </div>
      )
    },
    {
      id: 'weekly-fixed',
      tone: 'sky',
      eyebrow: t('weeklyDigestTitle'),
      title: t('weeklyFixedNext7Title'),
      content: (
        <div className="space-y-2.5">
          {digest.upcomingFixedTotal > 0 && (
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Total à prévoir :{' '}
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(digest.upcomingFixedTotal)}
              </span>
            </p>
          )}

          {digest.upcomingFixedCharges.length === 0 ? (
            <p className="rounded-2xl border border-slate-100 bg-white p-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {t('weeklyFixedNext7Empty')}
            </p>
          ) : (
            <div className="space-y-2">
              {digest.upcomingFixedCharges.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                      style={{ borderColor: item.color }}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-bold tabular-nums">{formatCurrency(item.amount)}</span>
                        {' · '}
                        {formatShortDate(item.dueDate)}
                      </p>
                    </div>
                  </div>
                  {onMarkFixedChargePaid && item.periodId && (
                    <button
                      type="button"
                      onClick={() => void onMarkFixedChargePaid(item.periodId, item.id)}
                      aria-label={t('weeklyMarkPaidAria', { name: item.name })}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-emerald-100 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )
    },
    {
      id: 'weekly-envelopes',
      tone: 'amber',
      eyebrow: t('weeklyDigestTitle'),
      title: t('weeklyEnvelopesWatchTitle'),
      content: (
        <div className="space-y-2.5">
          {digest.envelopesToWatch.length === 0 ? (
            <p className="rounded-2xl border border-slate-100 bg-white p-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {t('weeklyEnvelopesWatchEmpty')}
            </p>
          ) : (
            <div className="space-y-2">
              {digest.envelopesToWatch.map((env) => (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => {
                    onSelectEnvelope?.(env.id);
                    onClose();
                  }}
                  className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                      style={{ borderColor: env.color }}
                      aria-hidden="true"
                    >
                      {env.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {env.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t('weeklyRemainingPrefix')}
                        <span className="font-bold tabular-nums text-slate-800 dark:text-slate-200">
                          {formatCurrency(env.remainingAmount)}
                        </span>{' '}
                        {t('weeklyConsumedPct', { pct: env.consumedPercent })}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
      )
    }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('weeklyDigestTitle')}>
      <div className="pb-2">
        <StoryDeck
          slides={slides}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          finalAction={
            <Button type="button" variant="violet" fullWidth onClick={onClose}>
              {t('weeklyCloseBtn')}
            </Button>
          }
        />
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/analytics/dashboardWidgets.ts`

```ts
import type {
  BudgetViewMode,
  DashboardLayout,
  DashboardSubViewId,
  DashboardWidgetId
} from '../../types/budget.types';

export type DashboardPresetId = 'essential' | 'pilotage' | 'complete';

export type DashboardSectionId = 'essential' | 'health' | 'trends' | 'tools';

export interface DashboardWidgetDefinition {
  id: DashboardWidgetId;
  label: string;
  description: string;
  category: 'essential' | 'pilotage' | 'advanced';
  section: DashboardSectionId;
  requiresSharedBudget?: boolean;
  defaultVisibleInEssential: boolean;
  hiddenFromConfig?: boolean;
}

export const DASHBOARD_SECTION_ORDER: readonly DashboardSectionId[] = [
  'essential',
  'health',
  'trends',
  'tools'
] as const;

export const DASHBOARD_WIDGET_REGISTRY: readonly DashboardWidgetDefinition[] = [
  {
    id: 'cash_flow',
    label: 'Entrées et sorties',
    description: 'Synthèse Revenus, Fixes, Variables, Épargne et Restant',
    category: 'essential',
    section: 'essential',
    defaultVisibleInEssential: true
  },
  {
    id: 'daily_budget',
    label: 'Budget quotidien',
    description: 'Jours restants et montant disponible par jour',
    category: 'essential',
    section: 'essential',
    defaultVisibleInEssential: true
  },
  {
    id: 'zero_based_banner',
    label: 'Équilibre Base Zéro',
    description: 'Reste à attribuer et assistant d’équilibrage 1 tap',
    category: 'essential',
    section: 'essential',
    defaultVisibleInEssential: true
  },
  {
    id: 'allocation_donut',
    label: 'Répartition 50/30/20',
    description: 'Part des dépenses par rapport aux revenus et cibles',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'serenity_score',
    label: 'Indice de Sérénité',
    description: 'Score budgétaire 0–100 et conseils bienveillants',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'envelope_breakdown',
    label: 'Détails des enveloppes',
    description: 'Répartition du budget consommé par enveloppe',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'envelope_recalibration',
    label: 'Recalibrage intelligent',
    description: 'Suggestions d’ajustement basées sur les 3 derniers mois',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'envelopes_at_risk',
    label: 'Enveloppes sous tension',
    description: 'Alertes sur les enveloppes proches du plafond',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'pace_projection',
    label: 'Projection fin de mois',
    description: 'Rythme de dépense (burn rate) et atterrissage estimé',
    category: 'pilotage',
    section: 'trends',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'trends',
    label: 'Tendances multi-mois',
    description: 'Évolution des flux sur les derniers mois',
    category: 'pilotage',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'anomalies',
    label: 'Dépenses atypiques',
    description: 'Détection préventive des écarts inhabituels',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'tags',
    label: 'Suivi par tags',
    description: 'Croisement multi-enveloppes par étiquettes #',
    category: 'advanced',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'member_breakdown',
    label: 'Bilan par membre',
    description: 'Apports et dépenses de chacun en budget commun',
    category: 'essential',
    section: 'essential',
    requiresSharedBudget: true,
    defaultVisibleInEssential: true
  },
  {
    id: 'shared_activity',
    label: 'Activité partagée',
    description: 'Dernières actions du foyer en budget commun',
    category: 'essential',
    section: 'essential',
    requiresSharedBudget: true,
    defaultVisibleInEssential: true
  },
  {
    id: 'weekly_digest',
    label: 'Point du dimanche',
    description: 'Bilan hebdomadaire bienveillant',
    category: 'advanced',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'habit_milestones',
    label: 'Jalons de régularité',
    description: 'Suivi de vos habitudes de saisie',
    category: 'advanced',
    section: 'trends',
    defaultVisibleInEssential: false
  },
  {
    id: 'checking_account',
    label: 'Solde du compte courant',
    description: 'Réconciliation manuelle avec votre compte',
    category: 'advanced',
    section: 'essential',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  },
  {
    id: 'reimbursements',
    label: 'Remboursements en attente',
    description: 'Suivi des dépenses avancées et recrédit d’enveloppe en 1 tap',
    category: 'pilotage',
    section: 'health',
    defaultVisibleInEssential: false
  },
  {
    id: 'export_actions',
    label: 'Export & sauvegarde',
    description: 'Export CSV, PDF et sauvegarde JSON',
    category: 'advanced',
    section: 'tools',
    defaultVisibleInEssential: false,
    hiddenFromConfig: true
  }
] as const;

export const WIDGET_SECTION_MAP: Record<DashboardWidgetId, DashboardSectionId> =
  DASHBOARD_WIDGET_REGISTRY.reduce(
    (acc, widget) => {
      acc[widget.id] = widget.section;
      return acc;
    },
    {} as Record<DashboardWidgetId, DashboardSectionId>
  );

export const ALL_DASHBOARD_WIDGET_IDS: readonly DashboardWidgetId[] =
  DASHBOARD_WIDGET_REGISTRY.map((item) => item.id);

export const DASHBOARD_SUB_VIEWS: readonly { id: DashboardSubViewId; label: string }[] = [
  { id: 'calendrier', label: 'Calendrier' }
] as const;

const ESSENTIAL_VISIBLE_IDS: readonly DashboardWidgetId[] = [
  'cash_flow',
  'daily_budget',
  'zero_based_banner',
  'member_breakdown',
  'shared_activity'
];

const PILOTAGE_VISIBLE_IDS: readonly DashboardWidgetId[] = [
  ...ESSENTIAL_VISIBLE_IDS,
  'allocation_donut',
  'serenity_score',
  'envelope_breakdown',
  'envelope_recalibration',
  'trends',
  'anomalies',
  'reimbursements'
];

export const DASHBOARD_PRESETS: Record<
  DashboardPresetId,
  { label: string; description: string; layout: Required<DashboardLayout> }
> = {
  essential: {
    label: 'Essentiel',
    description: 'Les 3 cartes clés pour piloter votre mois',
    layout: {
      order: [...ALL_DASHBOARD_WIDGET_IDS],
      hidden: ALL_DASHBOARD_WIDGET_IDS.filter((id) => !ESSENTIAL_VISIBLE_IDS.includes(id)),
      hiddenSubViews: ['calendrier', 'patrimoine']
    }
  },
  pilotage: {
    label: 'Pilotage',
    description: 'Essentiel + Enveloppes, Recalibrage & Tendances',
    layout: {
      order: [...ALL_DASHBOARD_WIDGET_IDS],
      hidden: ALL_DASHBOARD_WIDGET_IDS.filter((id) => !PILOTAGE_VISIBLE_IDS.includes(id)),
      hiddenSubViews: []
    }
  },
  complete: {
    label: 'Complet',
    description: 'Toutes les cartes d’analyse activées',
    layout: {
      order: [...ALL_DASHBOARD_WIDGET_IDS],
      hidden: [],
      hiddenSubViews: []
    }
  }
};

export interface ResolvedDashboardLayout {
  order: DashboardWidgetId[];
  hiddenSet: Set<DashboardWidgetId>;
  visibleOrder: DashboardWidgetId[];
  hiddenSubViews: DashboardSubViewId[];
  isCustom: boolean;
}

/**
 * Résout l'ordre et la visibilité effective des widgets du dashboard Budget,
 * en garantissant la rétrocompatibilité avec `budgetViewMode` et l'intégration
 * automatique de tout nouveau widget ajouté au registre.
 */
export function resolveDashboardLayout(
  dashboardLayout: DashboardLayout | undefined,
  budgetViewMode: BudgetViewMode = 'essential'
): ResolvedDashboardLayout {
  const validSet = new Set<DashboardWidgetId>(ALL_DASHBOARD_WIDGET_IDS);
  const isCustom = Boolean(
    dashboardLayout &&
      (dashboardLayout.order !== undefined ||
        dashboardLayout.hidden !== undefined ||
        dashboardLayout.hiddenSubViews !== undefined)
  );

  const basePreset =
    budgetViewMode === 'advanced' ? DASHBOARD_PRESETS.pilotage.layout : DASHBOARD_PRESETS.essential.layout;

  const rawOrder = dashboardLayout?.order ?? basePreset.order;
  const dedupedOrder: DashboardWidgetId[] = [];
  const seen = new Set<DashboardWidgetId>();

  for (const id of rawOrder) {
    if (validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      dedupedOrder.push(id);
    }
  }

  for (const id of ALL_DASHBOARD_WIDGET_IDS) {
    if (!seen.has(id)) {
      seen.add(id);
      dedupedOrder.push(id);
    }
  }

  const rawHidden = dashboardLayout?.hidden ?? basePreset.hidden;
  const hiddenSet = new Set<DashboardWidgetId>(rawHidden.filter((id) => validSet.has(id)));
  const visibleOrder = dedupedOrder.filter((id) => !hiddenSet.has(id));
  const hiddenSubViews = Array.from(
    new Set(dashboardLayout?.hiddenSubViews ?? basePreset.hiddenSubViews)
  );

  return {
    order: dedupedOrder,
    hiddenSet,
    visibleOrder,
    hiddenSubViews,
    isCustom
  };
}

export function isDashboardWidgetVisible(
  widgetId: DashboardWidgetId,
  dashboardLayout: DashboardLayout | undefined,
  budgetViewMode: BudgetViewMode = 'essential'
): boolean {
  const resolved = resolveDashboardLayout(dashboardLayout, budgetViewMode);
  return !resolved.hiddenSet.has(widgetId);
}

```

---

## `frontend/src/features/app/AppModalsHost.tsx`

```tsx
import { Suspense } from 'react';
import { ActionToast } from '../../components/ui/ActionToast';
import {
  SavingsModalsHost,
  type SavingsModalsHostProps
} from './SavingsModalsHost';
import {
  TransactionModalsHost,
  type TransactionModalsHostProps
} from './TransactionModalsHost';
import {
  WorkspaceModalsHost,
  type WorkspaceModalsHostProps
} from './WorkspaceModalsHost';

export interface AppModalsHostProps {
  transactions: TransactionModalsHostProps;
  savings: SavingsModalsHostProps;
  workspace: WorkspaceModalsHostProps;
  toast: {
    message: string | null;
    actionLabel?: string;
    onAction?: () => void;
    durationMs?: number;
    onDismiss: () => void;
  };
}

/**
 * Hôte central des modales et tiroirs de l'application, découpé par domaine
 * (Transactions, Épargne, Espace de travail) pour alléger App.tsx.
 */
export function AppModalsHost({
  transactions,
  savings,
  workspace,
  toast
}: AppModalsHostProps) {
  return (
    <Suspense fallback={null}>
      <TransactionModalsHost {...transactions} />
      <SavingsModalsHost {...savings} />
      <WorkspaceModalsHost {...workspace} />
      <ActionToast
        message={toast.message}
        actionLabel={toast.actionLabel}
        onAction={toast.onAction}
        durationMs={toast.durationMs}
        onDismiss={toast.onDismiss}
      />
    </Suspense>
  );
}

```

---

## `frontend/src/features/app/AppStatusBanner.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { OfflineBanner } from '../../components/pwa/OfflineBanner';
import { PwaInstallBanner } from '../../components/pwa/PwaInstallBanner';
import { useOptionalBudgetActionsContext } from '../../contexts/BudgetActionsContext';
import { useTranslation } from '../../i18n';
import { reopenPeriod } from '../../services/period.service';
import type { BudgetPeriod, BudgetSpace } from '../../types/budget.types';
import {
  dismissChecklist,
  type GettingStartedChecklistResult
} from '../../utils/progressiveDisclosure';
import { GettingStartedMiniBar } from '../analytics/GettingStartedMiniBar';

export interface AppStatusBannerProps {
  isOnline: boolean;
  pendingCount: number;
  conflictCount?: number;
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  isPeriodLoading: boolean;
  activeTab: TabId;
  isMiniBarDismissed: boolean;
  onDismissMiniBar: () => void;
  gettingStartedChecklist: GettingStartedChecklistResult;
  onNavigateToTab: (tab: TabId) => void;
}

/**
 * Affiche au maximum une bannière prioritaire en tête d'écran :
 * Hors-ligne > Période clôturée > Checklist de démarrage > Installation PWA.
 */
export function AppStatusBanner({
  isOnline,
  pendingCount,
  conflictCount = 0,
  activeBudget,
  activePeriod,
  isPeriodLoading,
  activeTab,
  isMiniBarDismissed,
  onDismissMiniBar,
  gettingStartedChecklist,
  onNavigateToTab
}: AppStatusBannerProps) {
  const { t: tBudgetTools } = useTranslation('budgetToolsDomain');
  const { t: tCommon } = useTranslation('common');
  const queryClient = useQueryClient();
  const ctx = useOptionalBudgetActionsContext();
  const [isReopening, setIsReopening] = useState(false);

  const showOfflineBanner = !isOnline || pendingCount > 0 || conflictCount > 0;
  const showClosedBanner = !showOfflineBanner && Boolean(activePeriod?.closedAt && activeBudget);
  const showGettingStartedBanner =
    !showOfflineBanner &&
    !showClosedBanner &&
    !(isPeriodLoading && !activePeriod) &&
    activeTab !== 'budget' &&
    !isMiniBarDismissed &&
    !gettingStartedChecklist.isComplete;
  const showPwaBanner = !showOfflineBanner && !showClosedBanner && !showGettingStartedBanner;

  return (
    <>
      {showOfflineBanner ? <OfflineBanner /> : null}
      {showClosedBanner && activePeriod && activeBudget ? (
        <div
          role="status"
          className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <span className="font-semibold">{tBudgetTools('periodClosedBanner')}</span>
          <button
            type="button"
            disabled={isReopening}
            onClick={async () => {
              if (isReopening) return;
              setIsReopening(true);
              try {
                await reopenPeriod(activeBudget.id, activePeriod.id);
                await Promise.all([
                  queryClient.invalidateQueries({ queryKey: ['period'] }),
                  queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
                  queryClient.invalidateQueries({ queryKey: ['transactions'] }),
                  queryClient.invalidateQueries({ queryKey: ['analytics'] }),
                  queryClient.invalidateQueries({ queryKey: ['calendar'] })
                ]);
              } catch {
                ctx?.showToastMessage(tCommon('genericError'));
              } finally {
                setIsReopening(false);
              }
            }}
            className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isReopening ? `${tBudgetTools('periodReopenBtn')}...` : tBudgetTools('periodReopenBtn')}
          </button>
        </div>
      ) : null}
      {showGettingStartedBanner ? (
        <GettingStartedMiniBar
          checklist={gettingStartedChecklist}
          onNavigateToTab={onNavigateToTab}
          onDismiss={() => {
            dismissChecklist();
            onDismissMiniBar();
          }}
        />
      ) : null}
      {showPwaBanner ? <PwaInstallBanner /> : null}
    </>
  );
}

```

---

## `frontend/src/features/app/AppTabContent.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useEffect } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import type { useAppExportHandlers } from '../../hooks/useAppExportHandlers';
import type { useAppModals } from '../../hooks/useAppModals';
import type { useBudgetActions } from '../../hooks/useBudgetActions';
import type { useBudgetMutations } from '../../hooks/useBudgetMutations';
import { EMPTY_SUMMARY, type useBudgetQueries } from '../../hooks/useBudgetQueries';
import { useTranslation } from '../../i18n';
import { useOptionalBudgetActionsContext } from '../../contexts/BudgetActionsContext';
import { buildClientPeriodAnalytics } from '../../services/analytics.service';
import { syncRecurringFromPrevious } from '../../services/period.service';
import { dismissTransactionAnomaly } from '../../services/transaction.service';
import type {
  BudgetPeriod,
  BudgetSubViewId,
  EnvelopeItem,
  UserProfile
} from '../../types/budget.types';
import { runViewTransition } from '../../utils/viewTransition';
import { computeEmergencyFundAmount } from '../../utils/emergencyFund';
import { scheduleIdlePreload } from '../../utils/idlePreload';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { SavingsSubViewId } from '../tabs/SavingsTab';

const loadRevenuesTab = () => import('../tabs/RevenuesTab');
const loadFixedChargesTab = () => import('../tabs/FixedChargesTab');
const loadEnvelopesTab = () => import('../tabs/EnvelopesTab');
const loadSavingsTab = () => import('../tabs/SavingsTab');
const loadBudgetTab = () => import('../tabs/BudgetTab');

const TAB_PRELOADERS = [
  loadRevenuesTab,
  loadFixedChargesTab,
  loadEnvelopesTab,
  loadSavingsTab,
  loadBudgetTab
];

const RevenuesTab = lazy(() => loadRevenuesTab().then((m) => ({ default: m.RevenuesTab })));
const FixedChargesTab = lazy(() =>
  loadFixedChargesTab().then((m) => ({ default: m.FixedChargesTab }))
);
const EnvelopesTab = lazy(() => loadEnvelopesTab().then((m) => ({ default: m.EnvelopesTab })));
const SavingsTab = lazy(() => loadSavingsTab().then((m) => ({ default: m.SavingsTab })));
const BudgetTab = lazy(() => loadBudgetTab().then((m) => ({ default: m.BudgetTab })));

export interface AppTabContentProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  budgetSubView: BudgetSubViewId;
  setBudgetSubView: (view: BudgetSubViewId) => void;
  savingsSubView?: SavingsSubViewId;
  setSavingsSubView?: (view: SavingsSubViewId) => void;
  patrimoineAddTrigger?: number;
  periodLabel: string;
  user: UserProfile;
  queries: ReturnType<typeof useBudgetQueries>;
  modals?: ReturnType<typeof useAppModals>;
  actions?: ReturnType<typeof useBudgetActions>;
  mutations?: ReturnType<typeof useBudgetMutations>;
  exportHandlers?: ReturnType<typeof useAppExportHandlers>;
  zeroBasedActions: ZeroBasedQuickActions;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
}

/**
 * Orchestre le rendu des 5 onglets principaux (Revenus, Dépenses, Enveloppes, Épargne, Budget)
 * ainsi que les états de chargement et d'erreur de la période active.
 */
export function AppTabContent({
  activeTab,
  setActiveTab,
  budgetSubView,
  setBudgetSubView,
  savingsSubView = 'objectifs',
  setSavingsSubView,
  patrimoineAddTrigger = 0,
  periodLabel,
  user,
  queries,
  modals: modalsProp,
  actions: actionsProp,
  mutations: mutationsProp,
  exportHandlers: exportHandlersProp,
  zeroBasedActions,
  onCoverOverspend: onCoverOverspendProp
}: AppTabContentProps) {
  const { t: tCommon } = useTranslation('common');
  const queryClient = useQueryClient();
  const ctx = useOptionalBudgetActionsContext();

  useEffect(() => scheduleIdlePreload(TAB_PRELOADERS, 1500), []);

  const modals = modalsProp ?? ctx?.modals;
  const actions = actionsProp ?? ctx?.actions;
  const mutations = mutationsProp ?? ctx?.mutations;
  const exportHandlers = exportHandlersProp ?? ctx?.exportHandlers;
  const onCoverOverspend = onCoverOverspendProp ?? ctx?.onCoverOverspend;

  if (!modals || !actions || !mutations || !exportHandlers || !onCoverOverspend) {
    throw new Error('AppTabContent requiert BudgetActionsProvider ou les props explicites.');
  }

  const {
    activeBudget,
    activePeriod,
    periodQuery,
    periodQueryKey,
    analyticsQueryKey,
    referenceYear,
    referenceMonth,
    summary,
    activeBalanceMetrics,
    envelopes,
    incomes,
    fixedCharges,
    variableEnvelopes,
    savingsEnvelopes,
    goals,
    trendsQuery,
    netWorthQuery,
    anomaliesQuery,
    tagsSummaryQuery,
    weeklyHabitQuery,
    analyticsQuery
  } = queries;

  if (periodQuery.isLoading && !activePeriod) {
    return <TabSkeleton />;
  }

  if (periodQuery.isError && !activePeriod) {
    return (
      <Card className="space-y-3 text-center">
        <p className="text-sm font-semibold text-red-600">{tCommon('errors.periodLoadFailed')}</p>
        <Button variant="secondary" onClick={() => periodQuery.refetch()}>
          {tCommon('retry')}
        </Button>
      </Card>
    );
  }

  const renderActiveTab = () => {
    if (activeTab === 'revenus') {
      return (
        <RevenuesTab
          items={incomes}
          summary={summary}
          onAddIncome={() => modals.setEditorState({ isOpen: true, pillar: 'income', item: null })}
          onEditIncome={(item) => modals.setEditorState({ isOpen: true, pillar: 'income', item })}
          onTogglePaid={actions.handleTogglePaid}
          onReorder={actions.handleReorder}
          onDeleteIncome={(item) => actions.handleDeleteById(item.id)}
          onBackToBudget={() => runViewTransition(() => setActiveTab('budget'))}
          zeroBasedActions={zeroBasedActions}
          isPeriodClosed={Boolean(activePeriod?.closedAt)}
        />
      );
    }

    if (activeTab === 'depenses') {
      return (
        <FixedChargesTab
          items={fixedCharges}
          summary={summary}
          activeBalance={activeBalanceMetrics.activeBalance}
          onAddFixedCharge={() =>
            modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null })
          }
          onEditFixedCharge={(item) =>
            modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item })
          }
          onTogglePaid={actions.handleTogglePaid}
          onBulkTogglePaid={async (envelopeIds, isPaid) => {
            if (!activePeriod) return;
            await mutations.bulkTogglePaidMutation.mutateAsync({
              periodId: activePeriod.id,
              envelopeIds,
              isPaid
            });
          }}
          onReorder={actions.handleReorder}
          onDeleteFixedCharge={(item) => actions.handleDeleteById(item.id)}
          onSyncRecurring={async () => {
            if (!activeBudget || !activePeriod) return;
            try {
              await syncRecurringFromPrevious(activeBudget.id, activePeriod.id);
              await queryClient.invalidateQueries({ queryKey: periodQueryKey });
              await queryClient.invalidateQueries({ queryKey: analyticsQueryKey });
            } catch {
              ctx?.showToastMessage(tCommon('genericError'));
            }
          }}
          zeroBasedActions={zeroBasedActions}
          isPeriodClosed={Boolean(activePeriod?.closedAt)}
        />
      );
    }

    if (activeTab === 'enveloppes') {
      return (
        <EnvelopesTab
          items={variableEnvelopes}
          summary={summary}
          onAddEnvelope={() =>
            modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null })
          }
          onSelectEnvelope={(envelope) =>
            runViewTransition(() => modals.setSelectedEnvelopeId(envelope.id))
          }
          onQuickAddExpense={(envelope) => {
            modals.setQuickAddPrefill({ envelopeId: envelope.id, source: 'shortcut' });
            modals.setIsQuickAddExpenseOpen(true);
          }}
          onCoverOverspend={onCoverOverspend}
          onReorder={actions.handleReorder}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    if (activeTab === 'epargne') {
      const emergencyMetrics = computeEmergencyFundAmount(goals, netWorthQuery.data?.accounts ?? []);
      return (
        <SavingsTab
          subView={savingsSubView}
          onChangeSubView={setSavingsSubView}
          patrimoineAddTrigger={patrimoineAddTrigger}
          activeBudgetId={activeBudget?.id}
          activePeriodId={activePeriod?.id}
          goals={goals}
          savingsEnvelopes={savingsEnvelopes}
          summary={summary}
          members={activeBudget?.members ?? []}
          currentUserId={user.id}
          isSharedBudget={activeBudget?.type === 'shared'}
          isPeriodClosed={Boolean(activePeriod?.closedAt)}
          emergencyFundAmount={emergencyMetrics.totalAmount}
          hasLiquidAssets={emergencyMetrics.liquidAssetsTotal > 0}
          ageOfMoney={analyticsQuery.data?.analytics?.ageOfMoney}
          onAddGoal={() => modals.setGoalFormState({ isOpen: true, goal: null })}
          onEditGoal={(goal) => modals.setGoalFormState({ isOpen: true, goal })}
          onDeleteGoal={actions.handleDeleteGoal}
          onAddContribution={(goal) =>
            modals.setContributionState({ isOpen: true, goal, envelope: null })
          }
          onEditContribution={(goal, envelope) =>
            modals.setContributionState({ isOpen: true, goal, envelope })
          }
          onDeleteContribution={actions.handleDeleteById}
          onAddWithdrawal={(goal) =>
            modals.setWithdrawalState({ isOpen: true, goal, withdrawal: null })
          }
          onEditWithdrawal={(goal, withdrawal) =>
            modals.setWithdrawalState({ isOpen: true, goal, withdrawal })
          }
          onDeleteWithdrawal={actions.handleDeleteWithdrawal}
          zeroBasedActions={zeroBasedActions}
        />
      );
    }

    const fallbackPeriod: BudgetPeriod = activePeriod ?? {
      id: 'period-fallback',
      budgetId: activeBudget?.id ?? 'budget-fallback',
      year: referenceYear,
      month: referenceMonth,
      label: periodLabel,
      startDate: new Date(Date.UTC(referenceYear, referenceMonth - 1, 1)).toISOString(),
      endDate: new Date(Date.UTC(referenceYear, referenceMonth, 0, 23, 59, 59, 999)).toISOString(),
      summary: EMPTY_SUMMARY
    };

    const resolvedAnalytics =
      analyticsQuery.data?.analytics ??
      buildClientPeriodAnalytics(fallbackPeriod, envelopes, activeBudget, user);
    const emergencyMetrics = computeEmergencyFundAmount(goals, netWorthQuery.data?.accounts ?? []);

    return (
      <BudgetTab
        view={{
          subView: budgetSubView,
          onChangeSubView: setBudgetSubView,
          mode: user.preferences?.budgetViewMode ?? 'essential'
        }}
        context={{
          activeBudget,
          activePeriod,
          summary,
          envelopes,
          variableEnvelopes,
          goals,
          currentUserId: user.id,
          activeBalance: activeBalanceMetrics.activeBalance,
          emergencyFundAmount: emergencyMetrics.totalAmount,
          hasLiquidAssets: emergencyMetrics.liquidAssetsTotal > 0,
          quickTemplates: activeBudget?.quickTemplates ?? []
        }}
        insights={{
          resolvedAnalytics,
          trends: trendsQuery.data?.items ?? [],
          anomalies: anomaliesQuery.data?.anomalies ?? [],
          tags: tagsSummaryQuery.data ?? [],
          weeklyDigest: weeklyHabitQuery.data?.digest ?? null,
          milestones: weeklyHabitQuery.data?.milestones ?? null,
          onDismissAnomaly: activePeriod
            ? async (txId) => {
                try {
                  await dismissTransactionAnomaly(activePeriod.id, txId);
                  void queryClient.invalidateQueries({ queryKey: ['period-anomalies'] });
                } catch {
                  ctx?.showToastMessage(tCommon('genericError'));
                }
              }
            : undefined,
          onSelectTag: modals.setSelectedTag
        }}
        modals={{
          isWhatIfOpen: modals.isWhatIfOpen,
          isWrappedOpen: modals.isWrappedOpen,
          isPredictionsOpen: modals.isPredictionsOpen,
          onOpenWhatIf: () => modals.setIsWhatIfOpen(true),
          onCloseWhatIf: () => modals.setIsWhatIfOpen(false),
          onOpenPredictions: () => modals.setIsPredictionsOpen(true),
          onClosePredictions: () => modals.setIsPredictionsOpen(false),
          onCoverOverspend,
          onOpenWrapped: () => modals.setIsWrappedOpen(true),
          onCloseWrapped: () => modals.setIsWrappedOpen(false),
          onOpenWeeklyDigest: () => modals.setIsWeeklyDigestOpen(true),
          onOpenMonthClosing: activePeriod ? () => modals.setIsClosingWizardOpen(true) : undefined,
          onOpenCsvImport: activePeriod ? () => modals.setIsCsvImportOpen(true) : undefined,
          onOpenCalculator: activeBudget ? () => modals.setCalculatorBudget(activeBudget) : undefined,
          onOpenQuickAdd: () => modals.setIsQuickAddExpenseOpen(true),
          onOpenQuickAddForDate: (dateKey: string) => {
            modals.setQuickAddPrefill({ source: 'shortcut', date: dateKey });
            modals.setIsQuickAddExpenseOpen(true);
          },
          onOpenQuickAddWithAmount: (amount: number) => {
            modals.setQuickAddPrefill({ source: 'shortcut', amount });
            modals.setIsQuickAddExpenseOpen(true);
          },
          onDuplicateCalendarExpense: !activePeriod?.closedAt
            ? (ev) => {
                modals.setQuickAddPrefill({
                  source: 'shortcut',
                  amount: ev.amount,
                  label: ev.label,
                  envelopeId: ev.envelopeId
                });
                modals.setIsQuickAddExpenseOpen(true);
              }
            : undefined
        }}
        actions={{
          isAutoBalancing: actions.isMutating,
          ...exportHandlers,
          onAutoBalanceToEnvelope: actions.handleAutoBalanceToEnvelope,
          onAutoBalanceToGoal: actions.handleAutoBalanceToGoal,
          onNavigateToTab: setActiveTab,
          onSelectEnvelopeForExpense: (envelope) => {
            modals.setSelectedEnvelopeId(envelope.id);
            modals.setExpenseEditorState({ isOpen: true, transaction: null });
          },
          onToggleFixedChargePaid: async (envelope) => {
            actions.handleTogglePaid(envelope);
          },
          onInstantQuickAdd: activePeriod
            ? async (template, envelope) => {
                const res = await mutations.createTransactionMutation.mutateAsync({
                  periodId: activePeriod.id,
                  payload: {
                    type: 'expense',
                    envelopeId: envelope.id,
                    label: template.label,
                    amount: template.defaultAmount ?? 0,
                    date: new Date().toISOString()
                  }
                });
                return { transactionId: res?.transaction?.id };
              }
            : undefined,
          onUndoInstantQuickAdd: activePeriod
            ? async (transactionId) => {
                await mutations.deleteTransactionMutation.mutateAsync({
                  periodId: activePeriod.id,
                  transactionId
                });
              }
            : undefined
        }}
      />
    );
  };

  return (
    <SectionErrorBoundary
      variant="tab"
      resetKey={`${activeTab}-${activePeriod?.id ?? periodLabel}`}
    >
      <Suspense fallback={<TabSkeleton />}>{renderActiveTab()}</Suspense>
    </SectionErrorBoundary>
  );
}

```

---

## `frontend/src/features/app/AuthSplashFallback.tsx`

```tsx
import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  getNextSplashTipIndex,
  getSplashTips,
  saveLastSplashTipIndex,
  SPLASH_CATEGORY_META,
  SPLASH_COPY
} from './splashTips';

const SHOW_DETAILS_DELAY_MS = 1500;
const WAKEUP_STATUS_DELAY_MS = 6000;
const TIP_ROTATION_INTERVAL_MS = 9000;

function EparnioLogoMark() {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      data-testid="eparnio-splash-logo"
      className="h-16 w-16 rounded-2xl shadow-lg shadow-eparnio-violet/20 dark:shadow-black/40"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="512"
          y2="512"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#1D7DFA" />
        </linearGradient>
      </defs>

      <rect width="512" height="512" rx="112" fill={`url(#${gradientId})`} />

      <g>
        <rect x="96" y="156" width="320" height="220" rx="36" fill="#FFFFFF" />
        <path
          d="M114 176L256 278L398 176"
          stroke="#CBD5E1"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className="animate-eparnio-splash-badge">
        <circle cx="384" cy="156" r="54" fill="#22C55E" stroke="#FFFFFF" strokeWidth="10" />
        <path
          d="M360 156L376 172L408 140"
          stroke="#FFFFFF"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function AuthSplashFallback() {
  const { language } = useTranslation();
  const tips = useMemo(() => getSplashTips(language), [language]);
  const copy = SPLASH_COPY[language];

  const [showDetails, setShowDetails] = useState(false);
  const [isWakingUp, setIsWakingUp] = useState(false);
  const [tipIndex, setTipIndex] = useState<number>(() => {
    const initial = getNextSplashTipIndex(tips.length);
    saveLastSplashTipIndex(initial);
    return initial;
  });

  useEffect(() => {
    const detailsTimer = window.setTimeout(() => {
      setShowDetails(true);
    }, SHOW_DETAILS_DELAY_MS);

    const wakeupTimer = window.setTimeout(() => {
      setIsWakingUp(true);
    }, WAKEUP_STATUS_DELAY_MS);

    return () => {
      window.clearTimeout(detailsTimer);
      window.clearTimeout(wakeupTimer);
    };
  }, []);

  const advanceTip = useCallback(() => {
    setTipIndex((prev) => {
      const next = (prev + 1) % tips.length;
      saveLastSplashTipIndex(next);
      return next;
    });
  }, [tips.length]);

  useEffect(() => {
    if (!showDetails) return undefined;
    const intervalId = window.setInterval(advanceTip, TIP_ROTATION_INTERVAL_MS);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [showDetails, advanceTip, tipIndex]);

  const currentTip = tips[tipIndex % tips.length];
  const categoryMeta = SPLASH_CATEGORY_META[currentTip.category];

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={copy.ariaLoading}
      className="flex min-h-dvh flex-col items-center justify-center bg-eparnio-bg px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-50"
    >
      <div className="flex w-full max-w-sm flex-col items-center">
        <EparnioLogoMark />

        <p className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Eparnio
        </p>

        <div
          aria-hidden="true"
          className="mt-3 h-1.5 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
        >
          <div className="animate-eparnio-splash-bar h-full w-1/2 rounded-full bg-gradient-to-r from-eparnio-violet to-eparnio-blue" />
        </div>

        {showDetails && (
          <div className="animate-eparnio-fade-in mt-5 flex w-full flex-col items-center">
            <p
              aria-live="polite"
              className="text-center text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              {isWakingUp ? copy.wakingUp : copy.connecting}
            </p>

            <button
              type="button"
              onClick={advanceTip}
              data-testid="splash-tip-card"
              className="mt-5 w-full rounded-2xl border border-slate-200/80 bg-white/90 p-4 text-left shadow-sm transition-colors hover:border-eparnio-violet/40 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-eparnio-violet/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryMeta.badgeClassName}`}
                >
                  <span aria-hidden="true">{categoryMeta.emoji}</span>
                  <span>{categoryMeta.label[language]}</span>
                </span>
                <span className="tabular-nums text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  {tipIndex + 1}/{tips.length}
                </span>
              </div>

              <p className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {currentTip.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {currentTip.body}
              </p>

              <p className="mt-3 text-[11px] font-medium text-eparnio-violet dark:text-violet-400">
                {copy.tapForNext}
              </p>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/app/EnvelopeDetailContainer.tsx`

```tsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { QuickAddRadialAction } from '../../components/layout/QuickAddButton';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import type { NavBadgesMap } from '../../utils/navBadges';
import { useTranslation } from '../../i18n';
import {
  fetchEnvelopeHistory,
  fetchEnvelopePaceComparison,
  transferEnvelopeBudget,
  type UpdateEnvelopePayload
} from '../../services/envelope.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  TransactionItem
} from '../../types/budget.types';

const EnvelopeDetailPage = lazy(() =>
  import('../transactions/EnvelopeDetailPage').then((m) => ({
    default: m.EnvelopeDetailPage
  }))
);

export interface EnvelopeDetailContainerProps {
  selectedEnvelope: EnvelopeItem;
  variableEnvelopes: EnvelopeItem[];
  envelopeTransactions: TransactionItem[];
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  currentUserId: string;
  isLoadingTransactions: boolean;
  isMutating: boolean;
  onBack: () => void;
  onAddExpense: () => void;
  onEditExpense: (tx: TransactionItem) => void;
  onDuplicateExpense?: (tx: TransactionItem) => Promise<void>;
  onDeleteExpense: (transactionId: string) => Promise<void>;
  onEditEnvelope: (envelope: EnvelopeItem) => void;
  onUpdateEnvelope: (params: {
    periodId: string;
    envelopeId: string;
    payload: UpdateEnvelopePayload;
  }) => Promise<unknown>;
  onDeleteEnvelopeById: (envelopeId: string) => Promise<void>;
  onEnvelopeDeleted: () => void;
  onTransferToSavings?: (envelope: EnvelopeItem) => void;
  onCoverFromSavings?: (envelope: EnvelopeItem, deficit: number) => void;
  showToastMessage: (message: string) => void;
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
  navBadges?: NavBadgesMap;
  fabRadialActions?: QuickAddRadialAction[];
}

/**
 * Container encapsulant la vue détail d'une enveloppe variable (transactions, rééquilibrage et dépassement).
 */
export function EnvelopeDetailContainer({
  selectedEnvelope,
  variableEnvelopes,
  envelopeTransactions,
  activeBudget,
  activePeriod,
  currentUserId,
  isLoadingTransactions,
  isMutating,
  onBack,
  onAddExpense,
  onEditExpense,
  onDuplicateExpense,
  onDeleteExpense,
  onEditEnvelope,
  onUpdateEnvelope,
  onDeleteEnvelopeById,
  onEnvelopeDeleted,
  onTransferToSavings,
  onCoverFromSavings,
  showToastMessage,
  activeTab,
  onTabChange,
  navBadges,
  fabRadialActions
}: EnvelopeDetailContainerProps) {
  const { t: tCommon } = useTranslation('common');
  const { t: tTransactions } = useTranslation('transactionsDomain');
  const queryClient = useQueryClient();
  const [historyMonths, setHistoryMonths] = useState<6 | 12>(6);

  const paceComparisonQuery = useQuery({
    queryKey: [
      'envelope-pace',
      activePeriod?.id,
      selectedEnvelope.id,
      selectedEnvelope.spentOrPaidAmount
    ],
    queryFn: () => fetchEnvelopePaceComparison(activePeriod!.id, selectedEnvelope.id),
    enabled: Boolean(activePeriod?.id && selectedEnvelope.id),
    staleTime: 60_000
  });

  const historyQuery = useQuery({
    queryKey: [
      'envelope-history',
      activePeriod?.id,
      selectedEnvelope.id,
      historyMonths,
      selectedEnvelope.spentOrPaidAmount
    ],
    queryFn: () => fetchEnvelopeHistory(activePeriod!.id, selectedEnvelope.id, historyMonths),
    enabled: Boolean(activePeriod?.id && selectedEnvelope.id),
    staleTime: 60_000
  });

  const handleDuplicateExpense =
    onDuplicateExpense && !activePeriod?.closedAt
      ? async (tx: TransactionItem) => {
          await onDuplicateExpense(tx);
          showToastMessage(tTransactions('transactionDuplicatedToast'));
        }
      : undefined;

  return (
    <Suspense fallback={<TabSkeleton />}>
      <EnvelopeDetailPage
        envelope={selectedEnvelope}
        allEnvelopes={variableEnvelopes}
        transactions={envelopeTransactions}
        paceComparison={paceComparisonQuery.data ?? null}
        history={historyQuery.data ?? null}
        historyMonths={historyMonths}
        onChangeHistoryMonths={setHistoryMonths}
        members={activeBudget?.members ?? []}
        currentUserId={currentUserId}
        isSharedBudget={activeBudget?.type === 'shared'}
        isLoadingTransactions={isLoadingTransactions}
        isRebalancing={isMutating}
        isDeletingEnvelope={isMutating}
        isDuplicatingTransaction={isMutating}
        onBack={onBack}
        onAddExpense={onAddExpense}
        onEditExpense={onEditExpense}
        onDuplicateExpense={handleDuplicateExpense}
        onDeleteExpense={onDeleteExpense}
        onEditEnvelope={onEditEnvelope}
        onRebalanceEnvelope={async (sourceId, targetId, amount) => {
          const source = variableEnvelopes.find((item) => item.id === sourceId);
          const target = variableEnvelopes.find((item) => item.id === targetId);
          if (!source || !target || !activePeriod) return;
          await onUpdateEnvelope({
            periodId: activePeriod.id,
            envelopeId: source.id,
            payload: { allocatedAmount: Number((source.allocatedAmount - amount).toFixed(2)) }
          });
          await onUpdateEnvelope({
            periodId: activePeriod.id,
            envelopeId: target.id,
            payload: { allocatedAmount: Number((target.allocatedAmount + amount).toFixed(2)) }
          });
        }}
        onCoverOverspend={async (transfers) => {
          if (!activePeriod) return;
          const res = await transferEnvelopeBudget(activePeriod.id, {
            targetEnvelopeId: selectedEnvelope.id,
            transfers
          });
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
            queryClient.invalidateQueries({ queryKey: ['period'] }),
            queryClient.invalidateQueries({ queryKey: ['analytics'] })
          ]);
          showToastMessage(
            tCommon('toasts.overspendCovered', {
              amount: res.totalTransferred.toFixed(2).replace('.', ','),
              icon: selectedEnvelope.icon,
              name: selectedEnvelope.name
            })
          );
        }}
        onTransferToSavings={onTransferToSavings}
        onCoverFromSavings={onCoverFromSavings}
        activeTab={activeTab}
        onTabChange={onTabChange}
        navBadges={navBadges}
        fabRadialActions={fabRadialActions}
        onDeleteEnvelope={async (envelopeId) => {
          await onDeleteEnvelopeById(envelopeId);
          onEnvelopeDeleted();
        }}
      />
    </Suspense>
  );
}

```

---

## `frontend/src/features/app/EnvelopeSavingsTransferHost.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useState } from 'react';
import { useTranslation } from '../../i18n';
import { transferEnvelopeSavings } from '../../services/envelopeSavingsTransfer.service';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../../types/budget.types';

const EnvelopeSavingsTransferSheet = lazy(() =>
  import('../budget/EnvelopeSavingsTransferSheet').then((m) => ({
    default: m.EnvelopeSavingsTransferSheet
  }))
);

export interface EnvelopeSavingsTransferHostProps {
  isOpen: boolean;
  direction: 'envelope_to_savings' | 'savings_to_envelope';
  envelopeId?: string | null;
  amount?: number | null;
  activePeriod: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  onClose: () => void;
  showToastMessage: (message: string) => void;
}

/**
 * Hôte lazy du tiroir de transfert Enveloppe ↔ Épargne avec invalidation des caches.
 */
export function EnvelopeSavingsTransferHost({
  isOpen,
  direction,
  envelopeId,
  amount,
  activePeriod,
  envelopes,
  goals,
  onClose,
  showToastMessage
}: EnvelopeSavingsTransferHostProps) {
  const queryClient = useQueryClient();
  const { t: tCommon } = useTranslation('common');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  return (
    <Suspense fallback={null}>
      <EnvelopeSavingsTransferSheet
        isOpen={isOpen}
        onClose={onClose}
        envelopes={envelopes}
        goals={goals}
        initialDirection={direction}
        initialEnvelopeId={envelopeId}
        initialAmount={amount}
        isSubmitting={isSubmitting}
        onSubmit={async (payload) => {
          if (!activePeriod) return;
          setIsSubmitting(true);
          try {
            await transferEnvelopeSavings(activePeriod.id, payload);
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: ['period'] }),
              queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
              queryClient.invalidateQueries({ queryKey: ['goals'] }),
              queryClient.invalidateQueries({ queryKey: ['analytics'] }),
              queryClient.invalidateQueries({ queryKey: ['net-worth'] })
            ]);
            onClose();
            showToastMessage(tCommon('envelopeSavingsTransfer.successToast'));
          } catch {
            showToastMessage(tCommon('genericError'));
          } finally {
            setIsSubmitting(false);
          }
        }}
      />
    </Suspense>
  );
}

```

---

## `frontend/src/features/app/SavingsModalsHost.tsx`

```tsx
import { lazy, type ComponentProps } from 'react';
import type {
  GoalContributionState,
  GoalFormState,
  GoalWithdrawalState
} from '../../hooks/useAppModals';
import { useDelayedUnmount } from '../../hooks/useDelayedUnmount';
import type { BudgetSpace } from '../../types/budget.types';
import type { GoalContributionSheet as GoalContributionSheetType } from '../savings/GoalContributionSheet';
import type { GoalFormSheet as GoalFormSheetType } from '../savings/GoalFormSheet';
import type { GoalWithdrawalSheet as GoalWithdrawalSheetType } from '../savings/GoalWithdrawalSheet';

const GoalFormSheet = lazy(() =>
  import('../savings/GoalFormSheet').then((m) => ({ default: m.GoalFormSheet }))
);
const GoalContributionSheet = lazy(() =>
  import('../savings/GoalContributionSheet').then((m) => ({
    default: m.GoalContributionSheet
  }))
);
const GoalWithdrawalSheet = lazy(() =>
  import('../savings/GoalWithdrawalSheet').then((m) => ({
    default: m.GoalWithdrawalSheet
  }))
);

export interface SavingsModalsHostProps {
  activeBudget: BudgetSpace | null;
  currentUserId: string;
  defaultEntryDate: string;
  remainingToAllocate: number;
  isMutating: boolean;

  goalFormState: GoalFormState;
  onCloseGoalForm: () => void;
  onSaveGoal: ComponentProps<typeof GoalFormSheetType>['onSubmit'];
  onDeleteGoal: (goalId: string) => Promise<void>;

  contributionState: GoalContributionState;
  onCloseContribution: () => void;
  onSaveContribution: ComponentProps<typeof GoalContributionSheetType>['onSubmit'];
  onDeleteEnvelopeById: (envelopeId: string) => Promise<void>;

  withdrawalState: GoalWithdrawalState;
  onCloseWithdrawal: () => void;
  onSaveWithdrawal: ComponentProps<typeof GoalWithdrawalSheetType>['onSubmit'];
  onDeleteWithdrawal: (goalId: string, withdrawalId: string) => Promise<void>;
}

export function SavingsModalsHost({
  activeBudget,
  currentUserId,
  defaultEntryDate,
  remainingToAllocate,
  isMutating,
  goalFormState,
  onCloseGoalForm,
  onSaveGoal,
  onDeleteGoal,
  contributionState,
  onCloseContribution,
  onSaveContribution,
  onDeleteEnvelopeById,
  withdrawalState,
  onCloseWithdrawal,
  onSaveWithdrawal,
  onDeleteWithdrawal
}: SavingsModalsHostProps) {
  const mountGoalForm = useDelayedUnmount(goalFormState.isOpen);
  const mountContribution = useDelayedUnmount(
    contributionState.isOpen && Boolean(contributionState.goal)
  );
  const mountWithdrawal = useDelayedUnmount(
    withdrawalState.isOpen && Boolean(withdrawalState.goal)
  );

  return (
    <>
      {mountGoalForm ? (
        <GoalFormSheet
          isOpen={goalFormState.isOpen}
          onClose={onCloseGoalForm}
          budgetId={activeBudget?.id}
          initialGoal={goalFormState.goal}
          isSubmitting={isMutating}
          onSubmit={onSaveGoal}
          onDelete={goalFormState.goal ? onDeleteGoal : undefined}
        />
      ) : null}

      {mountContribution ? (
        <GoalContributionSheet
          isOpen={contributionState.isOpen && Boolean(contributionState.goal)}
          onClose={onCloseContribution}
          goal={contributionState.goal}
          currentRemainingToAllocate={remainingToAllocate}
          defaultDate={defaultEntryDate}
          initialContribution={contributionState.envelope}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          onSubmit={onSaveContribution}
          onDelete={contributionState.envelope ? onDeleteEnvelopeById : undefined}
        />
      ) : null}

      {mountWithdrawal ? (
        <GoalWithdrawalSheet
          isOpen={withdrawalState.isOpen && Boolean(withdrawalState.goal)}
          onClose={onCloseWithdrawal}
          goal={withdrawalState.goal}
          defaultDate={defaultEntryDate}
          initialWithdrawal={withdrawalState.withdrawal}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          onSubmit={onSaveWithdrawal}
          onDelete={
            withdrawalState.withdrawal && withdrawalState.goal
              ? (withdrawalId) => onDeleteWithdrawal(withdrawalState.goal!.id, withdrawalId)
              : undefined
          }
        />
      ) : null}
    </>
  );
}

```

---

## `frontend/src/features/app/TransactionModalsHost.tsx`

```tsx
import type { ComponentProps } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { lazy } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type {
  EnvelopeEditorState,
  ExpenseEditorState,
  QuickAddCaptureMode
} from '../../hooks/useAppModals';
import { useDelayedUnmount } from '../../hooks/useDelayedUnmount';
import { createQuickTemplate, deleteQuickTemplate } from '../../services/budget.service';
import { transferEnvelopeBudget } from '../../services/envelope.service';
import type { GlobalSearchItem } from '../../services/search.service';
import {
  createTransaction,
  splitTransaction,
  type EnvelopeAnomalyThreshold,
  type TransactionSuggestion
} from '../../services/transaction.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem
} from '../../types/budget.types';
import type { QuickAddPrefill } from '../../utils/quickAddDeepLink';
import type { QuickPaletteAction } from '../budget/search/quickActions';
import type { CreationFormModal as CreationFormModalType } from '../budget/CreationFormModal';
import type { AddExpensePayload } from '../transactions/AddExpenseSheet';

const CreationFormModal = lazy(() =>
  import('../budget/CreationFormModal').then((m) => ({
    default: m.CreationFormModal
  }))
);
const AddExpenseSheet = lazy(() =>
  import('../transactions/AddExpenseSheet').then((m) => ({
    default: m.AddExpenseSheet
  }))
);
const CoverOverspendSheet = lazy(() =>
  import('../budget/CoverOverspendSheet').then((m) => ({
    default: m.CoverOverspendSheet
  }))
);
const TagDetailModal = lazy(() =>
  import('../analytics/TagDetailModal').then((m) => ({ default: m.TagDetailModal }))
);
const CsvImportSheet = lazy(() =>
  import('../transactions/CsvImportSheet').then((m) => ({ default: m.CsvImportSheet }))
);
const GlobalSearchModal = lazy(() =>
  import('../budget/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

export interface TransactionModalsHostProps {
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  currentUserId: string;
  budgetViewMode: 'essential' | 'advanced';
  defaultEntryDate: string;
  remainingToAllocate: number;
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  selectedEnvelope: EnvelopeItem | null;
  suggestions: TransactionSuggestion[];
  anomalyThresholds: Record<string, EnvelopeAnomalyThreshold>;
  isMutating: boolean;

  editorState: EnvelopeEditorState;
  onCloseEditor: () => void;
  onSaveEnvelope: ComponentProps<typeof CreationFormModalType>['onSubmit'];
  onDeleteEnvelopeById: (envelopeId: string) => Promise<void>;

  expenseEditorState: ExpenseEditorState;
  onCloseExpenseEditor: () => void;
  onSaveExpense: (payload: AddExpensePayload) => Promise<void>;
  onDeleteExpense: (transactionId: string) => Promise<void>;

  coverTargetEnvelope: EnvelopeItem | null;
  onCloseCoverOverspend: () => void;

  isCsvImportOpen: boolean;
  onCloseCsvImport: () => void;

  isQuickAddExpenseOpen: boolean;
  quickAddPrefill: QuickAddPrefill | null;
  quickAddCaptureMode?: QuickAddCaptureMode | null;
  onCloseQuickAddExpense: () => void;

  selectedTag: string | null;
  onCloseTagDetail: () => void;

  isSearchOpen: boolean;
  onCloseSearch: () => void;
  onSelectSearchResult: (item: GlobalSearchItem) => void;
  onDuplicateSearchResult?: (item: GlobalSearchItem) => void;
  searchQuickActions?: QuickPaletteAction[];

  showToastMessage: (message: string) => void;
  setActiveTab?: (tab: TabId) => void;
}

export function TransactionModalsHost({
  activeBudget,
  activePeriod,
  currentUserId,
  budgetViewMode,
  defaultEntryDate,
  remainingToAllocate,
  envelopes,
  variableEnvelopes,
  selectedEnvelope,
  suggestions,
  anomalyThresholds,
  isMutating,
  editorState,
  onCloseEditor,
  onSaveEnvelope,
  onDeleteEnvelopeById,
  expenseEditorState,
  onCloseExpenseEditor,
  onSaveExpense,
  onDeleteExpense,
  coverTargetEnvelope,
  onCloseCoverOverspend,
  isCsvImportOpen,
  onCloseCsvImport,
  isQuickAddExpenseOpen,
  quickAddPrefill,
  quickAddCaptureMode = null,
  onCloseQuickAddExpense,
  selectedTag,
  onCloseTagDetail,
  isSearchOpen,
  onCloseSearch,
  onSelectSearchResult,
  onDuplicateSearchResult,
  searchQuickActions,
  showToastMessage
}: TransactionModalsHostProps) {
  const queryClient = useQueryClient();

  const mountEditor = useDelayedUnmount(editorState.isOpen);
  const mountExpenseEditor = useDelayedUnmount(expenseEditorState.isOpen && Boolean(selectedEnvelope));
  const mountCoverOverspend = useDelayedUnmount(Boolean(coverTargetEnvelope));
  const mountCsvImport = useDelayedUnmount(Boolean(activePeriod) && isCsvImportOpen);
  const mountQuickAdd = useDelayedUnmount(Boolean(activePeriod) && isQuickAddExpenseOpen);

  const handleSaveQuickTemplate = activeBudget
    ? async (payload: Parameters<typeof createQuickTemplate>[1]) => {
        await createQuickTemplate(activeBudget.id, payload);
        void queryClient.invalidateQueries({ queryKey: ['budgets'] });
      }
    : undefined;

  const handleDeleteQuickTemplate = activeBudget
    ? async (templateId: string) => {
        await deleteQuickTemplate(activeBudget.id, templateId);
        void queryClient.invalidateQueries({ queryKey: ['budgets'] });
      }
    : undefined;

  const handleSplitSubmit =
    budgetViewMode === 'advanced' && activePeriod
      ? async (payload: Parameters<typeof splitTransaction>[1]) => {
          await splitTransaction(activePeriod.id, payload);
          void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
          void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
          void queryClient.invalidateQueries({ queryKey: ['transactions'] });
          void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
        }
      : undefined;

  return (
    <>
      {mountEditor ? (
        <CreationFormModal
          isOpen={editorState.isOpen}
          onClose={onCloseEditor}
          pillar={editorState.pillar}
          currentRemainingToAllocate={remainingToAllocate}
          defaultDate={defaultEntryDate}
          initialItem={editorState.item}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          showRolloverOption={budgetViewMode === 'advanced'}
          onSubmit={onSaveEnvelope}
          onDelete={editorState.item ? onDeleteEnvelopeById : undefined}
        />
      ) : null}

      {mountExpenseEditor ? (
        <AddExpenseSheet
          isOpen={expenseEditorState.isOpen && Boolean(selectedEnvelope)}
          suggestions={suggestions}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          quickTemplates={activeBudget?.quickTemplates ?? []}
          anomalyThresholds={anomalyThresholds}
          onSplitSubmit={handleSplitSubmit}
          onSaveQuickTemplate={handleSaveQuickTemplate}
          onDeleteQuickTemplate={handleDeleteQuickTemplate}
          onClose={onCloseExpenseEditor}
          envelope={selectedEnvelope}
          defaultDate={defaultEntryDate}
          initialTransaction={expenseEditorState.transaction}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          isSharedBudget={activeBudget?.type === 'shared'}
          isSubmitting={isMutating}
          onSubmit={onSaveExpense}
          onDelete={expenseEditorState.transaction ? onDeleteExpense : undefined}
        />
      ) : null}

      {mountCoverOverspend ? (
        <CoverOverspendSheet
          isOpen={Boolean(coverTargetEnvelope)}
          onClose={onCloseCoverOverspend}
          targetEnvelope={coverTargetEnvelope}
          allEnvelopes={variableEnvelopes}
          isSubmitting={isMutating}
          onConfirmTransfer={async (transfers) => {
            if (!activePeriod || !coverTargetEnvelope) return;
            const res = await transferEnvelopeBudget(activePeriod.id, {
              targetEnvelopeId: coverTargetEnvelope.id,
              transfers
            });
            await Promise.all([
              queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
              queryClient.invalidateQueries({ queryKey: ['period'] }),
              queryClient.invalidateQueries({ queryKey: ['analytics'] })
            ]);
            showToastMessage(
              `Dépassement comblé : +${res.totalTransferred.toFixed(2).replace('.', ',')} € transférés vers ${coverTargetEnvelope.icon} ${coverTargetEnvelope.name}`
            );
          }}
        />
      ) : null}

      {activePeriod && mountCsvImport ? (
        <CsvImportSheet
          isOpen={isCsvImportOpen}
          onClose={onCloseCsvImport}
          periodId={activePeriod.id}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          existingTransactions={[]}
          onImported={() => {
            void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
            void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
            void queryClient.invalidateQueries({ queryKey: ['transactions'] });
          }}
        />
      ) : null}

      {activePeriod && mountQuickAdd ? (
        <AddExpenseSheet
          isOpen={isQuickAddExpenseOpen}
          initialPrefill={quickAddPrefill}
          initialCaptureMode={quickAddCaptureMode}
          defaultDate={defaultEntryDate}
          onClose={onCloseQuickAddExpense}
          envelopes={envelopes.filter((env) => env.pillar === 'variable_envelope')}
          isSharedBudget={activeBudget?.type === 'shared'}
          members={activeBudget?.members ?? []}
          currentUserId={currentUserId}
          quickTemplates={activeBudget?.quickTemplates ?? []}
          suggestions={suggestions}
          anomalyThresholds={anomalyThresholds}
          onSaveQuickTemplate={handleSaveQuickTemplate}
          onDeleteQuickTemplate={handleDeleteQuickTemplate}
          onSplitSubmit={handleSplitSubmit}
          onSubmit={async (payload) => {
            await createTransaction(activePeriod.id, payload);
            void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
            void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
            void queryClient.invalidateQueries({ queryKey: ['transactions'] });
            void queryClient.invalidateQueries({ queryKey: ['transaction-suggestions'] });
          }}
        />
      ) : null}

      {activeBudget && Boolean(selectedTag) ? (
        <TagDetailModal
          isOpen={Boolean(selectedTag)}
          budgetId={activeBudget.id}
          tag={selectedTag}
          onClose={onCloseTagDetail}
        />
      ) : null}

      {activeBudget && isSearchOpen ? (
        <GlobalSearchModal
          isOpen={isSearchOpen}
          budgetId={activeBudget.id}
          isSharedBudget={activeBudget.type === 'shared'}
          members={activeBudget.members}
          quickActions={searchQuickActions}
          onClose={onCloseSearch}
          onSelectResult={onSelectSearchResult}
          onDuplicateResult={onDuplicateSearchResult}
        />
      ) : null}
    </>
  );
}

```

---

## `frontend/src/features/app/WorkspaceModalsHost.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { lazy, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { BudgetSwitcherOverlay as BudgetSwitcherOverlayType } from '../../components/layout/BudgetSwitcher';
import type { BudgetSettingsModalState } from '../../hooks/useAppModals';
import { useDelayedUnmount } from '../../hooks/useDelayedUnmount';
import { updateEnvelope } from '../../services/envelope.service';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import type { WeeklyDigestSheet as WeeklyDigestSheetType } from '../analytics/WeeklyDigestSheet';
import type { BudgetSettingsSheet as BudgetSettingsSheetType } from '../budget/BudgetSettingsSheet';
import type { MonthClosingWizard as MonthClosingWizardType } from '../budget/MonthClosingWizard';
import type { ActivityFeedSheet as ActivityFeedSheetType } from '../shared-budget/ActivityFeedSheet';

const BudgetSwitcherOverlay = lazy(() =>
  import('../../components/layout/BudgetSwitcher').then((m) => ({
    default: m.BudgetSwitcherOverlay
  }))
);
const ProfileSheet = lazy(() =>
  import('../auth/ProfileSheet').then((m) => ({ default: m.ProfileSheet }))
);
const BudgetSettingsSheet = lazy(() =>
  import('../budget/BudgetSettingsSheet').then((m) => ({ default: m.BudgetSettingsSheet }))
);
const WeeklyDigestSheet = lazy(() =>
  import('../analytics/WeeklyDigestSheet').then((m) => ({
    default: m.WeeklyDigestSheet
  }))
);
const ActivityFeedSheet = lazy(() =>
  import('../shared-budget/ActivityFeedSheet').then((m) => ({
    default: m.ActivityFeedSheet
  }))
);
const MonthClosingWizard = lazy(() =>
  import('../budget/MonthClosingWizard').then((m) => ({ default: m.MonthClosingWizard }))
);
const ContributionCalculatorSheet = lazy(() =>
  import('../shared-budget/ContributionCalculatorSheet').then((m) => ({
    default: m.ContributionCalculatorSheet
  }))
);
const InvitePartnerSheet = lazy(() =>
  import('../shared-budget/InvitePartnerSheet').then((m) => ({
    default: m.InvitePartnerSheet
  }))
);

export interface WorkspaceModalsHostProps {
  budgets: BudgetSpace[];
  activeBudget: BudgetSpace | null;
  activeBudgetId: string | null;
  activePeriod: BudgetPeriod | null;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  currentUserId: string;
  budgetViewMode: 'essential' | 'advanced';
  isPrivacyMode: boolean;
  onTogglePrivacyMode: () => void;

  isProfileOpen: boolean;
  onCloseProfile: () => void;

  isWeeklyDigestOpen: boolean;
  weeklyDigest: ComponentProps<typeof WeeklyDigestSheetType>['digest'];
  onCloseWeeklyDigest: () => void;
  onSelectEnvelopeFromDigest: (envelopeId: string) => void;

  isActivityOpen: boolean;
  activityItems: ComponentProps<typeof ActivityFeedSheetType>['items'];
  isLoadingActivity: boolean;
  hasMoreActivity: boolean;
  isLoadingMoreActivity: boolean;
  onCloseActivity: () => void;
  onLoadMoreActivity: () => void;

  isSwitcherOpen: boolean;
  onCloseSwitcher: () => void;
  onSelectBudget: (id: string) => void;
  onOpenBudgetSettings: (budget: BudgetSpace) => void;
  onCreateNewBudget: () => void;
  onJoinBudgetFromSwitcher: () => void;
  onGenerateInvite: ComponentProps<typeof BudgetSwitcherOverlayType>['onGenerateInvite'];

  settingsState: BudgetSettingsModalState;
  settingsTargetAnalytics: ComponentProps<typeof BudgetSettingsSheetType>['activeAnalytics'];
  onCloseSettings: () => void;
  onBudgetCreated: (created: BudgetSpace) => void;
  onBudgetDeleted: (deletedId: string) => void;
  onOpenCalculator: (targetBudget: BudgetSpace) => void;

  isJoinOpen: boolean;
  joinInitialCode: string;
  onCloseJoinSheet: () => void;
  onJoinedBudget: (joinedBudget: BudgetSpace) => void;

  calculatorBudget: BudgetSpace | null;
  calculatorTargetAmount: number;
  onCloseCalculator: () => void;

  isClosingWizardOpen: boolean;
  isClosingSubmitting: boolean;
  onCloseClosingWizard: () => void;
  onConfirmClosePeriod: ComponentProps<typeof MonthClosingWizardType>['onConfirmClose'];

  showToastMessage: (message: string) => void;
  setActiveTab?: (tab: TabId) => void;
}

export function WorkspaceModalsHost({
  budgets,
  activeBudget,
  activePeriod,
  envelopes,
  goals,
  currentUserId,
  budgetViewMode,
  isPrivacyMode,
  onTogglePrivacyMode,
  isProfileOpen,
  onCloseProfile,
  isWeeklyDigestOpen,
  weeklyDigest,
  onCloseWeeklyDigest,
  onSelectEnvelopeFromDigest,
  isActivityOpen,
  activityItems,
  isLoadingActivity,
  hasMoreActivity,
  isLoadingMoreActivity,
  onCloseActivity,
  onLoadMoreActivity,
  isSwitcherOpen,
  onCloseSwitcher,
  onSelectBudget,
  onOpenBudgetSettings,
  onCreateNewBudget,
  onJoinBudgetFromSwitcher,
  onGenerateInvite,
  settingsState,
  settingsTargetAnalytics,
  onCloseSettings,
  onBudgetCreated,
  onBudgetDeleted,
  onOpenCalculator,
  isJoinOpen,
  joinInitialCode,
  onCloseJoinSheet,
  onJoinedBudget,
  calculatorBudget,
  calculatorTargetAmount,
  onCloseCalculator,
  isClosingWizardOpen,
  isClosingSubmitting,
  onCloseClosingWizard,
  onConfirmClosePeriod,
  showToastMessage
}: WorkspaceModalsHostProps) {
  const queryClient = useQueryClient();

  const mountProfile = useDelayedUnmount(isProfileOpen);
  const mountWeeklyDigest = useDelayedUnmount(isWeeklyDigestOpen);
  const mountActivity = useDelayedUnmount(isActivityOpen);
  const mountSettings = useDelayedUnmount(settingsState.isOpen);
  const mountJoin = useDelayedUnmount(isJoinOpen);
  const mountCalculator = useDelayedUnmount(Boolean(calculatorBudget));
  const mountClosingWizard = useDelayedUnmount(isClosingWizardOpen);

  return (
    <>
      {mountProfile ? (
        <ProfileSheet
          isOpen={isProfileOpen}
          onClose={onCloseProfile}
          isPrivacyMode={isPrivacyMode}
          onTogglePrivacyMode={onTogglePrivacyMode}
          onProfileSaved={() => showToastMessage('Modification du profil enregistrée !')}
        />
      ) : null}

      {mountWeeklyDigest ? (
        <WeeklyDigestSheet
          isOpen={isWeeklyDigestOpen}
          onClose={onCloseWeeklyDigest}
          digest={weeklyDigest}
          onMarkFixedChargePaid={async (periodId, envelopeId) => {
            await updateEnvelope(periodId, envelopeId, { isPaid: true });
            void queryClient.invalidateQueries({ queryKey: ['envelopes'] });
            void queryClient.invalidateQueries({ queryKey: ['period-summary'] });
            void queryClient.invalidateQueries({ queryKey: ['weekly-habit'] });
          }}
          onSelectEnvelope={onSelectEnvelopeFromDigest}
        />
      ) : null}

      {mountActivity ? (
        <ActivityFeedSheet
          isOpen={isActivityOpen}
          onClose={onCloseActivity}
          items={activityItems}
          isLoading={isLoadingActivity}
          hasMore={hasMoreActivity}
          isLoadingMore={isLoadingMoreActivity}
          onLoadMore={onLoadMoreActivity}
        />
      ) : null}

      {isSwitcherOpen ? (
        <BudgetSwitcherOverlay
          isOpen={isSwitcherOpen}
          budgets={budgets}
          activeBudgetId={activeBudget?.id ?? null}
          onClose={onCloseSwitcher}
          onSelectBudget={onSelectBudget}
          onOpenSettings={onOpenBudgetSettings}
          onCreateNewBudget={onCreateNewBudget}
          onJoinBudget={onJoinBudgetFromSwitcher}
          onGenerateInvite={onGenerateInvite}
        />
      ) : null}

      {mountSettings ? (
        <BudgetSettingsSheet
          isOpen={settingsState.isOpen}
          onClose={onCloseSettings}
          budget={settingsState.budget}
          initialMode={settingsState.mode}
          canDelete={budgets.length > 1}
          currentUserId={currentUserId}
          activePeriod={settingsState.budget?.id === activeBudget?.id ? activePeriod : null}
          activeAnalytics={settingsTargetAnalytics}
          activeEnvelopes={settingsState.budget?.id === activeBudget?.id ? envelopes : []}
          activeGoals={settingsState.budget?.id === activeBudget?.id ? goals : []}
          onBudgetCreated={onBudgetCreated}
          onBudgetDeleted={onBudgetDeleted}
          onOpenCalculator={onOpenCalculator}
          budgetViewMode={budgetViewMode}
        />
      ) : null}

      {mountJoin ? (
        <InvitePartnerSheet
          isOpen={isJoinOpen}
          initialCode={joinInitialCode}
          onClose={onCloseJoinSheet}
          onJoined={onJoinedBudget}
        />
      ) : null}

      {mountCalculator ? (
        <ContributionCalculatorSheet
          isOpen={Boolean(calculatorBudget)}
          budget={calculatorBudget}
          periodId={calculatorBudget?.id === activeBudget?.id ? activePeriod?.id : undefined}
          defaultTargetAmount={calculatorTargetAmount}
          currentUserId={currentUserId}
          onClose={onCloseCalculator}
        />
      ) : null}

      {mountClosingWizard ? (
        <MonthClosingWizard
          isOpen={isClosingWizardOpen}
          onClose={onCloseClosingWizard}
          period={activePeriod}
          envelopes={envelopes}
          goals={goals}
          isSubmitting={isClosingSubmitting}
          onConfirmClose={onConfirmClosePeriod}
        />
      ) : null}
    </>
  );
}

```

---

## `frontend/src/features/app/splashTips.ts`

```ts
import type { LanguageCode } from '../../types/budget.types';

export type SplashTipCategory =
  | 'method'
  | 'productivity'
  | 'automation'
  | 'sharing'
  | 'comfort'
  | 'security';

export interface SplashTip {
  id: string;
  category: SplashTipCategory;
  title: string;
  body: string;
}

export interface SplashTipCategoryMeta {
  emoji: string;
  label: Record<LanguageCode, string>;
  badgeClassName: string;
}

export const LAST_SPLASH_TIP_STORAGE_KEY = 'eparnio:lastSplashTipIndex';

export const SPLASH_CATEGORY_META: Record<SplashTipCategory, SplashTipCategoryMeta> = {
  method: {
    emoji: '🎯',
    label: { fr: 'Méthode & Pilotage', en: 'Method & Insights' },
    badgeClassName:
      'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300'
  },
  productivity: {
    emoji: '⚡',
    label: { fr: 'Saisie rapide', en: 'Quick Entry' },
    badgeClassName: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
  },
  automation: {
    emoji: '🔄',
    label: { fr: 'Automatisation', en: 'Automation' },
    badgeClassName:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
  },
  sharing: {
    emoji: '👥',
    label: { fr: 'Partage & Mobilité', en: 'Sharing & Mobility' },
    badgeClassName: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
  },
  comfort: {
    emoji: '✨',
    label: { fr: 'Confort & Gestes', en: 'Comfort & Gestures' },
    badgeClassName: 'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300'
  },
  security: {
    emoji: '🔐',
    label: { fr: 'Sécurité & Données', en: 'Security & Data' },
    badgeClassName: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
  }
};

export const SPLASH_COPY: Record<
  LanguageCode,
  {
    connecting: string;
    wakingUp: string;
    tapForNext: string;
    ariaLoading: string;
  }
> = {
  fr: {
    connecting: 'Connexion à votre espace…',
    wakingUp: 'Le serveur se réveille, encore quelques secondes…',
    tapForNext: 'Toucher pour une autre astuce',
    ariaLoading: 'Chargement de votre espace Eparnio'
  },
  en: {
    connecting: 'Connecting to your workspace…',
    wakingUp: 'Waking up the server, just a few more seconds…',
    tapForNext: 'Tap for another tip',
    ariaLoading: 'Loading your Eparnio workspace'
  }
};

const SPLASH_TIPS_FR: SplashTip[] = [
  {
    id: 'zero-based',
    category: 'method',
    title: 'Budget Base Zéro',
    body: 'Attribuez chaque euro de vos revenus (charges, enveloppes ou épargne) jusqu’à 0 € restant : chaque euro a une mission.'
  },
  {
    id: 'unified-dashboard',
    category: 'method',
    title: 'Tableau de bord Budget unifié',
    body: 'Dans l’onglet Budget, touchez vos 3 cartes clés pour explorer en détail (50/30/20, Burn Rate, Tendances) ou dépliez les analyses.'
  },
  {
    id: 'month-closing',
    category: 'method',
    title: 'Clôture de fin de mois',
    body: 'À la fin du cycle, clôturez votre mois en mode Stories pour faire le bilan et verrouiller la période (rouvrable en 1 tap).'
  },
  {
    id: 'annual-wrapped',
    category: 'method',
    title: 'Bilan annuel (Wrapped)',
    body: 'Retrouvez votre rétrospective et votre extraction annuelle dans Outils & Bilans pour visualiser toute votre année en un coup d’œil.'
  },
  {
    id: 'what-if-simulator',
    category: 'method',
    title: 'Simulateur « Et si… ? »',
    body: 'Testez l’impact d’un nouvel achat, d’une hausse de salaire ou d’une nouvelle charge avant de modifier votre vrai budget.'
  },
  {
    id: 'predictions-calibration',
    category: 'method',
    title: 'Prédictions & Calibrage',
    body: 'Dans Outils & Bilans, anticipez votre atterrissage de fin de mois, calibrez vos plafonds Base Zéro et repérez vos récurrences cachées.'
  },
  {
    id: 'bank-check',
    category: 'method',
    title: 'Pointage bancaire (✓)',
    body: 'Pointez vos opérations déjà passées en banque ou utilisez le rapprochement bancaire guidé pour vérifier votre solde réel en compte.'
  },
  {
    id: 'command-palette',
    category: 'productivity',
    title: 'Palette rapide (⌘K)',
    body: 'Touchez la loupe 🔍 (ou ⌘K sur ordinateur) pour rechercher une dépense sur plusieurs mois ou lancer 21 actions rapides.'
  },
  {
    id: 'voice-ocr',
    category: 'productivity',
    title: 'Dictée vocale & Scan OCR',
    body: 'Maintenez le bouton central « + » pour dicter une dépense, scanner un ticket (100 % local) ou transférer vers votre épargne.'
  },
  {
    id: 'split-receipt',
    category: 'productivity',
    title: 'Tickets fractionnés (Split)',
    body: 'Un ticket de caisse couvre plusieurs catégories ? Utilisez l’option Fractionner dans les options avancées de saisie.'
  },
  {
    id: 'expected-reimbursements',
    category: 'productivity',
    title: 'Remboursements attendus',
    body: 'Vous avancez des frais ? Marquez la dépense « Remboursement attendu » : votre enveloppe sera recréditée dès réception, sans fausser vos revenus.'
  },
  {
    id: 'payee-rules',
    category: 'productivity',
    title: 'Règles d’auto-catégorisation',
    body: 'Créez des règles par commerçant ou par montant pour qu’Eparnio pré-sélectionne automatiquement la bonne enveloppe lors de vos saisies.'
  },
  {
    id: 'cover-envelope',
    category: 'productivity',
    title: 'Combler une enveloppe',
    body: 'Une enveloppe dépasse ? Utilisez « Combler » pour transférer du budget depuis une autre enveloppe sans déséquilibrer votre Base Zéro.'
  },
  {
    id: 'subscriptions-simulator',
    category: 'automation',
    title: 'Abonnements & résiliation',
    body: 'Consultez la vue Abonnements pour repérer vos charges récurrentes et simuler vos économies annuelles en cas de résiliation.'
  },
  {
    id: 'recurrence-rollover',
    category: 'automation',
    title: 'Reconduction & Rollover',
    body: 'Vos charges récurrentes se reconduisent automatiquement chaque mois, et vous pouvez choisir de reporter le solde d’une enveloppe.'
  },
  {
    id: 'budget-templates',
    category: 'automation',
    title: 'Scénarios de budget',
    body: 'Enregistrez des modèles (mois classique, vacances, mois serré) pour pré-remplir un nouveau mois en un tap.'
  },
  {
    id: 'net-worth',
    category: 'automation',
    title: 'Patrimoine Net',
    body: 'Suivez vos actifs et passifs dans l’onglet Épargne et liez-les à vos objectifs d’épargne sans jamais les compter en double.'
  },
  {
    id: 'shared-budget',
    category: 'sharing',
    title: 'Budget partagé',
    body: 'Basculez en 1 tap entre budget perso et commun, invitez par QR Code et calculez la répartition équitable en 50/50 ou au prorata.'
  },
  {
    id: 'custom-cycle',
    category: 'sharing',
    title: 'Cycle sur mesure',
    body: 'Payé le 25 ou le 28 ? Personnalisez votre jour de début de cycle budgétaire dans les paramètres de votre espace.'
  },
  {
    id: 'privacy-mode',
    category: 'security',
    title: 'Mode Discret',
    body: 'En public ? Activez le Mode Discret depuis les paramètres de votre profil (ou Alt+H sur ordinateur) pour flouter tous vos montants.'
  },
  {
    id: 'offline-sovereignty',
    category: 'sharing',
    title: 'Hors-ligne & Souveraineté',
    body: 'Saisissez vos dépenses même sans réseau (synchro automatique au retour) et exportez vos données en JSON, CSV ou PDF à tout moment.'
  },
  {
    id: 'mini-calculator',
    category: 'comfort',
    title: 'Mini-calculatrice intégrée',
    body: 'Besoin d’additionner deux montants ? Utilisez directement les touches + et − du pavé numérique tactile sans quitter l’application.'
  },
  {
    id: 'express-undo',
    category: 'comfort',
    title: 'Annulation express (Undo)',
    body: 'Une dépense supprimée par erreur ? Le bouton « Annuler » reste disponible pendant 5 secondes pour revenir immédiatement en arrière.'
  },
  {
    id: 'notes-tags',
    category: 'comfort',
    title: 'Notes & Tags (#)',
    body: 'Ajoutez des tags (ex. #vacances, #voiture) dans les options avancées d’une dépense pour regrouper et retrouver facilement vos frais liés.'
  },
  {
    id: 'quick-month-picker',
    category: 'comfort',
    title: 'Navigation rapide entre les mois',
    body: 'Touchez le nom du mois dans le sélecteur en haut de l’écran pour sauter directement à n’importe quelle période ou année.'
  },
  {
    id: 'pull-to-refresh',
    category: 'comfort',
    title: 'Actualisation au geste',
    body: 'Tirez l’écran vers le bas (Pull-to-Refresh) sur mobile pour rafraîchir instantanément votre budget et vos enveloppes.'
  },
  {
    id: 'burn-rate',
    category: 'method',
    title: 'Burn Rate & Budget quotidien',
    body: 'Dans l’onglet Budget, surveillez votre rythme de dépense et votre budget quotidien pour savoir combien dépenser par jour jusqu’à la fin du mois.'
  },
  {
    id: 'forecast-calendar',
    category: 'method',
    title: 'Calendrier prévisionnel',
    body: 'Consultez la vue Calendrier dans l’onglet Budget pour anticiper vos prochaines échéances de charges fixes et éviter les surprises.'
  },
  {
    id: 'envelope-to-savings',
    category: 'automation',
    title: 'Surplus d’enveloppe vers Épargne',
    body: 'Il vous reste du budget dans une enveloppe en fin de mois ? Transférez le surplus directement vers l’un de vos objectifs d’épargne.'
  },
  {
    id: 'csv-ofx-import',
    category: 'security',
    title: 'Import CSV / OFX',
    body: 'Envie de rattraper plusieurs dépenses d’un coup ? Importez un relevé bancaire au format CSV ou OFX depuis les outils du budget.'
  },
  {
    id: 'biometrics-recovery',
    category: 'security',
    title: 'Biométrie & Clé de récupération',
    body: 'Activez la connexion biométrique (Face ID / empreinte) dans votre profil et gardez votre clé de récupération en lieu sûr.'
  },
  {
    id: 'serenity-index',
    category: 'method',
    title: 'Indice de Sérénité',
    body: 'Consultez votre pastille de Sérénité en haut de l’onglet Budget pour évaluer d’un coup d’œil l’équilibre global de votre mois.'
  },
  {
    id: 'projection-impact',
    category: 'method',
    title: 'Projection de vos objectifs',
    body: 'Dans l’onglet Épargne, simulez l’impact d’un versement mensuel supplémentaire pour voir combien de mois vous gagnez sur votre objectif.'
  },
  {
    id: 'quick-favorites',
    category: 'productivity',
    title: 'Favoris 1-Tap',
    body: 'Enregistrez vos dépenses habituelles (café, boulangerie, transport) en favoris pour les saisir en 1 seconde chrono.'
  },
  {
    id: 'bulk-check',
    category: 'productivity',
    title: 'Pointage groupé',
    body: 'Plusieurs charges fixes viennent de passer en banque ? Utilisez le pointage groupé pour les valider toutes d’un seul geste.'
  },
  {
    id: 'income-reservoir',
    category: 'comfort',
    title: 'Réservoir Revenus en 1 tap',
    body: 'Accédez à tous vos revenus du mois directement depuis la carte « Revenus du mois » en tête de l’onglet Budget.'
  },
  {
    id: 'nav-alert-badges',
    category: 'comfort',
    title: 'Pastilles d’alerte discrètes',
    body: 'Une pastille ambre ou rouge sur la barre du bas vous alerte dès qu’une enveloppe atteint 85 % ou qu’une charge fixe arrive sous 48 h.'
  },
  {
    id: 'default-tab',
    category: 'comfort',
    title: 'Onglet d’ouverture sur mesure',
    body: 'Vous préférez arriver directement sur vos Enveloppes ? Choisissez votre onglet par défaut dans les paramètres de votre profil.'
  },
  {
    id: 'dark-mode-language',
    category: 'comfort',
    title: 'Thème sombre & FR / EN',
    body: 'Basculez entre thème clair, sombre ou automatique, et changez la langue de l’application (Français / English) à tout moment.'
  },
  {
    id: 'shared-activity-feed',
    category: 'sharing',
    title: 'Fil d’activité partagé',
    body: 'Sur un budget commun, touchez la cloche 🔔 en haut à droite pour suivre en temps réel qui a ajouté ou modifié une opération.'
  },
  {
    id: 'pwa-install-widgets',
    category: 'sharing',
    title: 'Écran d’accueil & Raccourcis',
    body: 'Ajoutez Eparnio à votre écran d’accueil (PWA ou Android) et profitez des raccourcis Apple Pay / widgets pour saisir sans friction.'
  }
];

const SPLASH_TIPS_EN: SplashTip[] = [
  {
    id: 'zero-based',
    category: 'method',
    title: 'Zero-Based Budget',
    body: 'Assign every euro of your income (bills, envelopes or savings) down to €0 remaining: every euro has a job.'
  },
  {
    id: 'unified-dashboard',
    category: 'method',
    title: 'Unified Budget Dashboard',
    body: 'In the Budget tab, tap any of your 3 key cards to drill down (50/30/20, Burn Rate, Trends) or expand the analytics section.'
  },
  {
    id: 'month-closing',
    category: 'method',
    title: 'End-of-Month Closing',
    body: 'At the end of your cycle, close the month in Stories mode to review your results and lock the period (reopenable in 1 tap).'
  },
  {
    id: 'annual-wrapped',
    category: 'method',
    title: 'Annual Review (Wrapped)',
    body: 'Find your yearly retrospective and annual export in Tools & Reviews to see your entire year at a glance.'
  },
  {
    id: 'what-if-simulator',
    category: 'method',
    title: '“What If…?” Simulator',
    body: 'Test the impact of a new purchase, raise, or recurring bill before touching your real budget.'
  },
  {
    id: 'predictions-calibration',
    category: 'method',
    title: 'Predictions & Calibration',
    body: 'In Tools & Reviews, forecast your end-of-month landing, calibrate your Base Zero ceilings, and spot hidden recurring expenses.'
  },
  {
    id: 'bank-check',
    category: 'method',
    title: 'Bank Checkmark (✓)',
    body: 'Check off cleared transactions or use guided bank reconciliation to verify your real estimated account balance.'
  },
  {
    id: 'command-palette',
    category: 'productivity',
    title: 'Quick Palette (⌘K)',
    body: 'Tap the magnifying glass 🔍 (or ⌘K on desktop) to search expenses across months or trigger 21 quick actions.'
  },
  {
    id: 'voice-ocr',
    category: 'productivity',
    title: 'Voice Input & Local OCR',
    body: 'Long-press the central “+” button to dictate an expense, scan a receipt (100% local), or transfer to savings.'
  },
  {
    id: 'split-receipt',
    category: 'productivity',
    title: 'Split Receipts',
    body: 'One receipt covering multiple categories? Enable Split inside the advanced options when adding an expense.'
  },
  {
    id: 'expected-reimbursements',
    category: 'productivity',
    title: 'Expected Reimbursements',
    body: 'Advancing money for someone? Mark it as “Expected reimbursement”: your envelope is credited back upon receipt without inflating income.'
  },
  {
    id: 'payee-rules',
    category: 'productivity',
    title: 'Auto-Categorization Rules',
    body: 'Create payee or amount rules so Eparnio automatically pre-selects the right envelope whenever you log a transaction.'
  },
  {
    id: 'cover-envelope',
    category: 'productivity',
    title: 'Cover an Overspent Envelope',
    body: 'Going over budget in one envelope? Use “Cover” to move funds from another envelope without breaking your Zero-Based Budget.'
  },
  {
    id: 'subscriptions-simulator',
    category: 'automation',
    title: 'Subscriptions & Cancellation',
    body: 'Open the Subscriptions view to spot recurring charges and simulate how much you would save per year by cancelling one.'
  },
  {
    id: 'recurrence-rollover',
    category: 'automation',
    title: 'Auto-Carryover & Rollover',
    body: 'Recurring bills carry over automatically each month, and you can choose to roll over an envelope’s remaining balance.'
  },
  {
    id: 'budget-templates',
    category: 'automation',
    title: 'Budget Scenarios',
    body: 'Save templates (normal month, holiday month, tight month) to pre-fill a new month in a single tap.'
  },
  {
    id: 'net-worth',
    category: 'automation',
    title: 'Net Worth Tracking',
    body: 'Track your assets and liabilities in the Savings tab and link them to savings goals without ever double-counting.'
  },
  {
    id: 'shared-budget',
    category: 'sharing',
    title: 'Shared Budgets',
    body: 'Switch between personal and shared budgets in 1 tap, invite via QR Code, and split fairly 50/50 or pro-rata by income.'
  },
  {
    id: 'custom-cycle',
    category: 'sharing',
    title: 'Custom Payday Cycle',
    body: 'Paid on the 25th or 28th? Customize your budget cycle start day in your workspace settings.'
  },
  {
    id: 'privacy-mode',
    category: 'security',
    title: 'Privacy Mode',
    body: 'In public? Enable Privacy Mode from your profile settings (or press Alt+H on desktop) to blur all amounts instantly.'
  },
  {
    id: 'offline-sovereignty',
    category: 'sharing',
    title: 'Offline-First & Sovereignty',
    body: 'Log expenses even without a connection (auto-syncs when back online) and export all your data to JSON, CSV or PDF anytime.'
  },
  {
    id: 'mini-calculator',
    category: 'comfort',
    title: 'Built-in Mini Calculator',
    body: 'Need to add two amounts? Use the + and − keys directly on the touch keypad without leaving the app.'
  },
  {
    id: 'express-undo',
    category: 'comfort',
    title: 'Express Undo',
    body: 'Deleted an expense by mistake? The “Undo” button stays available for 5 seconds to roll back immediately.'
  },
  {
    id: 'notes-tags',
    category: 'comfort',
    title: 'Notes & Tags (#)',
    body: 'Add #tags (e.g. #holiday, #car) in the advanced options of an expense to group and filter related spending easily.'
  },
  {
    id: 'quick-month-picker',
    category: 'comfort',
    title: 'Quick Month Jump',
    body: 'Tap the month label in the top period selector to jump directly to any month or year.'
  },
  {
    id: 'pull-to-refresh',
    category: 'comfort',
    title: 'Pull-to-Refresh',
    body: 'Pull down on mobile to instantly refresh your budget period and envelopes.'
  },
  {
    id: 'burn-rate',
    category: 'method',
    title: 'Burn Rate & Daily Budget',
    body: 'In the Budget tab, monitor your spending pace and daily budget to know how much you can spend per day until month-end.'
  },
  {
    id: 'forecast-calendar',
    category: 'method',
    title: 'Forecast Calendar',
    body: 'Check the Calendar view in the Budget tab to anticipate upcoming fixed bills and avoid cash-flow surprises.'
  },
  {
    id: 'envelope-to-savings',
    category: 'automation',
    title: 'Envelope Surplus to Savings',
    body: 'Leftover money in an envelope at month-end? Transfer the surplus straight into one of your savings goals.'
  },
  {
    id: 'csv-ofx-import',
    category: 'security',
    title: 'CSV / OFX Import',
    body: 'Need to catch up on several expenses at once? Import a CSV or OFX bank statement from your budget tools.'
  },
  {
    id: 'biometrics-recovery',
    category: 'security',
    title: 'Biometrics & Recovery Key',
    body: 'Enable biometric sign-in (Face ID / fingerprint) in your profile and keep your recovery key somewhere safe.'
  },
  {
    id: 'serenity-index',
    category: 'method',
    title: 'Serenity Index',
    body: 'Check your Serenity pill at the top of the Budget tab to gauge your overall monthly financial balance at a glance.'
  },
  {
    id: 'projection-impact',
    category: 'method',
    title: 'Savings Goal Projection',
    body: 'In the Savings tab, simulate adding a little extra each month to see how many months sooner you’ll reach your goal.'
  },
  {
    id: 'quick-favorites',
    category: 'productivity',
    title: '1-Tap Favorites',
    body: 'Save your most frequent purchases (coffee, bakery, transit) as favorites to log them in a single tap.'
  },
  {
    id: 'bulk-check',
    category: 'productivity',
    title: 'Bulk Check-Off',
    body: 'Several fixed bills just cleared your bank? Use bulk check-off to mark them all as paid in one go.'
  },
  {
    id: 'income-reservoir',
    category: 'comfort',
    title: '1-Tap Income Reservoir',
    body: 'Open all your monthly incomes directly from the “Monthly Income” card at the top of the Budget tab.'
  },
  {
    id: 'nav-alert-badges',
    category: 'comfort',
    title: 'Smart Alert Badges',
    body: 'A subtle amber or red dot on the bottom bar warns you when an envelope passes 85% or a fixed bill is due within 48h.'
  },
  {
    id: 'default-tab',
    category: 'comfort',
    title: 'Custom Startup Tab',
    body: 'Prefer landing straight on your Envelopes? Pick your default opening tab anytime in your profile settings.'
  },
  {
    id: 'dark-mode-language',
    category: 'comfort',
    title: 'Dark Mode & FR / EN',
    body: 'Switch between light, dark, or system theme and toggle the app language (French / English) whenever you like.'
  },
  {
    id: 'shared-activity-feed',
    category: 'sharing',
    title: 'Live Shared Activity Feed',
    body: 'In a shared budget, tap the bell 🔔 at the top right to see in real time who added or updated a transaction.'
  },
  {
    id: 'pwa-install-widgets',
    category: 'sharing',
    title: 'Home Screen & Shortcuts',
    body: 'Install Eparnio on your home screen (PWA or Android) and use Apple Pay shortcuts or widgets for frictionless entry.'
  }
];

export function getSplashTips(lang: LanguageCode): SplashTip[] {
  return lang === 'en' ? SPLASH_TIPS_EN : SPLASH_TIPS_FR;
}

export function getNextSplashTipIndex(total: number): number {
  if (total <= 0) return 0;
  try {
    const raw = window.localStorage.getItem(LAST_SPLASH_TIP_STORAGE_KEY);
    const parsed = raw !== null ? Number.parseInt(raw, 10) : Number.NaN;
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < total) {
      return (parsed + 1) % total;
    }
  } catch {
    // Ignorer les erreurs de stockage privé.
  }
  return 0;
}

export function saveLastSplashTipIndex(index: number): void {
  try {
    window.localStorage.setItem(LAST_SPLASH_TIP_STORAGE_KEY, String(index));
  } catch {
    // Ignorer les erreurs de stockage privé.
  }
}

```

---

## `frontend/src/features/app/useAppShellController.ts`

```ts
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { useAppModalsContext } from '../../contexts/AppModalsContext';
import { useAndroidWidgetSync } from '../../hooks/useAndroidWidgetSync';
import { useAppActivityFeed } from '../../hooks/useAppActivityFeed';
import { useAppExportHandlers } from '../../hooks/useAppExportHandlers';
import { useAppModalsProps } from '../../hooks/useAppModalsProps';
import { useAppThemeSync } from '../../hooks/useAppThemeSync';
import { useBudgetActions } from '../../hooks/useBudgetActions';
import { useBudgetMutations } from '../../hooks/useBudgetMutations';
import { useBudgetQueries } from '../../hooks/useBudgetQueries';
import { useInviteDeepLink } from '../../hooks/useInviteDeepLink';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import { usePrivacyMode } from '../../hooks/usePrivacyMode';
import { useQuickAddDeepLink } from '../../hooks/useQuickAddDeepLink';
import { useSessionRestore } from '../../hooks/useSessionRestore';
import { useUndoableAction } from '../../hooks/useUndoableAction';
import { useTranslation } from '../../i18n';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import type { BudgetSubViewId } from '../../types/budget.types';
import type { SavingsSubViewId } from '../tabs/SavingsTab';
import { formatMonthLabel } from '../../utils/format';
import { computeNavBadges } from '../../utils/navBadges';
import {
  computeGettingStartedChecklist,
  loadProgressiveDisclosureState
} from '../../utils/progressiveDisclosure';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';

/**
 * Contrôleur principal d'orchestration de l'application (requêtes, mutations, raccourcis, navigation).
 */
export function useAppShellController() {
  const queryClient = useQueryClient();
  const { t: tCommon } = useTranslation('common');
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const activeBudgetId = useBudgetStore((state) => state.activeBudgetId);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  useAppThemeSync(user?.preferences?.theme, user?.preferences?.language);

  const [budgetSubView, setBudgetSubView] = useState<BudgetSubViewId>(() => {
    const preferred = user?.preferences?.defaultBudgetSubView;
    return preferred && preferred !== 'patrimoine' ? preferred : 'aujourdhui';
  });
  const [savingsSubView, setSavingsSubView] = useState<SavingsSubViewId>('objectifs');
  const [patrimoineAddTrigger, setPatrimoineAddTrigger] = useState(0);
  const [isMiniBarDismissed, setIsMiniBarDismissed] = useState<boolean>(
    () => loadProgressiveDisclosureState().checklistDismissed
  );
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    const preferred = user?.preferences?.defaultTab;
    if (!preferred) return 'depenses';
    return preferred === 'revenus' ? 'budget' : preferred;
  });
  const [referenceDate, setReferenceDate] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const { isPrivacyMode, togglePrivacyMode } = usePrivacyMode();
  const { isOnline, pendingCount, conflictCount } = useOfflineSync();
  const {
    toast: actionToast,
    showMessage: showToastMessage,
    triggerUndoable,
    handleUndo: handleToastUndo,
    dismiss: dismissToast
  } = useUndoableAction();

  const {
    modals,
    coverTargetEnvelope,
    setCoverTargetEnvelope,
    transferSheetState,
    openTransferSheet,
    closeTransferSheet
  } = useAppModalsContext();

  const { isOfflineCachedSession, needsSessionRestore, isRestoringSession, canLoadApp } =
    useSessionRestore({ isOnline, isAuthenticated, user, token });

  const { handleCloseJoinSheet } = useInviteDeepLink({
    canLoadApp,
    joinInitialCode: modals.joinInitialCode,
    setJoinInitialCode: modals.setJoinInitialCode,
    setIsJoinOpen: modals.setIsJoinOpen
  });

  const queries = useBudgetQueries({
    canLoadApp,
    userId: user?.id,
    token,
    activeBudgetId,
    setActiveBudgetId,
    activeTab,
    referenceDate,
    selectedEnvelopeId: modals.selectedEnvelopeId
  });

  useAndroidWidgetSync({
    canLoadApp,
    activeBudget: queries.activeBudget,
    activePeriod: queries.activePeriod,
    analyticsDaily: queries.analyticsQuery.data?.analytics?.dailyBudget,
    remainingToLive: queries.summary.remainingToLive,
    variableEnvelopes: queries.variableEnvelopes
  });

  useQuickAddDeepLink({
    canLoadApp,
    availableBudgetIds: queries.availableBudgetIds,
    onSelectBudget: setActiveBudgetId,
    onOpenQuickAdd: (prefill) => {
      modals.setQuickAddPrefill(prefill);
      modals.setIsQuickAddExpenseOpen(true);
    }
  });

  const mutations = useBudgetMutations({
    periodQueryKey: queries.periodQueryKey,
    goalsQueryKey: queries.goalsQueryKey,
    activeBudget: queries.activeBudget,
    selectedEnvelopeId: modals.selectedEnvelopeId,
    setSelectedEnvelopeId: modals.setSelectedEnvelopeId,
    setIsClosingWizardOpen: modals.setIsClosingWizardOpen,
    setReferenceDate
  });

  const activity = useAppActivityFeed({
    canLoadApp,
    activeBudget: queries.activeBudget,
    userId: user?.id
  });

  const periodLabel = useMemo(() => formatMonthLabel(referenceDate), [referenceDate]);
  const exportHandlers = useAppExportHandlers({
    activeBudget: queries.activeBudget,
    activePeriod: queries.activePeriod,
    periodLabel,
    resolvedAnalytics: queries.analyticsQuery.data?.analytics ?? null,
    envelopes: queries.envelopes,
    goals: queries.goals
  });

  const defaultEntryDate = useMemo(() => {
    const now = new Date();
    const isCurrentCalendarMonth =
      queries.referenceYear === now.getFullYear() && queries.referenceMonth === now.getMonth() + 1;
    const day = isCurrentCalendarMonth ? String(now.getDate()).padStart(2, '0') : '01';
    return `${queries.referenceYear}-${String(queries.referenceMonth).padStart(2, '0')}-${day}`;
  }, [queries.referenceYear, queries.referenceMonth]);

  const actions = useBudgetActions({
    activeBudget: queries.activeBudget,
    activePeriod: queries.activePeriod,
    currentUserId: user?.id ?? '',
    defaultEntryDate,
    refetchPeriod: () => queries.periodQuery.refetch(),
    editorItem: modals.editorState.item,
    expenseTransaction: modals.expenseEditorState.transaction,
    goalFormGoal: modals.goalFormState.goal,
    contributionEnvelope: modals.contributionState.envelope,
    withdrawalGoal: modals.withdrawalState.goal,
    withdrawalItem: modals.withdrawalState.withdrawal,
    mutations,
    triggerUndoable
  });

  const currentConfig = {
    title: tCommon(`tabs.${activeTab}.title`),
    description: tCommon(`tabs.${activeTab}.description`),
    addTitle: tCommon(`tabs.${activeTab}.addTitle`)
  };

  useEffect(() => {
    if (!canLoadApp) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        modals.setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canLoadApp, modals]);

  const modalsHostProps = useAppModalsProps({
    user,
    activeBudgetId,
    setActiveBudgetId,
    setActiveTab,
    setBudgetSubView,
    setSavingsSubView,
    setReferenceDate,
    exportHandlers,
    periodLabel,
    defaultEntryDate,
    isPrivacyMode,
    togglePrivacyMode,
    modals,
    coverTargetEnvelope,
    setCoverTargetEnvelope,
    queries,
    actions,
    mutations,
    activity,
    handleCloseJoinSheet,
    showToastMessage,
    actionToast,
    handleToastUndo,
    dismissToast
  });

  const budgetActionsContextValue = useMemo(
    () => ({
      actions,
      mutations,
      modals,
      exportHandlers,
      showToastMessage,
      onCoverOverspend: setCoverTargetEnvelope
    }),
    [actions, mutations, modals, exportHandlers, showToastMessage, setCoverTargetEnvelope]
  );

  const navBadges = useMemo(
    () =>
      computeNavBadges({
        fixedCharges: queries.envelopes.filter((env) => env.pillar === 'fixed_charge'),
        variableEnvelopes: queries.variableEnvelopes
      }),
    [queries.envelopes, queries.variableEnvelopes]
  );

  const handlePullRefresh = useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['period'] }),
      queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
      queryClient.invalidateQueries({ queryKey: ['transactions'] }),
      queryClient.invalidateQueries({ queryKey: ['goals'] }),
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    ]);
  }, [queryClient]);

  const handleQuickAdd = () => {
    if (activeTab === 'revenus') {
      modals.setEditorState({ isOpen: true, pillar: 'income', item: null });
      return;
    }
    if (activeTab === 'depenses') {
      modals.setEditorState({ isOpen: true, pillar: 'fixed_charge', item: null });
      return;
    }
    if (activeTab === 'enveloppes') {
      modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: null });
      return;
    }
    if (activeTab === 'epargne') {
      if (savingsSubView === 'patrimoine') {
        setPatrimoineAddTrigger((prev) => prev + 1);
        return;
      }
      modals.setGoalFormState({ isOpen: true, goal: null });
      return;
    }
    if (activeTab === 'budget') {
      modals.setIsQuickAddExpenseOpen(true);
      return;
    }
  };

  const handlePreviousPeriod = () => {
    modals.setSelectedEnvelopeId(null);
    setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextPeriod = () => {
    modals.setSelectedEnvelopeId(null);
    setReferenceDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleSelectPeriod = (year: number, month: number) => {
    modals.setSelectedEnvelopeId(null);
    setReferenceDate(new Date(year, month - 1, 1));
  };

  const zeroBasedActions: ZeroBasedQuickActions = {
    variableEnvelopes: queries.variableEnvelopes,
    goals: queries.goals,
    isAutoBalancing: actions.isMutating,
    currentTab: activeTab,
    onAutoBalanceToEnvelope: actions.handleAutoBalanceToEnvelope,
    onAutoBalanceToGoal: actions.handleAutoBalanceToGoal,
    onNavigateToTab: setActiveTab
  };

  const gettingStartedChecklist = computeGettingStartedChecklist({
    envelopes: queries.envelopes,
    variableEnvelopes: queries.variableEnvelopes,
    summary: queries.summary
  });

  return {
    isAuthenticated,
    user,
    token,
    isOfflineCachedSession,
    needsSessionRestore,
    isRestoringSession,
    isOnline,
    pendingCount,
    conflictCount,
    isPrivacyMode,
    togglePrivacyMode,
    activeTab,
    setActiveTab,
    budgetSubView,
    setBudgetSubView,
    savingsSubView,
    setSavingsSubView,
    patrimoineAddTrigger,
    referenceDate,
    periodLabel,
    isMiniBarDismissed,
    setIsMiniBarDismissed,
    currentConfig,
    modals,
    transferSheetState,
    openTransferSheet,
    closeTransferSheet,
    queries,
    mutations,
    actions,
    activity,
    showToastMessage,
    modalsHostProps,
    budgetActionsContextValue,
    navBadges,
    zeroBasedActions,
    gettingStartedChecklist,
    handlePullRefresh,
    handleQuickAdd,
    handlePreviousPeriod,
    handleNextPeriod,
    handleSelectPeriod
  };
}

```

---

## `frontend/src/features/auth/AuthScreen.tsx`

```tsx
import { KeyRound, Mail, Sparkles } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import {
  browserSupportsWebAuthn,
  fetchAuthConfig,
  loginUser,
  loginWithBiometrics,
  registerUser,
  requestPasswordResetCode,
  updatePassword
} from '../../services/auth.service';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import { validateStrongPassword } from '../../utils/format';
import { AuthBiometricsButton, AuthRememberAndForgotRow } from './screen/AuthLoginExtras';
import { AuthModeHeader } from './screen/AuthModeHeader';
import { AuthPasswordField } from './screen/AuthPasswordField';
import { AuthRegisterIdentityFields } from './screen/AuthRegisterIdentityFields';
import { AuthResetRecoveryField } from './screen/AuthResetRecoveryField';
import {
  type AuthMode,
  EMAIL_REGEX,
  type FieldErrors,
  persistRememberedEmail,
  readRememberedEmail
} from './screen/authScreen.utils';

/**
 * Écran Mobile-First d'authentification (Connexion, Création de compte et Mise à jour du mot de passe).
 */
export function AuthScreen() {
  const { t } = useTranslation('authDomain');
  const setSession = useAuthStore((state) => state.setSession);
  const setLastRecoveryKey = useAuthStore((state) => state.setLastRecoveryKey);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const [mode, setMode] = useState<AuthMode>('login');
  const [displayName, setDisplayName] = useState('');
  const [avatarEmoji, setAvatarEmoji] = useState('🧑');
  const [email, setEmail] = useState(() => readRememberedEmail());
  const [rememberMe, setRememberMe] = useState(() => Boolean(readRememberedEmail()));
  const [recoveryOrCurrent, setRecoveryOrCurrent] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [requiresInviteCode, setRequiresInviteCode] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let active = true;
    void fetchAuthConfig()
      .then((cfg) => {
        if (active && cfg?.registrationRequiresInviteCode) {
          setRequiresInviteCode(true);
        }
      })
      .catch(() => {
        // Ignorer si indisponible
      });
    return () => {
      active = false;
    };
  }, []);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRequestingEmailCode, setIsRequestingEmailCode] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setRecoveryOrCurrent('');
    setPassword('');
    setShowPassword(false);
    setFieldErrors({});
    setSubmitError(null);
    if (nextMode !== 'login') {
      setSuccessMessage(null);
    }
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const validateSingleField = (field: keyof FieldErrors, value: string): string | undefined => {
    if (field === 'displayName') {
      if (value.trim().length === 0) {
        return t('authDisplayNameRequired');
      }
      return undefined;
    }

    if (field === 'email') {
      const trimmed = value.trim();
      if (!trimmed) return t('authEmailRequired');
      if (!EMAIL_REGEX.test(trimmed)) return t('authEmailInvalid');
      return undefined;
    }

    if (field === 'recoveryKey') {
      if (!value.trim()) {
        return t('authRecoveryKeyRequired');
      }
      return undefined;
    }

    if (field === 'password') {
      if (!value) {
        return t('authPasswordRequired');
      }
      if (mode !== 'login') {
        return validateStrongPassword(value);
      }
      return undefined;
    }

    return undefined;
  };

  const handleFieldBlur = (field: keyof FieldErrors, value: string) => {
    // Valide uniquement si l'utilisateur a interagi ou quitté un champ requis
    const error = validateSingleField(field, value);
    if (error) {
      setFieldErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const validateFormBeforeSubmit = (): boolean => {
    const errors: FieldErrors = {};
    if (mode === 'register') {
      const nameErr = validateSingleField('displayName', displayName);
      if (nameErr) errors.displayName = nameErr;
    }
    const emailErr = validateSingleField('email', email);
    if (emailErr) errors.email = emailErr;

    if (mode === 'reset-password') {
      const recoveryErr = validateSingleField('recoveryKey', recoveryOrCurrent);
      if (recoveryErr) errors.recoveryKey = recoveryErr;
    }

    const passErr = validateSingleField('password', password);
    if (passErr) errors.password = passErr;

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSuccessMessage(null);

    if (!validateFormBeforeSubmit()) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        const res = await loginUser({ email: email.trim(), password });
        persistRememberedEmail(rememberMe, email);
        setSession(res.token, res.user);
      } else if (mode === 'register') {
        const res = await registerUser({
          displayName: displayName.trim(),
          avatarEmoji,
          email: email.trim(),
          password,
          ...(inviteCode.trim() ? { inviteCode: inviteCode.trim() } : {})
        });
        if (res.defaultBudget) {
          setActiveBudgetId(res.defaultBudget.id);
        }
        setLastRecoveryKey(res.recoveryKey ?? null);
        setSession(res.token, res.user);
      } else {
        const trimmedSecret = recoveryOrCurrent.trim();
        const isEmailCode = /^\d{6}$/.test(trimmedSecret);
        const isRecoveryKey =
          /^EPAR[-\s]/i.test(trimmedSecret) || /^EPAR[A-Z0-9]{8}$/i.test(trimmedSecret);

        await updatePassword({
          email: email.trim(),
          ...(isEmailCode
            ? { emailCode: trimmedSecret }
            : isRecoveryKey
              ? { recoveryKey: trimmedSecret.toUpperCase() }
              : { currentPassword: recoveryOrCurrent }),
          newPassword: password
        });
        setSuccessMessage(t('authPasswordUpdatedSuccess'));
        setMode('login');
        setRecoveryOrCurrent('');
        setPassword('');
        setFieldErrors({});
      }
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, t('authSubmitErrorFallback')));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestEmailCode = async () => {
    setSubmitError(null);
    setSuccessMessage(null);
    const emailErr = validateSingleField('email', email);
    if (emailErr) {
      setFieldErrors((prev) => ({ ...prev, email: emailErr }));
      return;
    }

    setIsRequestingEmailCode(true);
    try {
      const res = await requestPasswordResetCode(email.trim());
      setSuccessMessage(res.message);
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(error, t('authEmailCodeErrorFallback'))
      );
    } finally {
      setIsRequestingEmailCode(false);
    }
  };

  const handleBiometricsLogin = async () => {
    if (!email.trim()) {
      setFieldErrors({ email: t('authBiometricsEmailRequired') });
      return;
    }
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await loginWithBiometrics(email.trim());
      persistRememberedEmail(rememberMe, email);
      setSession(response.token, response.user);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, t('authBiometricsErrorFallback')));
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailInputId =
    mode === 'register' ? 'register-email' : mode === 'reset-password' ? 'reset-email' : 'login-email';

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center bg-eparnio-bg px-4 py-8 dark:bg-slate-950">
      <div className="mb-6 text-center">
        <img
          src="/icon.svg"
          alt="Eparnio"
          className="mx-auto mb-3 h-14 w-14 rounded-2xl shadow-md"
        />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Eparnio</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('authTagline')}
        </p>
      </div>

      <Card className="p-5">
        <AuthModeHeader mode={mode} onSwitchMode={switchMode} />

        {successMessage ? (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            {successMessage}
          </div>
        ) : null}

        {submitError ? (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
          >
            {submitError}
          </div>
        ) : null}

        <form method="post" noValidate onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' ? (
            <AuthRegisterIdentityFields
              avatarEmoji={avatarEmoji}
              displayName={displayName}
              displayNameError={fieldErrors.displayName}
              onAvatarChange={setAvatarEmoji}
              onDisplayNameChange={(value) => {
                setDisplayName(value);
                clearFieldError('displayName');
              }}
              onDisplayNameBlur={() => handleFieldBlur('displayName', displayName)}
            />
          ) : null}

          <div>
            <label
              htmlFor={emailInputId}
              className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              {t('authEmailLabel')}
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id={emailInputId}
                name="email"
                type="email"
                autoComplete="username"
                required
                enterKeyHint="next"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                onBlur={() => handleFieldBlur('email', email)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                placeholder={t('authEmailPlaceholder')}
                className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 dark:focus:ring-violet-900/50"
              />
            </div>
            {fieldErrors.email ? (
              <p id="email-error" className="mt-1 text-xs font-medium text-red-600">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          {mode === 'register' && requiresInviteCode ? (
            <div>
              <label
                htmlFor="register-invite-code"
                className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t('authInviteCodeLabel')}
              </label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="register-invite-code"
                  name="inviteCode"
                  type="text"
                  autoComplete="off"
                  required
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value);
                    if (submitError) setSubmitError(null);
                  }}
                  placeholder={t('authInviteCodePlaceholder')}
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 dark:focus:ring-violet-900/50"
                />
              </div>
            </div>
          ) : null}

          {mode === 'reset-password' ? (
            <AuthResetRecoveryField
              value={recoveryOrCurrent}
              error={fieldErrors.recoveryKey}
              isSubmitting={isSubmitting}
              isRequestingEmailCode={isRequestingEmailCode}
              onChange={(value) => {
                setRecoveryOrCurrent(value);
                clearFieldError('recoveryKey');
              }}
              onBlur={() => handleFieldBlur('recoveryKey', recoveryOrCurrent)}
              onRequestEmailCode={() => void handleRequestEmailCode()}
            />
          ) : null}

          <AuthPasswordField
            mode={mode}
            password={password}
            showPassword={showPassword}
            error={fieldErrors.password}
            onChange={(value) => {
              setPassword(value);
              clearFieldError('password');
            }}
            onBlur={() => handleFieldBlur('password', password)}
            onToggleShowPassword={() => setShowPassword((prev) => !prev)}
          />

          {mode === 'login' ? (
            <AuthRememberAndForgotRow
              rememberMe={rememberMe}
              onRememberMeChange={(checked) => {
                setRememberMe(checked);
                if (!checked) {
                  persistRememberedEmail(false, '');
                }
              }}
              onForgotPassword={() => switchMode('reset-password')}
            />
          ) : null}

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting
              ? t('authSubmitting')
              : mode === 'login'
                ? t('authSubmitLogin')
                : mode === 'register'
                  ? t('authSubmitRegister')
                  : t('authSubmitResetPassword')}
          </Button>

          {mode === 'login' && typeof browserSupportsWebAuthn === 'function' && browserSupportsWebAuthn() ? (
            <AuthBiometricsButton
              disabled={isSubmitting}
              onClick={() => void handleBiometricsLogin()}
            />
          ) : null}
        </form>
      </Card>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
        <Sparkles className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
        {t('authFooterTagline')}
      </p>
    </div>
  );
}

```

---

## `frontend/src/features/auth/NotificationsSettingsSection.tsx`

```tsx
import { Bell, Send } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  getNotificationPermission,
  sendTestPushNotification,
  subscribeToPushNotifications,
  updateNotificationPreferences,
  type NotificationPreferences,
} from '../../services/notification.service';
import { useAuthStore } from '../../store/useAuthStore';

interface NotificationsSettingsSectionProps {
  initialPreferences?: NotificationPreferences;
}

const DEFAULT_PREFS: NotificationPreferences = {
  dailyReminderEnabled: false,
  dailyReminderHour: '20:00',
  upcomingDueAlertEnabled: true,
  envelopeThresholdAlertEnabled: true,
  weeklyDigestEnabled: false,
  weeklyDigestDay: 0,
  weeklyDigestHour: '18:00',
};

export function NotificationsSettingsSection({
  initialPreferences,
}: NotificationsSettingsSectionProps) {
  const { t } = useTranslation('authDomain');
  const [prefs, setPrefs] = useState<NotificationPreferences>(
    initialPreferences ?? DEFAULT_PREFS
  );
  const [permission, setPermission] = useState(() => getNotificationPermission());
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isSendingTest, setIsSendingTest] = useState(false);

  const syncUserNotificationPrefs = (updated: NotificationPreferences) => {
    const currentUser = useAuthStore.getState().user;
    if (currentUser) {
      useAuthStore.getState().updateUser({
        ...currentUser,
        notificationPreferences: updated
      });
    }
  };

  const handleToggle = async (
    key:
      | 'dailyReminderEnabled'
      | 'upcomingDueAlertEnabled'
      | 'envelopeThresholdAlertEnabled'
      | 'weeklyDigestEnabled',
    nextVal: boolean
  ) => {
    setStatusMsg(null);
    if (nextVal && permission !== 'granted') {
      const ok = await subscribeToPushNotifications();
      setPermission(getNotificationPermission());
      if (!ok) {
        setStatusMsg(t('notifPermissionDeniedOrUnsupported'));
      }
    }

    const nextPrefs = { ...prefs, [key]: nextVal };
    setPrefs(nextPrefs);
    try {
      const updated = await updateNotificationPreferences({ [key]: nextVal });
      setPrefs(updated);
      syncUserNotificationPrefs(updated);
    } catch {
      setStatusMsg(t('notifSavePrefsError'));
    }
  };

  const handleHourChange = async (hour: string) => {
    setPrefs((prev) => ({ ...prev, dailyReminderHour: hour }));
    try {
      const updated = await updateNotificationPreferences({ dailyReminderHour: hour });
      setPrefs(updated);
      syncUserNotificationPrefs(updated);
    } catch {
      setStatusMsg(t('notifSaveHourError'));
    }
  };

  const handleWeeklyDigestHourChange = async (hour: string) => {
    setPrefs((prev) => ({ ...prev, weeklyDigestHour: hour }));
    try {
      const updated = await updateNotificationPreferences({ weeklyDigestHour: hour });
      setPrefs(updated);
      syncUserNotificationPrefs(updated);
    } catch {
      setStatusMsg(t('notifSaveWeeklyHourError'));
    }
  };

  const handleSendTest = async () => {
    setIsSendingTest(true);
    setStatusMsg(null);
    try {
      const subscribed = await subscribeToPushNotifications();
      setPermission(getNotificationPermission());
      if (!subscribed) {
        setStatusMsg(t('notifSubscribeError'));
        return;
      }
      const res = await sendTestPushNotification();
      setStatusMsg(
        res.sent > 0
          ? t('notifTestSent')
          : t('notifNoSubscribedDevice')
      );
    } catch {
      setStatusMsg(t('notifTestSendError'));
    } finally {
      setIsSendingTest(false);
    }
  };

  const permissionLabel =
    permission === 'granted'
      ? t('notifPermissionGranted')
      : permission === 'denied'
        ? t('notifPermissionDenied')
        : permission === 'unsupported'
          ? t('notifPermissionUnsupported')
          : t('notifPermissionDefault');

  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('notifHeading')}
          </span>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
            permission === 'granted'
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
              : permission === 'denied'
                ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          }`}
        >
          {permissionLabel}
        </span>
      </div>

      {/* 1. Rappel quotidien */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-daily-reminder"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifDailyReminderLabel')}
        </label>
        <div className="flex items-center gap-2">
          {prefs.dailyReminderEnabled && (
            <input
              type="time"
              aria-label={t('notifDailyReminderHourAriaLabel')}
              value={prefs.dailyReminderHour}
              onChange={(e) => void handleHourChange(e.target.value)}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-1"
            />
          )}
          <input
            id="toggle-daily-reminder"
            type="checkbox"
            checked={prefs.dailyReminderEnabled}
            onChange={(e) => void handleToggle('dailyReminderEnabled', e.target.checked)}
            className="w-4 h-4 accent-violet-600"
          />
        </div>
      </div>

      {/* 1b. Point du dimanche */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-weekly-digest"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifWeeklyDigestLabel')}
        </label>
        <div className="flex items-center gap-2">
          {prefs.weeklyDigestEnabled && (
            <input
              type="time"
              aria-label={t('notifWeeklyDigestHourAriaLabel')}
              value={prefs.weeklyDigestHour ?? '18:00'}
              onChange={(e) => void handleWeeklyDigestHourChange(e.target.value)}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-1"
            />
          )}
          <input
            id="toggle-weekly-digest"
            type="checkbox"
            checked={Boolean(prefs.weeklyDigestEnabled)}
            onChange={(e) => void handleToggle('weeklyDigestEnabled', e.target.checked)}
            className="w-4 h-4 accent-violet-600"
          />
        </div>
      </div>

      {/* 2. Alerte échéances J-2 */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-due-alert"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifDueAlertLabel')}
        </label>
        <input
          id="toggle-due-alert"
          type="checkbox"
          checked={prefs.upcomingDueAlertEnabled}
          onChange={(e) => void handleToggle('upcomingDueAlertEnabled', e.target.checked)}
          className="w-4 h-4 accent-violet-600"
        />
      </div>

      {/* 3. Alerte seuil d'enveloppe */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-threshold-alert"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifThresholdAlertLabel', { percent: prefs.envelopeThresholdPercent ?? 80 })}
        </label>
        <input
          id="toggle-threshold-alert"
          type="checkbox"
          checked={prefs.envelopeThresholdAlertEnabled}
          onChange={(e) =>
            void handleToggle('envelopeThresholdAlertEnabled', e.target.checked)
          }
          className="w-4 h-4 accent-violet-600"
        />
      </div>

      {prefs.envelopeThresholdAlertEnabled && (
        <div className="flex items-center justify-between gap-2 pl-2">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('notifThresholdLabel')}
          </span>
          <div className="flex gap-1">
            {([75, 80, 90] as const).map((pct) => {
              const active = (prefs.envelopeThresholdPercent ?? 80) === pct;
              return (
                <button
                  key={pct}
                  type="button"
                  onClick={async () => {
                    const updated = await updateNotificationPreferences({
                      envelopeThresholdPercent: pct
                    });
                    setPrefs(updated);
                    syncUserNotificationPrefs(updated);
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  {pct} %
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={isSendingTest}
        onClick={() => void handleSendTest()}
        className="w-full py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-violet-600 dark:text-violet-400 flex items-center justify-center gap-1.5"
      >
        <Send className="w-3.5 h-3.5" />
        {isSendingTest ? t('notifSendingTest') : t('notifSendTestButton')}
      </button>

      {statusMsg && (
        <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
          {statusMsg}
        </p>
      )}
    </div>
  );
}

```

---

## `frontend/src/features/auth/OnboardingWizard.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  Download,
  KeyRound,
  Layers,
  Target
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import { updateMe } from '../../services/auth.service';
import { createBudget, listBudgets } from '../../services/budget.service';
import { bootstrapCurrentPeriod } from '../../services/period.service';
import { useAuthStore } from '../../store/useAuthStore';
import { downloadRecoveryKeyFile } from '../../utils/format';
import {
  CUSTOM_ENVELOPE_PALETTE,
  PAYDAY_PRESETS,
  SAVINGS_GOAL_PRESETS,
  type CustomOnboardingEnvelope,
  type SavingsGoalPresetId,
  type StarterProfileId,
  type StarterProfilePreset
} from './onboarding/onboardingPresets';
import { OnboardingStep4Form } from './onboarding/OnboardingStep4Form';

/**
 * Parcours pédagogique en 3 étapes expliquant la méthode Budget Base Zéro
 * et configurant le jour de début de cycle (`budgetStartDay`).
 */
export function OnboardingWizard() {
  const { t, language } = useTranslation('authDomain');
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const lastRecoveryKey = useAuthStore((state) => state.lastRecoveryKey);
  const updateUser = useAuthStore((state) => state.updateUser);
  const setLastRecoveryKey = useAuthStore((state) => state.setLastRecoveryKey);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [budgetStartDay, setBudgetStartDay] = useState<number>(
    user?.preferences.budgetStartDay ?? 1
  );
  const [selectedProfile, setSelectedProfile] = useState<StarterProfileId>('solo');
  const [createSharedForCouple, setCreateSharedForCouple] = useState<boolean>(true);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(2000);
  const [fixedAmount, setFixedAmount] = useState<number>(800);
  const [groceriesName, setGroceriesName] = useState<string>(() =>
    t('onboardingDefaultGroceriesName')
  );
  const [groceriesAmount, setGroceriesAmount] = useState<number>(400);
  const [leisureName, setLeisureName] = useState<string>(() => t('onboardingDefaultLeisureName'));
  const [leisureAmount, setLeisureAmount] = useState<number>(300);
  const [customEnvelopes, setCustomEnvelopes] = useState<CustomOnboardingEnvelope[]>([]);
  const [savingsAmount, setSavingsAmount] = useState<number>(500);
  const [savingsGoalPreset, setSavingsGoalPreset] = useState<SavingsGoalPresetId>('emergency');
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [copiedRecoveryKey, setCopiedRecoveryKey] = useState(false);
  const [downloadedRecoveryKey, setDownloadedRecoveryKey] = useState(false);
  const [confirmedRecoveryKey, setConfirmedRecoveryKey] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const isRecoveryKeySaved =
    !lastRecoveryKey || copiedRecoveryKey || downloadedRecoveryKey || confirmedRecoveryKey;

  const handleSelectProfile = (profile: StarterProfilePreset) => {
    setSelectedProfile(profile.id);
    setMonthlyIncome(profile.monthlyIncome);
    setFixedAmount(profile.fixedAmount);
    setGroceriesAmount(profile.groceriesAmount);
    setLeisureAmount(profile.leisureAmount);
    setSavingsAmount(profile.savingsAmount);
    setSavingsGoalPreset(profile.savingsGoal);
    setCustomEnvelopes(
      profile.extraEnvelopes.map((env, idx) => ({
        id: `preset-${profile.id}-${idx}`,
        name: language === 'en' ? env.enName : env.frName,
        amount: env.amount,
        icon: env.icon,
        color: env.color
      }))
    );
  };

  const handleAddCustomEnvelope = () => {
    if (customEnvelopes.length >= 4) return;
    const style = CUSTOM_ENVELOPE_PALETTE[customEnvelopes.length % CUSTOM_ENVELOPE_PALETTE.length];
    setCustomEnvelopes((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${prev.length}`,
        name: '',
        amount: 0,
        icon: style.icon,
        color: style.color
      }
    ]);
  };

  const handleUpdateCustomEnvelope = (
    id: string,
    patch: Partial<Pick<CustomOnboardingEnvelope, 'name' | 'amount'>>
  ) => {
    setCustomEnvelopes((prev) =>
      prev.map((env) => (env.id === id ? { ...env, ...patch } : env))
    );
  };

  const handleRemoveCustomEnvelope = (id: string) => {
    setCustomEnvelopes((prev) => prev.filter((env) => env.id !== id));
  };

  const handleAutoAdjustOverBudget = (excessAmount: number) => {
    let toCut = Math.round(excessAmount * 100) / 100;
    if (toCut <= 0) return;

    const cutFrom = (current: number) => {
      const deduction = Math.min(current, toCut);
      toCut = Math.round((toCut - deduction) * 100) / 100;
      return Math.round((current - deduction) * 100) / 100;
    };

    const nextSavings = cutFrom(savingsAmount);
    const nextLeisure = cutFrom(leisureAmount);
    const nextCustom = customEnvelopes.map((env) => ({
      ...env,
      amount: cutFrom(env.amount)
    }));
    const nextGroceries = cutFrom(groceriesAmount);
    const nextFixed = cutFrom(fixedAmount);

    setSavingsAmount(nextSavings);
    setLeisureAmount(nextLeisure);
    setCustomEnvelopes(nextCustom);
    setGroceriesAmount(nextGroceries);
    setFixedAmount(nextFixed);
  };

  const handleCopyRecoveryKey = async () => {
    if (!lastRecoveryKey) return;
    try {
      await navigator.clipboard?.writeText(lastRecoveryKey);
    } catch {
      // Ignore les environnements sans presse-papiers actif
    }
    setCopiedRecoveryKey(true);
    setConfirmedRecoveryKey(true);
  };

  const handleDownloadRecoveryKey = () => {
    if (!lastRecoveryKey) return;
    downloadRecoveryKeyFile(lastRecoveryKey, user?.email);
    setDownloadedRecoveryKey(true);
    setConfirmedRecoveryKey(true);
  };

  const finishOnboarding = async (withBootstrap: boolean) => {
    setError(null);

    if (!Number.isInteger(budgetStartDay) || budgetStartDay < 1 || budgetStartDay > 31) {
      setError(t('onboardingInvalidDayError'));
      return;
    }

    setIsSaving(true);
    try {
      const updatedUser = await updateMe({
        budgetStartDay,
        hasCompletedOnboarding: true,
        defaultTab: 'budget'
      });

      if (withBootstrap) {
        try {
          let targetBudgetId: string | undefined;

          if (selectedProfile === 'couple' && createSharedForCouple) {
            try {
              const sharedBudget = await createBudget({
                name: t('onboardingCoupleSharedBudgetName'),
                type: 'shared',
                budgetStartDay
              });
              targetBudgetId = sharedBudget.id;
              if (sharedBudget.inviteCode && typeof window !== 'undefined') {
                const inviteUrl = `${window.location.origin}/?invite=${sharedBudget.inviteCode}`;
                await navigator.clipboard?.writeText(inviteUrl).catch(() => {});
              }
            } catch {
              // Repli sur le budget personnel par défaut si la création du budget commun échoue
            }
          }

          if (!targetBudgetId) {
            const budgets = await listBudgets();
            targetBudgetId = budgets[0]?.id;
          }

          if (targetBudgetId) {
            const activeGoalPreset =
              SAVINGS_GOAL_PRESETS.find((g) => g.id === savingsGoalPreset) ??
              SAVINGS_GOAL_PRESETS[0];
            const validCustomEnvelopes = customEnvelopes
              .filter((env) => env.name.trim().length > 0 && env.amount > 0)
              .map((env) => ({
                name: env.name.trim(),
                amount: env.amount,
                icon: env.icon,
                color: env.color
              }));

            await bootstrapCurrentPeriod(targetBudgetId, {
              monthlyIncome,
              fixedAmount,
              groceriesAmount,
              leisureAmount,
              savingsAmount,
              locale: language === 'en' ? 'en' : 'fr',
              groceriesName: groceriesName.trim() || undefined,
              leisureName: leisureName.trim() || undefined,
              ...(validCustomEnvelopes.length > 0
                ? { customEnvelopes: validCustomEnvelopes }
                : {}),
              ...(savingsAmount > 0
                ? {
                    savingsGoal: {
                      name: t(activeGoalPreset.labelKey),
                      icon: activeGoalPreset.icon,
                      color: activeGoalPreset.color
                    }
                  }
                : {})
            });
          }
        } catch {
          // Ne pas bloquer l'accès à l'application si le pré-remplissage échoue
        }
      }

      updateUser(updatedUser);
      setLastRecoveryKey(null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['budgets'] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    } catch (err) {
      setError(getApiErrorMessage(err, t('onboardingSaveCycleError')));
    } finally {
      setIsSaving(false);
    }
  };

  const handleFinish = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await finishOnboarding(false);
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between bg-eparnio-bg px-4 py-8 dark:bg-slate-950">
      <div>
        <div className="mb-5 text-center">
          <span
            className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#8B3DFF] text-2xl shadow-sm"
            aria-hidden="true"
          >
            {user?.avatarEmoji ?? '🧑'}
          </span>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {t('onboardingWelcomeTitle', { name: user?.displayName ?? '' })}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('onboardingSubtitle')}
          </p>
        </div>

        <nav aria-label={t('onboardingProgressAriaLabel')} className="mb-5">
          <ol className="grid grid-cols-4 gap-1.5">
            {[
              { id: 1, label: t('onboardingStep1Label') },
              { id: 2, label: t('onboardingStep2Label') },
              { id: 3, label: t('onboardingStep3Label') },
              { id: 4, label: t('onboardingStep4Label') }
            ].map((item) => {
              const isActive = step === item.id;
              const isDone = step > item.id;
              return (
                <li
                  key={item.id}
                  aria-current={isActive ? 'step' : undefined}
                  className={`rounded-2xl px-1.5 py-2 text-center text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-eparnio-violet text-white shadow-sm'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {item.id}. {item.label}
                </li>
              );
            })}
          </ol>
        </nav>

        <Card className="p-5">
          {step === 1 ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {t('onboardingStep1Title')}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t('onboardingStep1DescBefore')}
                <strong className="text-slate-900 dark:text-slate-100">0,00 €</strong>
                {t('onboardingStep1DescAfter')}
              </p>
              <div className="rounded-2xl bg-slate-50 p-3.5 text-center text-xs font-semibold text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                {t('onboardingFormulaPrefix')}{' '}
                <span className="font-bold text-emerald-600 dark:text-emerald-400">0 €</span>
              </div>
              {lastRecoveryKey ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-left dark:border-amber-800/60 dark:bg-amber-950/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                      <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('onboardingRecoveryKeyTitle')}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleCopyRecoveryKey()}
                        className="inline-flex min-h-8 items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100 dark:bg-slate-800 dark:text-amber-200 dark:hover:bg-slate-700"
                      >
                        {copiedRecoveryKey ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            {t('onboardingRecoveryKeyCopied')}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            {t('onboardingRecoveryKeyCopy')}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadRecoveryKey}
                        className="inline-flex min-h-8 items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100 dark:bg-slate-800 dark:text-amber-200 dark:hover:bg-slate-700"
                      >
                        {downloadedRecoveryKey ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            {t('onboardingRecoveryKeyDownloaded')}
                          </>
                        ) : (
                          <>
                            <Download className="h-3 w-3" aria-hidden="true" />
                            {t('onboardingRecoveryKeyDownload')}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 select-all rounded-xl bg-white px-3 py-2 text-center font-mono text-sm font-bold tracking-wider text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    {lastRecoveryKey}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-amber-800 dark:text-amber-300">
                    {t('onboardingRecoveryKeyNote')}
                  </p>
                  <label className="mt-2.5 flex cursor-pointer items-center gap-2 rounded-xl bg-white/80 px-2.5 py-2 text-xs font-semibold text-amber-950 dark:bg-slate-900/70 dark:text-amber-100">
                    <input
                      type="checkbox"
                      checked={confirmedRecoveryKey}
                      onChange={(e) => setConfirmedRecoveryKey(e.target.checked)}
                      className="h-4 w-4 rounded border-amber-400 text-violet-600 focus:ring-violet-500"
                    />
                    <span>{t('onboardingRecoveryKeyConfirm')}</span>
                  </label>
                </div>
              ) : null}
              {!isRecoveryKeySaved ? (
                <p className="text-center text-[11px] font-medium text-amber-700 dark:text-amber-300">
                  {t('onboardingRecoveryKeyReminder')}
                </p>
              ) : null}
              <Button fullWidth disabled={!isRecoveryKeySaved} onClick={() => setStep(2)}>
                {t('onboardingNextToPillars')}
              </Button>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {t('onboardingStep2Title')}
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>
                    <strong className="text-slate-900 dark:text-slate-100">{t('onboardingPillar1Title')}</strong>{' '}
                    {t('onboardingPillar1Desc')}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                  <span>
                    <strong className="text-slate-900 dark:text-slate-100">{t('onboardingPillar2Title')}</strong>{' '}
                    {t('onboardingPillar2Desc')}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                  <span>
                    <strong className="text-slate-900 dark:text-slate-100">{t('onboardingPillar3Title')}</strong>{' '}
                    {t('onboardingPillar3Desc')}
                  </span>
                </li>
              </ul>
              <div className="flex gap-3 pt-1">
                <Button variant="secondary" className="flex-1" onClick={() => setStep(1)}>
                  {t('onboardingPrevious')}
                </Button>
                <Button className="flex-1" onClick={() => setStep(3)}>
                  {t('onboardingNext')}
                </Button>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <form method="post" onSubmit={handleFinish} className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {t('onboardingStep3Title')}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t('onboardingStep3Desc')}
              </p>

              <div className="grid grid-cols-4 gap-2" role="group" aria-label={t('onboardingPaydayPresetsAriaLabel')}>
                {PAYDAY_PRESETS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setBudgetStartDay(day)}
                    className={`min-h-11 rounded-2xl text-sm font-bold tabular-nums transition-colors ${
                      budgetStartDay === day
                        ? 'bg-eparnio-blue text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {t('onboardingPaydayPreset', { day })}
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="budget-start-day"
                  className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t('onboardingCustomDayLabel')}
                </label>
                <input
                  id="budget-start-day"
                  name="budgetStartDay"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={31}
                  required
                  enterKeyHint="done"
                  value={budgetStartDay}
                  onChange={(e) => setBudgetStartDay(Number(e.target.value))}
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </div>

              {error ? (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {error}
                </p>
              ) : null}

              <div className="flex gap-3 pt-1">
                <Button variant="secondary" className="flex-1" onClick={() => setStep(2)}>
                  {t('onboardingPrevious')}
                </Button>
                <Button type="button" className="flex-[1.5]" onClick={() => setStep(4)}>
                  {t('onboardingSimulateFirstMonth')}
                </Button>
              </div>
              <button
                type="submit"
                disabled={isSaving}
                className="w-full pt-1 text-center text-xs font-medium text-slate-500 underline-offset-2 hover:underline dark:text-slate-400"
              >
                {isSaving ? t('onboardingSaving') : t('onboardingConfigureLater')}
              </button>
            </form>
          ) : null}

          {step === 4 ? (
            <OnboardingStep4Form
              isCelebrating={isCelebrating}
              setIsCelebrating={setIsCelebrating}
              isSaving={isSaving}
              selectedProfile={selectedProfile}
              handleSelectProfile={handleSelectProfile}
              createSharedForCouple={createSharedForCouple}
              setCreateSharedForCouple={setCreateSharedForCouple}
              monthlyIncome={monthlyIncome}
              setMonthlyIncome={setMonthlyIncome}
              fixedAmount={fixedAmount}
              setFixedAmount={setFixedAmount}
              groceriesName={groceriesName}
              setGroceriesName={setGroceriesName}
              groceriesAmount={groceriesAmount}
              setGroceriesAmount={setGroceriesAmount}
              leisureName={leisureName}
              setLeisureName={setLeisureName}
              leisureAmount={leisureAmount}
              setLeisureAmount={setLeisureAmount}
              customEnvelopes={customEnvelopes}
              handleAddCustomEnvelope={handleAddCustomEnvelope}
              handleUpdateCustomEnvelope={handleUpdateCustomEnvelope}
              handleRemoveCustomEnvelope={handleRemoveCustomEnvelope}
              savingsAmount={savingsAmount}
              setSavingsAmount={setSavingsAmount}
              savingsGoalPreset={savingsGoalPreset}
              setSavingsGoalPreset={setSavingsGoalPreset}
              handleAutoAdjustOverBudget={handleAutoAdjustOverBudget}
              finishOnboarding={finishOnboarding}
              handleFinish={handleFinish}
              onPreviousStep={() => setStep(3)}
            />
          ) : null}
        </Card>
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/auth/ProfileSheet.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { getLanguage, useTranslation } from '../../i18n';
import type { LanguageCode, ThemeMode } from '../../types/budget.types';
import { Shield, SlidersHorizontal, User } from 'lucide-react';
import { PwaDiagnosticsSheet } from '../../components/pwa/PwaDiagnosticsSheet';
import { type FormEvent, useEffect, useState } from 'react';
import packageJson from '../../../../package.json';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { getApiErrorMessage } from '../../services/api';
import { updateMe } from '../../services/auth.service';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import { ProfileIdentitySection } from './profile/ProfileIdentitySection';
import {
  type DefaultTabValue,
  ProfilePreferencesSection
} from './profile/ProfilePreferencesSection';
import { ProfileSecuritySection } from './profile/ProfileSecuritySection';

export interface ProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onProfileSaved?: () => void;
  isPrivacyMode?: boolean;
  onTogglePrivacyMode?: () => void;
}

/**
 * Tiroir de profil utilisateur (ouvert via l'avatar violet du TopHeader) :
 * édition prénom/avatar, jour de début de cycle, thème, clé de récupération, mot de passe et déconnexion.
 */
export function ProfileSheet({
  isOpen,
  onClose,
  onProfileSaved,
  isPrivacyMode = false,
  onTogglePrivacyMode
}: ProfileSheetProps) {
  const { t } = useTranslation('authDomain');
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const clearSession = useAuthStore((state) => state.clearSession);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [avatarEmoji, setAvatarEmoji] = useState(user?.avatarEmoji ?? '🧑');
  const [budgetStartDay, setBudgetStartDay] = useState<number>(
    user?.preferences.budgetStartDay ?? 1
  );
  const [theme, setTheme] = useState<ThemeMode>(user?.preferences.theme ?? 'light');
  const [language, setLanguage] = useState<LanguageCode>(
    user?.preferences.language ?? getLanguage()
  );
  const [defaultTab, setDefaultTab] = useState<DefaultTabValue>(
    user?.preferences.defaultTab ?? 'depenses'
  );
  const [profileStatus, setProfileStatus] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [activeSection, setActiveSection] = useState<'profile' | 'preferences' | 'security'>('profile');
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveSection('profile');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!user) return;
    if (isOpen) {
      setDisplayName(user.displayName);
      setAvatarEmoji(user.avatarEmoji);
      setBudgetStartDay(user.preferences.budgetStartDay);
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : user.preferences.theme);
      setLanguage(user.preferences.language ?? getLanguage());
      setDefaultTab(user.preferences.defaultTab ?? 'depenses');
      setProfileStatus(null);
      setProfileError(null);
    } else {
      const savedTheme = user.preferences.theme;
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      document.documentElement.style.colorScheme = savedTheme;
    }
  }, [isOpen, user]);

  const handleThemeSwitch = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.documentElement.style.colorScheme = nextTheme;
  };

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileStatus(null);
    setProfileError(null);

    if (!displayName.trim()) {
      setProfileError(t('profileDisplayNameRequired'));
      return;
    }

    if (!Number.isInteger(budgetStartDay) || budgetStartDay < 1 || budgetStartDay > 31) {
      setProfileError(t('profileStartDayInvalid'));
      return;
    }

    setIsSavingProfile(true);
    try {
      const updated = await updateMe({
        displayName: displayName.trim(),
        avatarEmoji,
        budgetStartDay,
        theme,
        language,
        ...(defaultTab !== (user?.preferences.defaultTab ?? 'depenses') ? { defaultTab } : {})
      });
      updateUser(updated);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      setProfileStatus(t('profileSaved'));
      onProfileSaved?.();
      onClose();
    } catch (err) {
      setProfileError(getApiErrorMessage(err, t('profileUpdateError')));
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleLogout = () => {
    setActiveBudgetId(null);
    clearSession();
    queryClient.clear();
    onClose();
  };

  const isProfileDirty =
    displayName.trim() !== (user?.displayName ?? '') ||
    avatarEmoji !== (user?.avatarEmoji ?? '🧑');

  const isPreferencesDirty =
    theme !== (user?.preferences.theme ?? 'light') ||
    language !== (user?.preferences.language ?? getLanguage()) ||
    defaultTab !== (user?.preferences.defaultTab ?? 'depenses');

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('profileSheetTitle')}>
      <div className="space-y-4 pb-2">
        {/* Bandeau récapitulatif d'identité */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8B3DFF] text-xl shadow-sm"
              aria-hidden="true"
            >
              {avatarEmoji}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {displayName.trim() || user?.displayName || '—'}
              </p>
              {user?.email ? (
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {user.email}
                </p>
              ) : null}
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 shadow-sm dark:bg-slate-900 dark:text-slate-400">
            <img src="/icon.svg" alt="Eparnio" className="h-3.5 w-3.5 rounded" />
            v{packageJson.version}
          </span>
        </div>

        <div
          role="tablist"
          aria-label={t('profileSectionsAriaLabel')}
          className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80"
        >
          {(
            [
              { id: 'profile', label: t('profileTabProfile'), icon: User },
              { id: 'preferences', label: t('profileTabPreferences'), icon: SlidersHorizontal },
              { id: 'security', label: t('profileTabSecurity'), icon: Shield }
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

        {activeSection === 'profile' ? (
          <ProfileIdentitySection
            displayName={displayName}
            onDisplayNameChange={setDisplayName}
            avatarEmoji={avatarEmoji}
            onAvatarEmojiChange={setAvatarEmoji}
            isPrivacyMode={isPrivacyMode}
            onTogglePrivacyMode={onTogglePrivacyMode}
            profileError={profileError}
            profileStatus={profileStatus}
            isSavingProfile={isSavingProfile}
            isProfileDirty={isProfileDirty}
            onSubmit={handleProfileSubmit}
            onLogout={handleLogout}
          />
        ) : null}

        {activeSection === 'preferences' ? (
          <ProfilePreferencesSection
            user={user}
            theme={theme}
            onThemeSwitch={handleThemeSwitch}
            language={language}
            onLanguageChange={setLanguage}
            defaultTab={defaultTab}
            onDefaultTabChange={setDefaultTab}
            profileError={profileError}
            profileStatus={profileStatus}
            onProfileErrorChange={setProfileError}
            onProfileStatusChange={setProfileStatus}
            isSavingProfile={isSavingProfile}
            isPreferencesDirty={isPreferencesDirty}
            onSubmit={handleProfileSubmit}
          />
        ) : null}

        {activeSection === 'security' ? (
          <ProfileSecuritySection
            isOpen={isOpen}
            onClose={onClose}
            onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
            onProfileStatusChange={setProfileStatus}
            onProfileErrorChange={setProfileError}
          />
        ) : null}
      </div>

      <PwaDiagnosticsSheet
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
      />
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/auth/onboarding/OnboardingStep4Form.tsx`

```tsx
import { AlertTriangle, Plus, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import {
  SAVINGS_GOAL_PRESETS,
  STARTER_PROFILES,
  type CustomOnboardingEnvelope,
  type SavingsGoalPresetId,
  type StarterProfileId,
  type StarterProfilePreset
} from './onboardingPresets';

export interface OnboardingStep4FormProps {
  isCelebrating: boolean;
  setIsCelebrating: (value: boolean) => void;
  isSaving: boolean;
  selectedProfile: StarterProfileId;
  handleSelectProfile: (profile: StarterProfilePreset) => void;
  createSharedForCouple: boolean;
  setCreateSharedForCouple: (value: boolean) => void;
  monthlyIncome: number;
  setMonthlyIncome: (value: number) => void;
  fixedAmount: number;
  setFixedAmount: (value: number) => void;
  groceriesName: string;
  setGroceriesName: (value: string) => void;
  groceriesAmount: number;
  setGroceriesAmount: (value: number) => void;
  leisureName: string;
  setLeisureName: (value: string) => void;
  leisureAmount: number;
  setLeisureAmount: (value: number) => void;
  customEnvelopes: CustomOnboardingEnvelope[];
  handleAddCustomEnvelope: () => void;
  handleUpdateCustomEnvelope: (
    id: string,
    patch: Partial<Pick<CustomOnboardingEnvelope, 'name' | 'amount'>>
  ) => void;
  handleRemoveCustomEnvelope: (id: string) => void;
  savingsAmount: number;
  setSavingsAmount: (value: number | ((prev: number) => number)) => void;
  savingsGoalPreset: SavingsGoalPresetId;
  setSavingsGoalPreset: (value: SavingsGoalPresetId) => void;
  handleAutoAdjustOverBudget: (overBudgetAmount: number) => void;
  finishOnboarding: (seedStarterBudget: boolean) => Promise<void>;
  handleFinish: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  onPreviousStep: () => void;
}

export function OnboardingStep4Form({
  isCelebrating,
  setIsCelebrating,
  isSaving,
  selectedProfile,
  handleSelectProfile,
  createSharedForCouple,
  setCreateSharedForCouple,
  monthlyIncome,
  setMonthlyIncome,
  fixedAmount,
  setFixedAmount,
  groceriesName,
  setGroceriesName,
  groceriesAmount,
  setGroceriesAmount,
  leisureName,
  setLeisureName,
  leisureAmount,
  setLeisureAmount,
  customEnvelopes,
  handleAddCustomEnvelope,
  handleUpdateCustomEnvelope,
  handleRemoveCustomEnvelope,
  savingsAmount,
  setSavingsAmount,
  savingsGoalPreset,
  setSavingsGoalPreset,
  handleAutoAdjustOverBudget,
  finishOnboarding,
  handleFinish,
  onPreviousStep
}: OnboardingStep4FormProps) {
  const { t } = useTranslation('authDomain');

  const customEnvelopesTotal = customEnvelopes.reduce((acc, env) => acc + env.amount, 0);
  const remaining =
    Math.round(
      (monthlyIncome -
        (fixedAmount + groceriesAmount + leisureAmount + customEnvelopesTotal + savingsAmount)) *
        100
    ) / 100;
  const isBalanced = remaining === 0 && monthlyIncome > 0;
  const isOverBudget = remaining < 0;
  const overBudgetAmount = Math.abs(remaining);

  return (
    <div className="space-y-4">
      {isCelebrating ? (
        <div className="space-y-4 py-4 text-center">
          <div className="mx-auto flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-emerald-100 text-3xl dark:bg-emerald-900/40">
            🎉
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {t('onboardingCelebrateTitle')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {t('onboardingCelebrateDescBefore')}
            <span className="font-bold text-emerald-600 dark:text-emerald-400">0,00 €</span>
            {t('onboardingCelebrateDescAfter')}
          </p>
          {selectedProfile === 'couple' ? (
            <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-violet-200 bg-violet-50/70 px-3 py-2.5 text-left text-xs font-medium text-violet-900 dark:border-violet-800/60 dark:bg-violet-950/30 dark:text-violet-100">
              <input
                type="checkbox"
                checked={createSharedForCouple}
                onChange={(e) => setCreateSharedForCouple(e.target.checked)}
                className="h-4 w-4 rounded border-violet-300 text-violet-600 focus:ring-violet-500"
              />
              <span>{t('onboardingCoupleCreateSharedLabel')}</span>
            </label>
          ) : null}
          <div className="space-y-2.5">
            <Button
              type="button"
              fullWidth
              disabled={isSaving}
              onClick={() => void finishOnboarding(true)}
            >
              {isSaving ? t('onboardingCreatingBudget') : t('onboardingCreateWithAmounts')}
            </Button>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void finishOnboarding(false)}
              className="w-full py-1.5 text-center text-xs font-medium text-slate-500 underline-offset-2 hover:underline dark:text-slate-400"
            >
              {t('onboardingStartEmptyBudget')}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="text-center">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t('onboardingStep4Title')}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t('onboardingStep4Desc')}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {t('onboardingProfileTitle')}
            </span>
            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label={t('onboardingProfileTitle')}>
              {STARTER_PROFILES.map((profile) => {
                const isSelected = selectedProfile === profile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectProfile(profile)}
                    className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-violet-500 bg-violet-50 text-violet-800 dark:border-violet-500/70 dark:bg-violet-950/40 dark:text-violet-200'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <span aria-hidden="true">{profile.emoji}</span>
                    <span className="truncate">{t(profile.labelKey)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role={isOverBudget ? 'alert' : undefined}
            className={`rounded-2xl p-3 text-center transition-colors ${
              isOverBudget
                ? 'border border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300'
                : isBalanced
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-200'
            }`}
          >
            <p className="inline-flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wide">
              {isOverBudget ? <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              {isOverBudget ? t('onboardingOverBudgetTitle') : t('onboardingRemainingToAllocate')}
            </p>
            <p className="text-2xl font-extrabold tabular-nums">
              {remaining.toFixed(2).replace('.', ',')} €
            </p>
            {isOverBudget ? (
              <p className="mt-0.5 text-xs font-medium">
                {t('onboardingOverBudgetMessage', {
                  amount: overBudgetAmount.toFixed(2).replace('.', ',')
                })}
              </p>
            ) : null}
          </div>

          {isOverBudget && (
            <button
              type="button"
              onClick={() => handleAutoAdjustOverBudget(overBudgetAmount)}
              className="w-full rounded-xl bg-red-100 py-2 text-xs font-semibold text-red-800 transition-colors hover:bg-red-200 dark:bg-red-950/60 dark:text-red-200 dark:hover:bg-red-900/60"
            >
              {t('onboardingAutoAdjustOverBudget', {
                amount: overBudgetAmount.toFixed(2).replace('.', ',')
              })}
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {t('onboardingFieldIncome')}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                placeholder="0"
                value={monthlyIncome === 0 ? '' : monthlyIncome}
                onChange={(e) =>
                  setMonthlyIncome(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {t('onboardingFieldFixed')}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                placeholder="0"
                value={fixedAmount === 0 ? '' : fixedAmount}
                onChange={(e) =>
                  setFixedAmount(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>

          <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/40">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('onboardingCustomEnvelopesTitle')}
              </span>
              {customEnvelopes.length < 4 ? (
                <button
                  type="button"
                  onClick={handleAddCustomEnvelope}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-violet-700 shadow-sm hover:bg-violet-50 dark:bg-slate-800 dark:text-violet-300"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  {t('onboardingAddEnvelopeButton')}
                </button>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="space-y-1">
                <input
                  type="text"
                  maxLength={40}
                  aria-label={t('onboardingRenameEnvelopeAria')}
                  value={groceriesName}
                  onChange={(e) => setGroceriesName(e.target.value)}
                  className="w-full rounded-lg border border-transparent bg-transparent px-1 py-0.5 font-semibold text-slate-700 hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:text-slate-200 dark:focus:bg-slate-800"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  placeholder="0"
                  aria-label={t('onboardingFieldGroceries')}
                  value={groceriesAmount === 0 ? '' : groceriesAmount}
                  onChange={(e) =>
                    setGroceriesAmount(
                      e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div className="space-y-1">
                <input
                  type="text"
                  maxLength={40}
                  aria-label={t('onboardingRenameEnvelopeAria')}
                  value={leisureName}
                  onChange={(e) => setLeisureName(e.target.value)}
                  className="w-full rounded-lg border border-transparent bg-transparent px-1 py-0.5 font-semibold text-slate-700 hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:text-slate-200 dark:focus:bg-slate-800"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  placeholder="0"
                  aria-label={t('onboardingFieldLeisure')}
                  value={leisureAmount === 0 ? '' : leisureAmount}
                  onChange={(e) =>
                    setLeisureAmount(
                      e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>

            {customEnvelopes.map((env) => (
              <div key={env.id} className="flex items-center gap-1.5 text-xs">
                <span className="text-sm" aria-hidden="true">
                  {env.icon}
                </span>
                <input
                  type="text"
                  maxLength={40}
                  placeholder={t('onboardingCustomEnvelopePlaceholder')}
                  aria-label={t('onboardingRenameEnvelopeAria')}
                  value={env.name}
                  onChange={(e) => handleUpdateCustomEnvelope(env.id, { name: e.target.value })}
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-800 focus:border-violet-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  placeholder="0"
                  value={env.amount === 0 ? '' : env.amount}
                  onChange={(e) =>
                    handleUpdateCustomEnvelope(env.id, {
                      amount: e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                    })
                  }
                  className="w-20 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                />
                <button
                  type="button"
                  aria-label={t('onboardingRemoveEnvelopeAria')}
                  onClick={() => handleRemoveCustomEnvelope(env.id)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs">
            <label className="block space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {t('onboardingFieldSavings')}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                placeholder="0"
                value={savingsAmount === 0 ? '' : savingsAmount}
                onChange={(e) =>
                  setSavingsAmount(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
              />
            </label>

            {savingsAmount > 0 ? (
              <div className="space-y-1.5">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t('onboardingSavingsGoalLabel')}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {SAVINGS_GOAL_PRESETS.map((preset) => {
                    const isSelected = savingsGoalPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSavingsGoalPreset(preset.id)}
                        className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-semibold transition-colors ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        <span aria-hidden="true">{preset.icon}</span>
                        <span className="truncate">{t(preset.labelKey)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          {!isBalanced && remaining > 0 && (
            <button
              type="button"
              onClick={() => setSavingsAmount((prev) => prev + remaining)}
              className="w-full rounded-xl bg-emerald-50 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              {t('onboardingPutRemainingInSavings', {
                amount: remaining.toFixed(2).replace('.', ',')
              })}
            </button>
          )}

          <div className="flex gap-3 pt-1">
            <Button variant="secondary" className="flex-1" onClick={onPreviousStep}>
              {t('onboardingPrevious')}
            </Button>
            <Button
              type="button"
              className="flex-[1.5]"
              disabled={!isBalanced}
              onClick={() => setIsCelebrating(true)}
            >
              {t('onboardingValidateZero')}
            </Button>
          </div>

          <form onSubmit={handleFinish}>
            <button
              type="submit"
              disabled={isSaving}
              className="w-full text-center text-xs font-medium text-slate-500 underline-offset-2 hover:underline dark:text-slate-400"
            >
              {isSaving ? t('onboardingSaving') : t('onboardingConfigureLater')}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

```

---

## `frontend/src/features/auth/onboarding/onboardingPresets.ts`

```ts
export const PAYDAY_PRESETS = [1, 25, 27, 28];

export interface CustomOnboardingEnvelope {
  id: string;
  name: string;
  amount: number;
  icon: string;
  color: string;
}

export const CUSTOM_ENVELOPE_PALETTE = [
  { icon: '🚌', color: '#06B6D4' },
  { icon: '💊', color: '#EC4899' },
  { icon: '👕', color: '#6366F1' },
  { icon: '🐾', color: '#14B8A6' }
] as const;

export const SAVINGS_GOAL_PRESETS = [
  { id: 'emergency', labelKey: 'onboardingGoalEmergency', icon: '🐷', color: '#10B981' },
  { id: 'vacation', labelKey: 'onboardingGoalVacation', icon: '✈️', color: '#0EA5E9' },
  { id: 'project', labelKey: 'onboardingGoalProject', icon: '🎯', color: '#8B5CF6' },
  { id: 'home', labelKey: 'onboardingGoalHome', icon: '🏡', color: '#F59E0B' }
] as const;

export type SavingsGoalPresetId = (typeof SAVINGS_GOAL_PRESETS)[number]['id'];

export type StarterProfileId = 'solo' | 'couple' | 'student' | 'family';

export interface StarterProfilePreset {
  id: StarterProfileId;
  emoji: string;
  labelKey:
    | 'onboardingProfileSolo'
    | 'onboardingProfileCouple'
    | 'onboardingProfileStudent'
    | 'onboardingProfileFamily';
  monthlyIncome: number;
  fixedAmount: number;
  groceriesAmount: number;
  leisureAmount: number;
  savingsAmount: number;
  savingsGoal: SavingsGoalPresetId;
  extraEnvelopes: Array<{
    frName: string;
    enName: string;
    amount: number;
    icon: string;
    color: string;
  }>;
}

export const STARTER_PROFILES: readonly StarterProfilePreset[] = [
  {
    id: 'solo',
    emoji: '🧑',
    labelKey: 'onboardingProfileSolo',
    monthlyIncome: 2000,
    fixedAmount: 800,
    groceriesAmount: 400,
    leisureAmount: 300,
    savingsAmount: 500,
    savingsGoal: 'emergency',
    extraEnvelopes: []
  },
  {
    id: 'couple',
    emoji: '👥',
    labelKey: 'onboardingProfileCouple',
    monthlyIncome: 3200,
    fixedAmount: 1300,
    groceriesAmount: 600,
    leisureAmount: 400,
    savingsAmount: 600,
    savingsGoal: 'vacation',
    extraEnvelopes: [
      { frName: 'Maison & sorties', enName: 'Home & outings', amount: 300, icon: '🏡', color: '#06B6D4' }
    ]
  },
  {
    id: 'student',
    emoji: '🎓',
    labelKey: 'onboardingProfileStudent',
    monthlyIncome: 900,
    fixedAmount: 450,
    groceriesAmount: 200,
    leisureAmount: 100,
    savingsAmount: 100,
    savingsGoal: 'emergency',
    extraEnvelopes: [
      { frName: 'Transports', enName: 'Transport', amount: 50, icon: '🚌', color: '#06B6D4' }
    ]
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧',
    labelKey: 'onboardingProfileFamily',
    monthlyIncome: 4000,
    fixedAmount: 1600,
    groceriesAmount: 800,
    leisureAmount: 400,
    savingsAmount: 800,
    savingsGoal: 'home',
    extraEnvelopes: [
      { frName: 'Enfants & école', enName: 'Kids & school', amount: 400, icon: '🎒', color: '#EC4899' }
    ]
  }
];

```

---

## `frontend/src/features/auth/profile/ProfileDangerZone.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';
import { deleteMyAccount } from '../../../services/auth.service';
import { useAuthStore } from '../../../store/useAuthStore';
import { useBudgetStore } from '../../../store/useBudgetStore';

export interface ProfileDangerZoneProps {
  onClose: () => void;
}

/**
 * Zone de suppression de compte RGPD isolée de `ProfileSheet.tsx`.
 */
export function ProfileDangerZone({ onClose }: ProfileDangerZoneProps) {
  const { t } = useTranslation('authDomain');
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  return (
    <div className="rounded-2xl border border-red-200/80 bg-red-50/50 p-3.5 dark:border-red-900/60 dark:bg-red-950/30">
      <h3 className="flex items-center gap-1.5 text-sm font-bold text-red-700 dark:text-red-300">
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        {t('dangerZoneHeading')}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-red-800/80 dark:text-red-200/80">
        {t('dangerZoneDesc')}
      </p>

      {!showDeleteAccount ? (
        <div className="mt-3">
          <Button
            type="button"
            variant="danger"
            fullWidth
            onClick={() => {
              setDeleteError(null);
              setDeletePassword('');
              setDeleteConfirmation('');
              setShowDeleteAccount(true);
            }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            {t('dangerZoneOpenButton')}
          </Button>
        </div>
      ) : (
        <div className="mt-3 space-y-2.5">
          <div>
            <label
              htmlFor="delete-account-password"
              className="mb-1 block text-xs font-semibold text-red-900 dark:text-red-200"
            >
              {t('dangerZonePasswordLabel')}
            </label>
            <input
              id="delete-account-password"
              type="password"
              autoComplete="current-password"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              className="min-h-11 w-full rounded-xl border border-red-200 bg-white px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none dark:border-red-900 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label
              htmlFor="delete-account-confirmation"
              className="mb-1 block text-xs font-semibold text-red-900 dark:text-red-200"
            >
              {t('dangerZoneConfirmLabel')}
            </label>
            <input
              id="delete-account-confirmation"
              type="text"
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              placeholder="SUPPRIMER"
              className="min-h-11 w-full rounded-xl border border-red-200 bg-white px-3 text-sm font-bold uppercase text-slate-900 focus:border-red-500 focus:outline-none dark:border-red-900 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>

          {deleteError ? (
            <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
              {deleteError}
            </p>
          ) : null}

          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              disabled={isDeletingAccount}
              onClick={() => setShowDeleteAccount(false)}
            >
              {t('dangerZoneCancel')}
            </Button>
            <Button
              type="button"
              variant="danger"
              className="flex-1"
              disabled={
                isDeletingAccount ||
                !deletePassword.trim() ||
                deleteConfirmation.trim() !== 'SUPPRIMER'
              }
              onClick={async () => {
                setDeleteError(null);
                setIsDeletingAccount(true);
                try {
                  await deleteMyAccount({
                    currentPassword: deletePassword,
                    confirmation: 'SUPPRIMER'
                  });
                  setActiveBudgetId(null);
                  clearSession();
                  queryClient.clear();
                  sessionStorage.clear();
                  onClose();
                } catch (err) {
                  setDeleteError(
                    getApiErrorMessage(err, t('dangerZoneDeleteError'))
                  );
                } finally {
                  setIsDeletingAccount(false);
                }
              }}
            >
              {isDeletingAccount ? t('dangerZoneDeleting') : t('dangerZoneConfirmButton')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

```

---

## `frontend/src/features/auth/profile/ProfileIdentitySection.tsx`

```tsx
import { type FormEvent } from 'react';
import { Eye, EyeOff, LogOut } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { Button } from '../../../components/ui/Button';

const PROFILE_EMOJIS = [
  '🧑', '👩', '👨', '🧔', '👩‍💻', '👨‍💻', '🦊', '🐱',
  '🐶', '🐼', '🦁', '🦉', '🚀', '🌟', '💼', '🎯'
];

export interface ProfileIdentitySectionProps {
  displayName: string;
  onDisplayNameChange: (value: string) => void;
  avatarEmoji: string;
  onAvatarEmojiChange: (emoji: string) => void;
  isPrivacyMode: boolean;
  onTogglePrivacyMode?: () => void;
  profileError: string | null;
  profileStatus: string | null;
  isSavingProfile: boolean;
  isProfileDirty: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onLogout: () => void;
}

export function ProfileIdentitySection({
  displayName,
  onDisplayNameChange,
  avatarEmoji,
  onAvatarEmojiChange,
  isPrivacyMode,
  onTogglePrivacyMode,
  profileError,
  profileStatus,
  isSavingProfile,
  isProfileDirty,
  onSubmit,
  onLogout
}: ProfileIdentitySectionProps) {
  const { t } = useTranslation('authDomain');

  return (
    <div className="space-y-4">
      {onTogglePrivacyMode ? (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                isPrivacyMode
                  ? 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300'
                  : 'bg-white text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300'
              }`}
              aria-hidden="true"
            >
              {isPrivacyMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                {t('profilePrivacyModeTitle')}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {t('profilePrivacyModeDesc')}
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isPrivacyMode}
            aria-label={t('profilePrivacyModeTitle')}
            onClick={onTogglePrivacyMode}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              isPrivacyMode ? 'bg-eparnio-violet' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                isPrivacyMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ) : null}

      <form
        id="profile-settings-form"
        method="post"
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
      >
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('profileAvatarHeading')}
          </p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('profileAvatarRadiogroupAriaLabel')}>
            {PROFILE_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                role="radio"
                aria-checked={avatarEmoji === emoji}
                aria-label={t('authAvatarEmojiAriaLabel', { emoji })}
                onClick={() => onAvatarEmojiChange(emoji)}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-lg transition-transform ${
                  avatarEmoji === emoji
                    ? 'scale-105 bg-[#8B3DFF] ring-2 ring-violet-600 ring-offset-2'
                    : 'bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-display-name"
            className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            {t('authDisplayNameLabel')}
          </label>
          <input
            id="profile-display-name"
            name="displayName"
            type="text"
            autoComplete="name"
            required
            value={displayName}
            onChange={(e) => onDisplayNameChange(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </div>

        {profileError ? (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {profileError}
          </p>
        ) : null}
        {profileStatus ? (
          <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {profileStatus}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="violet"
          fullWidth
          disabled={isSavingProfile || !isProfileDirty}
        >
          {isSavingProfile ? t('onboardingSaving') : t('profileSaveButton')}
        </Button>
      </form>

      <Button variant="danger" fullWidth onClick={onLogout}>
        <LogOut className="h-4 w-4" aria-hidden="true" />
        {t('profileLogoutButton')}
      </Button>
    </div>
  );
}

```

---

## `frontend/src/features/auth/profile/ProfilePreferencesSection.tsx`

```tsx
import { type FormEvent, useState } from 'react';
import { Bell, Compass, Lightbulb, Moon, Sun } from 'lucide-react';
import { changeLanguage, useTranslation } from '../../../i18n';
import { DropdownSelect } from '../../../components/ui/DropdownSelect';
import { Button } from '../../../components/ui/Button';
import { NotificationsSettingsSection } from '../NotificationsSettingsSection';
import { useReminders } from '../../../hooks/useReminders';
import { resetAllMicroCoaches } from '../../../hooks/useMicroCoach';
import { updateMe } from '../../../services/auth.service';
import { useAuthStore } from '../../../store/useAuthStore';
import type { LanguageCode, ThemeMode, UserProfile } from '../../../types/budget.types';

export type DefaultTabValue = NonNullable<UserProfile['preferences']['defaultTab']>;

export interface ProfilePreferencesSectionProps {
  user: UserProfile | null;
  theme: ThemeMode;
  onThemeSwitch: (nextTheme: ThemeMode) => void;
  language: LanguageCode;
  onLanguageChange: (nextLanguage: LanguageCode) => void;
  defaultTab: DefaultTabValue;
  onDefaultTabChange: (nextTab: DefaultTabValue) => void;
  profileError: string | null;
  profileStatus: string | null;
  onProfileErrorChange: (error: string | null) => void;
  onProfileStatusChange: (status: string | null) => void;
  isSavingProfile: boolean;
  isPreferencesDirty: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function ProfilePreferencesSection({
  user,
  theme,
  onThemeSwitch,
  language,
  onLanguageChange,
  defaultTab,
  onDefaultTabChange,
  profileError,
  profileStatus,
  onProfileErrorChange,
  onProfileStatusChange,
  isSavingProfile,
  isPreferencesDirty,
  onSubmit
}: ProfilePreferencesSectionProps) {
  const { t } = useTranslation('authDomain');
  const { t: tCoach } = useTranslation('microCoach');
  const updateUser = useAuthStore((state) => state.updateUser);
  const [isReplayingOnboarding, setIsReplayingOnboarding] = useState(false);

  const handleReplayOnboarding = async () => {
    setIsReplayingOnboarding(true);
    try {
      const updated = await updateMe({ hasCompletedOnboarding: false });
      updateUser(updated);
    } catch {
      onProfileErrorChange(t('profileUpdateError'));
    } finally {
      setIsReplayingOnboarding(false);
    }
  };

  const {
    isSupported: isNotificationsSupported,
    enabled: remindersEnabled,
    frequency: reminderFrequency,
    enableReminders,
    disableReminders,
    setFrequency: setReminderFrequency
  } = useReminders();

  return (
    <div className="space-y-4">
      <form
        id="profile-preferences-form"
        method="post"
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
      >
        <div className="space-y-2">
          <div>
            <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              {t('profileThemeLabel')}
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => onThemeSwitch('light')}
                aria-pressed={theme === 'light'}
                className={`flex min-h-9 items-center justify-center gap-1 rounded-lg text-xs font-semibold ${
                  theme === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                {t('profileThemeLight')}
              </button>
              <button
                type="button"
                onClick={() => onThemeSwitch('dark')}
                aria-pressed={theme === 'dark'}
                className={`flex min-h-9 items-center justify-center gap-1 rounded-lg text-xs font-semibold ${
                  theme === 'dark' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                {t('profileThemeDark')}
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('profileCyclePerSpaceNote')}
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('profileLanguageLabel')}
          </span>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => {
                onLanguageChange('fr');
                changeLanguage('fr');
              }}
              aria-pressed={language === 'fr'}
              className={`flex min-h-9 items-center justify-center rounded-lg text-xs font-semibold ${
                language === 'fr' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'
              }`}
            >
              Français
            </button>
            <button
              type="button"
              onClick={() => {
                onLanguageChange('en');
                changeLanguage('en');
              }}
              aria-pressed={language === 'en'}
              className={`flex min-h-9 items-center justify-center rounded-lg text-xs font-semibold ${
                language === 'en' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'
              }`}
            >
              English
            </button>
          </div>
        </div>

        <DropdownSelect
          label={t('profileDefaultTabLabel')}
          value={defaultTab && defaultTab !== 'revenus' ? defaultTab : 'budget'}
          onChange={(val) =>
            onDefaultTabChange(
              val as 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget'
            )
          }
          options={[
            { value: 'budget', label: t('profileTabOptionBudget'), icon: '📊' },
            { value: 'enveloppes', label: t('profileTabOptionEnveloppes'), icon: '✉️' },
            { value: 'depenses', label: t('profileTabOptionDepenses'), icon: '💳' },
            { value: 'epargne', label: t('profileTabOptionEpargne'), icon: '🐷' },
          ]}
        />

        <button
          type="button"
          onClick={() => {
            resetAllMicroCoaches(user?.id);
            onProfileStatusChange(tCoach('resetDone'));
          }}
          data-testid="reset-micro-coaches-button"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-violet-200/80 bg-violet-50/70 px-3 py-2 text-xs font-semibold text-eparnio-violet transition-colors hover:bg-violet-100/70 dark:border-violet-800/60 dark:bg-violet-950/40 dark:text-violet-300 dark:hover:bg-violet-900/50"
        >
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <span>{tCoach('resetButton')}</span>
        </button>

        <button
          type="button"
          disabled={isReplayingOnboarding}
          onClick={() => void handleReplayOnboarding()}
          data-testid="replay-onboarding-button"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>{t('profileReplayOnboardingButton')}</span>
        </button>

        {profileError ? (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {profileError}
          </p>
        ) : null}
        {profileStatus ? (
          <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {profileStatus}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="violet"
          fullWidth
          disabled={isSavingProfile || !isPreferencesDirty}
        >
          {isSavingProfile ? t('onboardingSaving') : t('profilePreferencesSaveButton')}
        </Button>
      </form>

      <NotificationsSettingsSection initialPreferences={user?.notificationPreferences} />

      {isNotificationsSupported ? (
        <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
            <Bell className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {t('profileLocalRemindersHeading')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {remindersEnabled
              ? t('profileLocalRemindersActiveDesc', {
                  frequency:
                    reminderFrequency === 'daily'
                      ? t('profileLocalRemindersFrequencyDaily')
                      : t('profileLocalRemindersFrequencyWeekly')
                })
              : t('profileLocalRemindersInactiveDesc')}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={async () => {
                if (remindersEnabled) {
                  disableReminders();
                  onProfileStatusChange(t('profileLocalRemindersDisabledStatus'));
                  return;
                }
                const ok = await enableReminders(reminderFrequency);
                if (ok) {
                  onProfileStatusChange(t('profileLocalRemindersEnabledStatus'));
                } else {
                  onProfileErrorChange(t('profileLocalRemindersDeniedError'));
                }
              }}
            >
              <Bell className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              {remindersEnabled ? t('profileLocalRemindersDisableButton') : t('profileLocalRemindersEnableButton')}
            </Button>
            {remindersEnabled ? (
              <div className="w-36 shrink-0">
                <DropdownSelect
                  ariaLabel={t('profileLocalRemindersFrequencyAriaLabel')}
                  value={reminderFrequency}
                  showEmptyOption={false}
                  onChange={(val) =>
                    setReminderFrequency(val === 'weekly' ? 'weekly' : 'daily')
                  }
                  options={[
                    { value: 'daily', label: t('profileLocalRemindersOptionDaily') },
                    { value: 'weekly', label: t('profileLocalRemindersOptionWeekly') }
                  ]}
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

```

---

## `frontend/src/features/auth/profile/ProfileSecurityExtras.tsx`

```tsx
import { browserSupportsWebAuthn } from '@simplewebauthn/browser';
import { Check, Copy, Download, Fingerprint, KeyRound, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

export interface ProfileSecurityExtrasProps {
  recoveryKeyHint?: string | null;
  generatedRecoveryKey: string | null;
  copiedRecoveryKey: boolean;
  downloadedRecoveryKey: boolean;
  recoveryKeyError: string | null;
  isRegeneratingKey: boolean;
  onCopyRecoveryKey: () => void;
  onDownloadRecoveryKey: () => void;
  onRegenerateRecoveryKey: () => void;
  hasBiometrics?: boolean;
  onToggleBiometrics: () => void;
}

export function ProfileSecurityExtras({
  recoveryKeyHint,
  generatedRecoveryKey,
  copiedRecoveryKey,
  downloadedRecoveryKey,
  recoveryKeyError,
  isRegeneratingKey,
  onCopyRecoveryKey,
  onDownloadRecoveryKey,
  onRegenerateRecoveryKey,
  hasBiometrics,
  onToggleBiometrics
}: ProfileSecurityExtrasProps) {
  const { t } = useTranslation('authDomain');

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
            <KeyRound className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {t('profileRecoveryKeyHeading')}
          </h3>
          <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            {recoveryKeyHint ?? t('profileRecoveryKeyNone')}
          </span>
        </div>
        <p className="mb-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t('profileRecoveryKeyDesc')}
        </p>

        {generatedRecoveryKey ? (
          <div className="mb-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/60 dark:bg-amber-950/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-amber-900 dark:text-amber-200">
                {t('profileRecoveryKeyGenerated')}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={onCopyRecoveryKey}
                  className="inline-flex min-h-8 items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100"
                >
                  {copiedRecoveryKey ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                      {t('onboardingRecoveryKeyCopied')}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      {t('profileCopyShort')}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onDownloadRecoveryKey}
                  className="inline-flex min-h-8 items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100"
                >
                  {downloadedRecoveryKey ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                      {t('onboardingRecoveryKeyDownloaded')}
                    </>
                  ) : (
                    <>
                      <Download className="h-3 w-3" aria-hidden="true" />
                      {t('onboardingRecoveryKeyDownload')}
                    </>
                  )}
                </button>
              </div>
            </div>
            <p className="mt-1.5 select-all rounded-xl bg-white px-3 py-2 text-center font-mono text-sm font-bold tracking-wider text-slate-900">
              {generatedRecoveryKey}
            </p>
          </div>
        ) : null}

        {recoveryKeyError ? (
          <p role="alert" className="mb-2 text-xs font-medium text-red-600 dark:text-red-400">
            {recoveryKeyError}
          </p>
        ) : null}

        <Button
          type="button"
          variant="secondary"
          fullWidth
          disabled={isRegeneratingKey}
          onClick={onRegenerateRecoveryKey}
        >
          <RefreshCw
            className={`h-4 w-4 ${isRegeneratingKey ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          {isRegeneratingKey ? t('profileGeneratingKey') : t('profileRegenerateKeyButton')}
        </Button>
      </div>

      {typeof browserSupportsWebAuthn === 'function' && browserSupportsWebAuthn() ? (
        <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
            <Fingerprint className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {t('profileBiometricsHeading')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {hasBiometrics
              ? t('profileBiometricsEnabledDesc')
              : t('profileBiometricsDisabledDesc')}
          </p>
          <Button type="button" variant="secondary" fullWidth onClick={onToggleBiometrics}>
            <Fingerprint className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {hasBiometrics ? t('profileBiometricsDisableButton') : t('profileBiometricsEnableButton')}
          </Button>
        </div>
      ) : null}
    </>
  );
}

```

---

## `frontend/src/features/auth/profile/ProfileSecuritySection.tsx`

```tsx
import { type FormEvent, useEffect, useState } from 'react';
import { Eye, EyeOff, HardDrive } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { Button } from '../../../components/ui/Button';
import { getApiErrorMessage } from '../../../services/api';
import {
  regenerateRecoveryKey,
  registerBiometrics,
  removeBiometrics,
  updatePassword
} from '../../../services/auth.service';
import { useAuthStore } from '../../../store/useAuthStore';
import { downloadRecoveryKeyFile, validateStrongPassword } from '../../../utils/format';
import { ProfileDangerZone } from './ProfileDangerZone';
import { ProfileSecurityExtras } from './ProfileSecurityExtras';

export interface ProfileSecuritySectionProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDiagnostics: () => void;
  onProfileStatusChange: (status: string | null) => void;
  onProfileErrorChange: (error: string | null) => void;
}

export function ProfileSecuritySection({
  isOpen,
  onClose,
  onOpenDiagnostics,
  onProfileStatusChange,
  onProfileErrorChange
}: ProfileSecuritySectionProps) {
  const { t } = useTranslation('authDomain');
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
  const updateUser = useAuthStore((state) => state.updateUser);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const [generatedRecoveryKey, setGeneratedRecoveryKey] = useState<string | null>(null);
  const [recoveryKeyError, setRecoveryKeyError] = useState<string | null>(null);
  const [isRegeneratingKey, setIsRegeneratingKey] = useState(false);
  const [copiedRecoveryKey, setCopiedRecoveryKey] = useState(false);
  const [downloadedRecoveryKey, setDownloadedRecoveryKey] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setPasswordStatus(null);
      setPasswordError(null);
      setCurrentPassword('');
      setNewPassword('');
      setGeneratedRecoveryKey(null);
      setRecoveryKeyError(null);
      setCopiedRecoveryKey(false);
      setDownloadedRecoveryKey(false);
    }
  }, [isOpen]);

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordStatus(null);
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError(t('profileCurrentPasswordRequired'));
      return;
    }
    const passwordValidationErr = validateStrongPassword(newPassword);
    if (passwordValidationErr) {
      setPasswordError(passwordValidationErr);
      return;
    }

    setIsSavingPassword(true);
    try {
      const res = await updatePassword({ currentPassword, newPassword });
      if (res.token && user) {
        setSession(res.token, user);
      }
      setPasswordStatus(res.message);
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPasswordError(getApiErrorMessage(err, t('profilePasswordUpdateError')));
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleRegenerateRecoveryKey = async () => {
    setRecoveryKeyError(null);
    setCopiedRecoveryKey(false);
    setDownloadedRecoveryKey(false);
    setIsRegeneratingKey(true);
    try {
      const res = await regenerateRecoveryKey();
      updateUser(res.user);
      setGeneratedRecoveryKey(res.recoveryKey);
    } catch (err) {
      setRecoveryKeyError(
        getApiErrorMessage(err, t('profileRecoveryKeyError'))
      );
    } finally {
      setIsRegeneratingKey(false);
    }
  };

  const handleCopyRecoveryKey = async () => {
    if (!generatedRecoveryKey) return;
    try {
      await navigator.clipboard?.writeText(generatedRecoveryKey);
    } catch {
      // Ignore les environnements sans presse-papiers actif
    }
    setCopiedRecoveryKey(true);
  };

  const handleDownloadRecoveryKey = () => {
    if (!generatedRecoveryKey) return;
    downloadRecoveryKeyFile(generatedRecoveryKey, user?.email);
    setDownloadedRecoveryKey(true);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            {t('profileChangePasswordHeading')}
          </h3>
          <button
            type="button"
            onClick={() => setShowPasswords((prev) => !prev)}
            aria-pressed={showPasswords}
            className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400"
          >
            {showPasswords ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showPasswords ? t('profileHidePasswords') : t('profileShowPasswords')}
          </button>
        </div>

        <form method="post" onSubmit={handlePasswordSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="profile-current-password"
              className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('profileCurrentPasswordLabel')}
            </label>
            <input
              id="profile-current-password"
              name="currentPassword"
              type={showPasswords ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>

          <div>
            <label
              htmlFor="profile-new-password"
              className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('profileNewPasswordLabel')}
            </label>
            <input
              id="profile-new-password"
              name="newPassword"
              type={showPasswords ? 'text' : 'password'}
              autoComplete="new-password"
              minLength={8}
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {t('profileNewPasswordHint')}
            </p>
          </div>

          {passwordError ? (
            <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
              {passwordError}
            </p>
          ) : null}
          {passwordStatus ? (
            <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {passwordStatus}
            </p>
          ) : null}

          <Button type="submit" variant="secondary" fullWidth disabled={isSavingPassword}>
            {isSavingPassword ? t('profileUpdatingPassword') : t('profileUpdatePasswordButton')}
          </Button>
        </form>
      </div>

      <ProfileSecurityExtras
        recoveryKeyHint={user?.recoveryKeyHint}
        generatedRecoveryKey={generatedRecoveryKey}
        copiedRecoveryKey={copiedRecoveryKey}
        downloadedRecoveryKey={downloadedRecoveryKey}
        recoveryKeyError={recoveryKeyError}
        isRegeneratingKey={isRegeneratingKey}
        onCopyRecoveryKey={() => void handleCopyRecoveryKey()}
        onDownloadRecoveryKey={handleDownloadRecoveryKey}
        onRegenerateRecoveryKey={() => void handleRegenerateRecoveryKey()}
        hasBiometrics={user?.hasBiometrics}
        onToggleBiometrics={async () => {
          onProfileStatusChange(null);
          onProfileErrorChange(null);
          try {
            const res = user?.hasBiometrics
              ? await removeBiometrics()
              : await registerBiometrics();
            updateUser(res.user);
            onProfileStatusChange(
              res.user.hasBiometrics
                ? t('profileBiometricsActivatedStatus')
                : t('profileBiometricsDeactivatedStatus')
            );
          } catch (err) {
            onProfileErrorChange(
              getApiErrorMessage(err, t('profileBiometricsConfigError'))
            );
          }
        }}
      />

      <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Application & Mode Hors-Ligne
        </p>
        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={onOpenDiagnostics}
        >
          <HardDrive className="h-4 w-4 text-eparnio-violet" aria-hidden="true" />
          Diagnostics & Stockage (PWA)
        </Button>
      </div>

      <div className="border-t border-rose-200/70 pt-3 dark:border-rose-900/50">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
          {t('profileDangerZoneSectionTitle')}
        </p>
        <ProfileDangerZone onClose={onClose} />
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/auth/screen/AuthLoginExtras.tsx`

```tsx
import { Fingerprint } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

interface AuthRememberAndForgotRowProps {
  rememberMe: boolean;
  onRememberMeChange: (checked: boolean) => void;
  onForgotPassword: () => void;
}

export function AuthRememberAndForgotRow({
  rememberMe,
  onRememberMeChange,
  onForgotPassword
}: AuthRememberAndForgotRowProps) {
  const { t } = useTranslation('authDomain');

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <label
        htmlFor="login-remember-me"
        className="inline-flex min-h-11 cursor-pointer select-none items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"
      >
        <input
          id="login-remember-me"
          name="rememberMe"
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => onRememberMeChange(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-violet-600 accent-violet-600 focus:ring-2 focus:ring-violet-200"
        />
        <span>{t('authRememberMe')}</span>
      </label>
      <button
        type="button"
        onClick={onForgotPassword}
        className="min-h-11 px-1 text-xs font-semibold text-violet-600 hover:underline"
      >
        {t('authForgotPasswordLink')}
      </button>
    </div>
  );
}

interface AuthBiometricsButtonProps {
  disabled: boolean;
  onClick: () => void;
}

export function AuthBiometricsButton({ disabled, onClick }: AuthBiometricsButtonProps) {
  const { t } = useTranslation('authDomain');

  return (
    <Button
      type="button"
      variant="secondary"
      fullWidth
      disabled={disabled}
      onClick={onClick}
    >
      <Fingerprint className="h-4 w-4 text-violet-600" aria-hidden="true" />
      {t('authBiometricsLoginButton')}
    </Button>
  );
}

```

---

## `frontend/src/features/auth/screen/AuthModeHeader.tsx`

```tsx
import { KeyRound } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { AuthMode } from './authScreen.utils';

interface AuthModeHeaderProps {
  mode: AuthMode;
  onSwitchMode: (nextMode: AuthMode) => void;
}

export function AuthModeHeader({ mode, onSwitchMode }: AuthModeHeaderProps) {
  const { t } = useTranslation('authDomain');

  if (mode === 'reset-password') {
    return (
      <div className="mb-5 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-50">
          <KeyRound className="h-5 w-5 text-violet-600" aria-hidden="true" />
          {t('authResetPasswordHeading')}
        </h2>
        <button
          type="button"
          onClick={() => onSwitchMode('login')}
          className="min-h-11 px-2 text-sm font-semibold text-violet-600 hover:underline"
        >
          {t('authBackButton')}
        </button>
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={t('authTablistAriaLabel')}
      className="mb-5 grid grid-cols-2 rounded-2xl bg-slate-100 p-1"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'login'}
        onClick={() => onSwitchMode('login')}
        className={`min-h-11 rounded-xl text-sm font-semibold transition-colors ${
          mode === 'login'
            ? 'bg-white text-violet-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        {t('authTabLogin')}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'register'}
        onClick={() => onSwitchMode('register')}
        className={`min-h-11 rounded-xl text-sm font-semibold transition-colors ${
          mode === 'register'
            ? 'bg-white text-violet-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        {t('authTabRegister')}
      </button>
    </div>
  );
}

```

---

## `frontend/src/features/auth/screen/AuthPasswordField.tsx`

```tsx
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { AuthMode } from './authScreen.utils';

interface AuthPasswordFieldProps {
  mode: AuthMode;
  password: string;
  showPassword: boolean;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  onToggleShowPassword: () => void;
}

export function AuthPasswordField({
  mode,
  password,
  showPassword,
  error,
  onChange,
  onBlur,
  onToggleShowPassword
}: AuthPasswordFieldProps) {
  const { t } = useTranslation('authDomain');

  const passwordInputId = mode === 'login' ? 'current-password' : 'new-password';
  const passwordInputName = mode === 'login' ? 'password' : 'new-password';
  const passwordAutoComplete = mode === 'login' ? 'current-password' : 'new-password';

  return (
    <div>
      <label
        htmlFor={passwordInputId}
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {mode === 'reset-password' ? t('authNewPasswordLabel') : t('authPasswordLabel')}
      </label>
      <div className="relative">
        <Lock
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id={passwordInputId}
          name={passwordInputName}
          type={showPassword ? 'text' : 'password'}
          autoComplete={passwordAutoComplete}
          minLength={mode === 'login' ? undefined : 8}
          required
          enterKeyHint="done"
          value={password}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? 'password-error'
              : mode !== 'login'
                ? 'password-constraints'
                : undefined
          }
          placeholder="••••••••"
          className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
        />
        <button
          type="button"
          aria-pressed={showPassword}
          aria-label={
            showPassword ? t('authHidePasswordAriaLabel') : t('authShowPasswordAriaLabel')
          }
          onClick={onToggleShowPassword}
          className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/60"
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {mode !== 'login' ? (
        <p id="password-constraints" className="mt-1 text-xs text-slate-500">
          {t('authPasswordConstraints')}
        </p>
      ) : null}
      {error ? (
        <p id="password-error" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

```

---

## `frontend/src/features/auth/screen/AuthRegisterIdentityFields.tsx`

```tsx
import { User } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { AVATAR_EMOJIS } from './authScreen.utils';

interface AuthRegisterIdentityFieldsProps {
  avatarEmoji: string;
  displayName: string;
  displayNameError?: string;
  onAvatarChange: (emoji: string) => void;
  onDisplayNameChange: (value: string) => void;
  onDisplayNameBlur: () => void;
}

export function AuthRegisterIdentityFields({
  avatarEmoji,
  displayName,
  displayNameError,
  onAvatarChange,
  onDisplayNameChange,
  onDisplayNameBlur
}: AuthRegisterIdentityFieldsProps) {
  const { t } = useTranslation('authDomain');

  return (
    <>
      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">{t('authYourAvatar')}</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('authAvatarAriaLabel')}>
          {AVATAR_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              role="radio"
              aria-checked={avatarEmoji === emoji}
              aria-label={t('authAvatarEmojiAriaLabel', { emoji })}
              onClick={() => onAvatarChange(emoji)}
              className={`flex h-11 w-11 items-center justify-center rounded-full text-xl transition-transform ${
                avatarEmoji === emoji
                  ? 'bg-[#8B3DFF] ring-2 ring-violet-600 ring-offset-2 scale-105'
                  : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="display-name"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          {t('authDisplayNameLabel')}
        </label>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="display-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            enterKeyHint="next"
            value={displayName}
            onChange={(e) => onDisplayNameChange(e.target.value)}
            onBlur={onDisplayNameBlur}
            aria-invalid={Boolean(displayNameError)}
            aria-describedby={displayNameError ? 'display-name-error' : undefined}
            placeholder={t('authDisplayNamePlaceholder')}
            className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
          />
        </div>
        {displayNameError ? (
          <p id="display-name-error" className="mt-1 text-xs font-medium text-red-600">
            {displayNameError}
          </p>
        ) : null}
      </div>
    </>
  );
}

```

---

## `frontend/src/features/auth/screen/AuthResetRecoveryField.tsx`

```tsx
import { ShieldCheck } from 'lucide-react';
import { useTranslation } from '../../../i18n';

interface AuthResetRecoveryFieldProps {
  value: string;
  error?: string;
  isSubmitting: boolean;
  isRequestingEmailCode: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
  onRequestEmailCode: () => void;
}

export function AuthResetRecoveryField({
  value,
  error,
  isSubmitting,
  isRequestingEmailCode,
  onChange,
  onBlur,
  onRequestEmailCode
}: AuthResetRecoveryFieldProps) {
  const { t } = useTranslation('authDomain');

  return (
    <div>
      <label
        htmlFor="reset-recovery-key"
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {t('authRecoveryKeyLabel')}
      </label>
      <div className="relative">
        <ShieldCheck
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id="reset-recovery-key"
          name="recoveryKey"
          type="text"
          autoComplete="off"
          required
          enterKeyHint="next"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'recovery-key-error' : 'recovery-key-hint'}
          placeholder={t('authRecoveryKeyPlaceholder')}
          className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
        />
      </div>
      <p id="recovery-key-hint" className="mt-1 text-xs text-slate-500">
        {t('authRecoveryKeyHint')}
      </p>
      <button
        type="button"
        disabled={isRequestingEmailCode || isSubmitting}
        onClick={onRequestEmailCode}
        className="mt-1.5 inline-flex min-h-9 items-center text-xs font-semibold text-violet-600 hover:underline disabled:opacity-50"
      >
        {isRequestingEmailCode
          ? t('authSendingEmailCode')
          : t('authRequestEmailCode')}
      </button>
      {error ? (
        <p id="recovery-key-error" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

```

---

## `frontend/src/features/auth/screen/authScreen.utils.ts`

```ts
export type AuthMode = 'login' | 'register' | 'reset-password';

export interface FieldErrors {
  displayName?: string;
  email?: string;
  recoveryKey?: string;
  password?: string;
}

export const AVATAR_EMOJIS = [
  '🧑', '👩', '👨', '🧔', '👩‍💻', '👨‍💻', '🦊', '🐱',
  '🐶', '🐼', '🦁', '🦉', '🚀', '🌟', '💼', '🎯'
];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const REMEMBERED_EMAIL_STORAGE_KEY = 'eparnio_remembered_email';

export function readRememberedEmail(): string {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function persistRememberedEmail(shouldRemember: boolean, value: string): void {
  try {
    const trimmed = value.trim();
    if (shouldRemember && trimmed) {
      localStorage.setItem(REMEMBERED_EMAIL_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(REMEMBERED_EMAIL_STORAGE_KEY);
    }
  } catch {
    // Ignorer si localStorage est indisponible
  }
}

```

---

## `frontend/src/features/savings/GoalContributionSheet.tsx`

```tsx
import { RefreshCw, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useId, useMemo, useState } from "react";
import { BottomSheet } from "../../components/ui/BottomSheet";
import { Button } from "../../components/ui/Button";
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString
} from "../../components/ui/NumericKeypad";
import { useTranslation } from "../../i18n";
import type { CreateEnvelopePayload } from "../../services/envelope.service";
import type { BudgetMember, EnvelopeItem, SavingsGoalItem } from "../../types/budget.types";
import { formatCurrency, toDateInputValue } from "../../utils/format";
import {
  AmountHeroField,
  DateCardField,
  MemberPayerSelector
} from "../budget/SharedFormFields";

export interface GoalContributionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoalItem | null;
  currentRemainingToAllocate: number;
  defaultDate?: string;
  initialContribution?: EnvelopeItem | null;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isSubmitting?: boolean;
  onSubmit: (payload: CreateEnvelopePayload) => Promise<void> | void;
  onDelete?: (envelopeId: string) => Promise<void> | void;
}

/**
 * Tiroir de saisie ou modification d'un versement d'épargne mensuel relié à un objectif (`linkedGoalId`)
 * avec pavé numérique tactile et calcul en direct de « Restant à répartir ».
 */
export function GoalContributionSheet({
  isOpen,
  onClose,
  goal,
  currentRemainingToAllocate,
  defaultDate,
  initialContribution,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isSubmitting = false,
  onSubmit,
  onDelete
}: GoalContributionSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const isEditing = Boolean(initialContribution);
  const resolvedDefaultDate = useMemo(
    () => defaultDate ?? toDateInputValue(new Date()),
    [defaultDate]
  );

  const [amountInput, setAmountInput] = useState('');
  const [name, setName] = useState('');
  const [dateValue, setDateValue] = useState(resolvedDefaultDate);
  const [isRecurring, setIsRecurring] = useState(false);
  const [memberId, setMemberId] = useState<string | undefined>(currentUserId);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nameInputId = useId();
  const recurringCheckboxId = useId();

  useEffect(() => {
    if (!isOpen || !goal) return;

    if (initialContribution) {
      setAmountInput(formatAmountToKeypadString(initialContribution.allocatedAmount));
      setName(initialContribution.name);
      setDateValue(toDateInputValue(initialContribution.date));
      setIsRecurring(initialContribution.isRecurring);
      setMemberId(initialContribution.memberId ?? currentUserId);
    } else {
      setAmountInput('');
      setName(t('contributionDefaultName', { name: goal.name }));
      setDateValue(resolvedDefaultDate);
      setIsRecurring(false);
      setMemberId(currentUserId);
    }
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [isOpen, goal, initialContribution, resolvedDefaultDate, currentUserId]);

  const numericAmount = parseAmountString(amountInput);

  const projectedRemainingToAllocate = useMemo(() => {
    const previousContribution = initialContribution ? initialContribution.allocatedAmount : 0;
    const raw = currentRemainingToAllocate + previousContribution - numericAmount;
    return Math.round((raw + Number.EPSILON) * 100) / 100;
  }, [currentRemainingToAllocate, initialContribution, numericAmount]);

  if (!goal) {
    return null;
  }

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (numericAmount <= 0) {
      setErrorMessage(t('amountMustBePositive'));
      return;
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage(t('contributionNameRequired'));
      return;
    }

    try {
      await onSubmit({
        pillar: 'savings',
        linkedGoalId: goal.id,
        name: trimmedName,
        icon: goal.icon,
        color: goal.color,
        allocatedAmount: numericAmount,
        date: new Date(`${dateValue}T12:00:00.000Z`).toISOString(),
        isRecurring,
        isPaid: true,
        ...(isSharedBudget && memberId ? { memberId } : {})
      });
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('contributionSaveError')
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialContribution || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialContribution.id);
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('contributionDeleteError')
      );
    }
  };

  const formId = 'goal-contribution-form';

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? t('contributionEditTitle') : t('contributionAddTitle', { name: goal.name })}
      errorMessage={errorMessage}
      footer={
        <div className="space-y-2">
          <Button type="submit" form={formId} variant="primary" fullWidth disabled={isSubmitting}>
            {isSubmitting ? t('saving') : isEditing ? t('save') : t('add')}
          </Button>

          {isEditing && onDelete && (
            <div>
              {!isConfirmingDelete ? (
                <Button
                  type="button"
                  variant="danger"
                  fullWidth
                  disabled={isSubmitting}
                  onClick={() => setIsConfirmingDelete(true)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t('delete')}
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={() => setIsConfirmingDelete(false)}
                  >
                    {t('cancel')}
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={handleConfirmDelete}
                  >
                    {t('confirmDelete')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      }
    >
      <form
        id={formId}
        method="post"
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        <div className="flex items-center justify-center gap-3 pt-1" aria-hidden="true">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100/85 text-xl shadow-sm ring-4 ring-blue-100/40">
            🐷
          </span>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100/90 text-2xl shadow-sm ring-4 ring-orange-100/50">
            {goal.icon}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100/85 text-xl shadow-sm ring-4 ring-emerald-100/40">
            💶
          </span>
        </div>

        <AmountHeroField
          value={amountInput}
          onChange={setAmountInput}
          subtitle={t('remainingToAllocate', { amount: formatCurrency(projectedRemainingToAllocate) })}
          subtitleTone={
            projectedRemainingToAllocate < 0
              ? 'red'
              : Math.abs(projectedRemainingToAllocate) < 0.01
                ? 'emerald'
                : 'neutral'
          }
          subtitleTestId="live-savings-remaining-to-allocate"
        />

        <NumericKeypad value={amountInput} onChange={setAmountInput} />

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <label htmlFor={nameInputId} className="block text-xs font-semibold text-slate-500">
              {t('nameLabel')}
            </label>
            <input
              id={nameInputId}
              type="text"
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t('contributionDefaultName', { name: goal.name })}
              className="mt-1 min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
          </div>

          <DateCardField value={dateValue} onChange={setDateValue} />

          <label
            htmlFor={recurringCheckboxId}
            className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{t('addEveryMonth')}</p>
                <p className="text-xs text-slate-500">{t('automaticContributionFree')}</p>
              </div>
            </div>
            <input
              id={recurringCheckboxId}
              type="checkbox"
              checked={isRecurring}
              onChange={(event) => setIsRecurring(event.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
          </label>

          {isSharedBudget && (
            <MemberPayerSelector
              label={t('contributedBy')}
              members={members}
              selectedMemberId={memberId}
              currentUserId={currentUserId}
              onSelect={setMemberId}
            />
          )}
        </div>

      </form>
    </BottomSheet>
  );
}


```

---

## `frontend/src/features/savings/GoalDetailSheet.tsx`

```tsx
export { GoalFormSheet, type GoalFormSheetProps } from "./GoalFormSheet";
export { GoalContributionSheet, type GoalContributionSheetProps } from "./GoalContributionSheet";
export { GoalWithdrawalSheet, type GoalWithdrawalSheetProps } from "./GoalWithdrawalSheet";

```

---

## `frontend/src/features/savings/GoalForecastSheet.tsx`

```tsx
import { CalendarClock, Minus, Plus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { SavingsGoalItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { computeGoalForecast } from '../../utils/goalForecast';

export interface GoalForecastSheetProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoalItem | null;
  monthlySaved: number;
  onApplyContribution?: (goal: SavingsGoalItem) => void;
}

/**
 * Tiroir Mobile-First (ancré par le bas via BottomSheet) permettant de simuler
 * l'impact d'un versement mensuel sur la date d'atteinte d'un objectif d'épargne.
 */
export function GoalForecastSheet({
  isOpen,
  onClose,
  goal,
  monthlySaved,
  onApplyContribution
}: GoalForecastSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const initialPace = Math.max(10, Math.round(monthlySaved > 0 ? monthlySaved : 50));
  const [simulatedAmount, setSimulatedAmount] = useState<number>(initialPace);

  useEffect(() => {
    if (isOpen && goal) {
      setSimulatedAmount(Math.max(10, Math.round(monthlySaved > 0 ? monthlySaved : 50)));
    }
  }, [isOpen, goal, monthlySaved]);

  if (!goal) {
    return null;
  }

  const maxSlider = Math.max(
    500,
    Math.ceil(Math.max(goal.targetAmount - goal.currentAmount, monthlySaved * 3, 500) / 50) * 50
  );

  const forecast = computeGoalForecast({
    targetAmount: goal.targetAmount,
    currentAmount: goal.currentAmount,
    monthlySaved,
    deadline: goal.deadline,
    simulatedMonthlyAmount: simulatedAmount
  });

  const deltaVsCurrent = Math.round(simulatedAmount - monthlySaved);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('forecastTitle', { name: goal.name })}>
      <div className="space-y-4 pb-6">
        {/* Rappel de l'objectif */}
        <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
          <div className="flex items-center gap-2.5">
            <span className="text-xl" aria-hidden="true">
              {goal.icon}
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-50">{goal.name}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('forecastRemainingPrefix')}{' '}
                <strong data-sensitive-amount="true" className="tabular-nums">
                  {formatCurrency(forecast.remainingAmount)}
                </strong>
              </p>
            </div>
          </div>
          <span
            data-sensitive-amount="true"
            className="text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200"
          >
            {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
          </span>
        </div>

        {/* Résultat projeté en direct */}
        <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4 text-center dark:border-violet-900/50 dark:bg-violet-950/30">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            <span>{t('forecastEstimatedDate')}</span>
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
            {forecast.estimatedDateLabel ?? '—'}
          </p>
          {forecast.monthsRemaining !== null && forecast.monthsRemaining > 0 ? (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t('forecastInMonths', { count: forecast.monthsRemaining })}
            </p>
          ) : null}

          {forecast.monthsSavedVsBase > 0 ? (
            <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t('forecastMonthsSaved', { count: forecast.monthsSavedVsBase })}
            </p>
          ) : null}

          {forecast.requiredMonthlyForDeadline !== null ? (
            <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
              {t('forecastRequiredMonthlyPrefix')}{' '}
              <strong data-sensitive-amount="true" className="tabular-nums">
                {t('forecastPerMonth', { amount: formatCurrency(forecast.requiredMonthlyForDeadline) })}
              </strong>
            </p>
          ) : null}
        </div>

        {/* Curseur interactif */}
        <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {t('forecastSimulatedMonthly')}
            </span>
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              <span data-sensitive-amount="true">
                {t('forecastPerMonth', { amount: formatCurrency(simulatedAmount) })}
              </span>
              {monthlySaved > 0 && deltaVsCurrent !== 0 ? (
                <span
                  className={`ml-1 text-[11px] ${
                    deltaVsCurrent > 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  ({deltaVsCurrent > 0 ? '+' : ''}
                  {deltaVsCurrent} €)
                </span>
              ) : null}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={simulatedAmount <= 10}
              onClick={() => setSimulatedAmount((prev) => Math.max(10, prev - 10))}
              aria-label={t('forecastDecreaseAria')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <input
              type="range"
              min={10}
              max={maxSlider}
              step={10}
              value={simulatedAmount}
              aria-label={t('forecastSimulatedMonthly')}
              onChange={(e) => setSimulatedAmount(Number(e.target.value))}
              className="h-2 flex-1 cursor-pointer accent-violet-600"
            />

            <button
              type="button"
              disabled={simulatedAmount >= maxSlider}
              onClick={() => setSimulatedAmount((prev) => Math.min(maxSlider, prev + 10))}
              aria-label={t('forecastIncreaseAria')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {onApplyContribution ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onApplyContribution(goal);
            }}
            className="min-h-12 w-full rounded-2xl bg-eparnio-blue py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
          >
            {t('forecastApplyNow')}
          </button>
        ) : null}
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/savings/GoalFormSheet.tsx`

```tsx
import { useQuery } from "@tanstack/react-query";
import { Calendar, ChevronDown, PiggyBank, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useId, useState } from "react";
import { BottomSheet } from "../../components/ui/BottomSheet";
import { Button } from "../../components/ui/Button";
import { DropdownSelect } from "../../components/ui/DropdownSelect";
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString,
  sanitizeTypedAmount
} from "../../components/ui/NumericKeypad";
import { useTranslation } from "../../i18n";
import type { CreateGoalPayload } from "../../services/goal.service";
import { fetchBudgetNetWorth } from "../../services/netWorth.service";
import type { SavingsGoalItem } from "../../types/budget.types";
import { formatCurrency, formatFullDate, toDateInputValue } from "../../utils/format";
import {
  AmountHeroField,
  ColorSwatchPicker,
  IconAppearanceCard
} from "../budget/SharedFormFields";
import { computeSinkingFundInfo } from "./sinkingFund";

const GOAL_EMOJIS = [
  "🐷", "✈️", "🏠", "🛡️", "🚗", "💍", "🎓", "🌴", "💻", "🎁", "🛟", "🚀"
] as const;

const GOAL_PRESETS = [
  { id: 'emergency', fr: 'Précaution', en: 'Emergency fund', icon: '🛡️', color: '#16A34A' },
  { id: 'vacation', fr: 'Vacances', en: 'Vacation', icon: '✈️', color: '#2563EB' },
  { id: 'home', fr: 'Apport', en: 'Home deposit', icon: '🏠', color: '#7C3AED' },
  { id: 'car', fr: 'Voiture', en: 'Car', icon: '🚗', color: '#F97316' },
  { id: 'gifts', fr: 'Cadeaux', en: 'Gifts', icon: '🎁', color: '#EC4899' }
] as const;

export interface GoalFormSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId?: string;
  initialGoal?: SavingsGoalItem | null;
  isSubmitting?: boolean;
  onSubmit: (payload: CreateGoalPayload) => Promise<void> | void;
  onDelete?: (goalId: string) => Promise<void> | void;
}

/**
 * Tiroir de création, édition ou suppression d'un objectif d'épargne (calibré sur Finzee).
 */
export function GoalFormSheet({
  isOpen,
  onClose,
  budgetId,
  initialGoal,
  isSubmitting = false,
  onSubmit,
  onDelete
}: GoalFormSheetProps) {
  const { t, language } = useTranslation('savingsSharedDomain');
  const isEn = language === 'en';
  const isEditing = Boolean(initialGoal);
  const [targetInput, setTargetInput] = useState('');
  const [name, setName] = useState('');
  const [initialAmountInput, setInitialAmountInput] = useState('');
  const [deadlineValue, setDeadlineValue] = useState('');
  const [assetAccountId, setAssetAccountId] = useState('');
  const [showOptions, setShowOptions] = useState(false);

  const { data: netWorth } = useQuery({
    queryKey: ['net-worth', budgetId],
    queryFn: () => fetchBudgetNetWorth(budgetId!),
    enabled: isOpen && Boolean(budgetId),
  });
  const [icon, setIcon] = useState('🐷');
  const [color, setColor] = useState('#16A34A');
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formId = useId();
  const nameInputId = useId();
  const initialInputId = useId();
  const deadlineInputId = useId();

  useEffect(() => {
    if (!isOpen) return;

    if (initialGoal) {
      setTargetInput(formatAmountToKeypadString(initialGoal.targetAmount));
      setName(initialGoal.name);
      setAssetAccountId(initialGoal.assetAccountId ?? '');
      setInitialAmountInput(
        initialGoal.initialAmount > 0
          ? formatAmountToKeypadString(initialGoal.initialAmount)
          : ''
      );
      setDeadlineValue(initialGoal.deadline ? toDateInputValue(initialGoal.deadline) : '');
      setIcon(initialGoal.icon || '🐷');
      setColor(initialGoal.color || '#16A34A');
      setShowOptions(true);
    } else {
      setTargetInput('');
      setName('');
      setAssetAccountId('');
      setInitialAmountInput('');
      setDeadlineValue('');
      setIcon('🐷');
      setColor('#16A34A');
      setShowOptions(false);
    }
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [isOpen, initialGoal]);

  const numericTarget = parseAmountString(targetInput);
  const numericInitial = parseAmountString(initialAmountInput);
  const remainingToReach = Math.max(
    0,
    Math.round((numericTarget - numericInitial + Number.EPSILON) * 100) / 100
  );

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (numericTarget <= 0) {
      setErrorMessage(t('goalTargetMustBePositive'));
      return;
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage(t('goalNameRequired'));
      return;
    }

    try {
      await onSubmit({
        name: trimmedName,
        targetAmount: numericTarget,
        initialAmount: numericInitial,
        icon,
        color,
        assetAccountId: assetAccountId || null,
        deadline: deadlineValue ? new Date(`${deadlineValue}T12:00:00.000Z`).toISOString() : null
      });
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('goalSaveError')
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialGoal || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialGoal.id);
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('goalDeleteError')
      );
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? t('goalFormEditTitle') : t('goalFormAddTitle')}
      errorMessage={errorMessage}
      footer={
        <div className="space-y-2">
          <Button type="submit" form={formId} variant="primary" fullWidth disabled={isSubmitting}>
            {isSubmitting ? t('saving') : isEditing ? t('save') : t('add')}
          </Button>

          {isEditing && onDelete && (
            <div>
              {!isConfirmingDelete ? (
                <Button
                  type="button"
                  variant="danger"
                  fullWidth
                  disabled={isSubmitting}
                  onClick={() => setIsConfirmingDelete(true)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t('delete')}
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={() => setIsConfirmingDelete(false)}
                  >
                    {t('cancel')}
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={handleConfirmDelete}
                  >
                    {t('confirmDelete')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      }
    >
      <form
        id={formId}
        method="post"
        noValidate
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        <AmountHeroField
          value={targetInput}
          onChange={setTargetInput}
          subtitle={t('goalRemainingToReach', { amount: formatCurrency(remainingToReach) })}
          subtitleTone={remainingToReach === 0 && numericTarget > 0 ? 'emerald' : 'neutral'}
          subtitleTestId="live-goal-target-remaining"
        />

        <NumericKeypad value={targetInput} onChange={setTargetInput} />

        {!isEditing && (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={isEn ? 'Quick goal ideas' : 'Idées d’objectifs'}>
            {GOAL_PRESETS.map((preset) => {
              const label = isEn ? preset.en : preset.fr;
              const isSelected = name.trim().toLowerCase() === label.toLowerCase();
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setName(label);
                    setIcon(preset.icon);
                    setColor(preset.color);
                  }}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-eparnio-violet text-white shadow-sm'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200/80 hover:ring-violet-300 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700'
                  }`}
                >
                  <span aria-hidden="true">{preset.icon}</span>
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <label htmlFor={nameInputId} className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('nameLabel')}
            </label>
            <input
              id={nameInputId}
              type="text"
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t('goalNamePlaceholder')}
              className="mt-1 min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
          </div>

          <button
            type="button"
            aria-expanded={showOptions}
            onClick={() => setShowOptions((prev) => !prev)}
            className="flex min-h-11 w-full items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2">
              <span aria-hidden="true">{icon}</span>
              <span>{isEn ? 'Options & customization' : 'Options & personnalisation'}</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform ${showOptions ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {showOptions && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
                      <PiggyBank className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <label
                        htmlFor={initialInputId}
                        className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                      >
                        {t('goalInitialSavingsLabel')}
                      </label>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500">{t('goalBeforeEparnio')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      id={initialInputId}
                      type="text"
                      inputMode="decimal"
                      value={initialAmountInput}
                      placeholder="0,00"
                      onChange={(event) =>
                        setInitialAmountInput(sanitizeTypedAmount(event.target.value))
                      }
                      className="min-h-11 w-24 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-right text-base font-semibold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                    />
                    <span className="text-sm font-bold text-slate-500 dark:text-slate-400">€</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <label
                        htmlFor={deadlineInputId}
                        className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                      >
                        {t('goalDeadlineLabel')}
                      </label>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {deadlineValue
                          ? formatFullDate(`${deadlineValue}T12:00:00.000Z`)
                          : t('goalNoDeadline')}
                      </p>
                    </div>
                  </div>
                  <input
                    id={deadlineInputId}
                    type="date"
                    value={deadlineValue}
                    onChange={(event) => setDeadlineValue(event.target.value)}
                    className="min-h-11 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-medium text-slate-700 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  />
                </div>
                {netWorth && netWorth.accounts.length > 0 && (
                  <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-700">
                    <DropdownSelect
                      label={t('goalLinkedAccountLabel')}
                      emptyOptionLabel={t('goalNoLinkedAccount')}
                      value={assetAccountId}
                      onChange={setAssetAccountId}
                      options={netWorth.accounts
                        .filter((a) => a.category !== 'liability')
                        .map((a) => ({
                          value: a.id,
                          label: a.name,
                          icon: a.icon,
                          sublabel: `${a.currentBalance.toFixed(0)} €`,
                        }))}
                    />
                  </div>
                )}
                {(() => {
                  if (!deadlineValue || numericTarget <= 0) {
                    return null;
                  }
                  const info = computeSinkingFundInfo(
                    numericTarget,
                    initialGoal?.currentAmount ?? numericInitial,
                    `${deadlineValue}T12:00:00.000Z`
                  );
                  if (info.status === 'active') {
                    return (
                      <p className="mt-2 rounded-xl bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                        {t('goalSuggestedMonthly', { amount: formatCurrency(info.monthlySuggestedAmount) })}
                      </p>
                    );
                  }
                  return null;
                })()}
              </div>

              <IconAppearanceCard
                icon={icon}
                color={color}
                emojis={GOAL_EMOJIS}
                onSelectIcon={setIcon}
              />

              <ColorSwatchPicker selectedColor={color} onSelectColor={setColor} />
            </div>
          )}
        </div>

      </form>
    </BottomSheet>
  );
}


```

---

## `frontend/src/features/savings/GoalWithdrawalSheet.tsx`

```tsx
import { Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useId, useMemo, useState } from "react";
import { BottomSheet } from "../../components/ui/BottomSheet";
import { Button } from "../../components/ui/Button";
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString
} from "../../components/ui/NumericKeypad";
import { useTranslation } from "../../i18n";
import type { CreateGoalWithdrawalPayload } from "../../services/goal.service";
import type {
  BudgetMember,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from "../../types/budget.types";
import { formatCurrency, toDateInputValue } from "../../utils/format";
import {
  AmountHeroField,
  DateCardField,
  MemberPayerSelector
} from "../budget/SharedFormFields";

export interface GoalWithdrawalSheetProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoalItem | null;
  defaultDate?: string;
  initialWithdrawal?: SavingsWithdrawalItem | null;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isSubmitting?: boolean;
  onSubmit: (payload: CreateGoalWithdrawalPayload) => Promise<void> | void;
  onDelete?: (withdrawalId: string) => Promise<void> | void;
}

/**
 * Tiroir de saisie ou modification d'un retrait / utilisation d'une cagnotte d'épargne
 * sans impact sur le Reste à vivre du cycle budgétaire actif.
 */
export function GoalWithdrawalSheet({
  isOpen,
  onClose,
  goal,
  defaultDate,
  initialWithdrawal,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isSubmitting = false,
  onSubmit,
  onDelete
}: GoalWithdrawalSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const isEditing = Boolean(initialWithdrawal);
  const resolvedDefaultDate = useMemo(
    () => defaultDate ?? toDateInputValue(new Date()),
    [defaultDate]
  );

  const [amountInput, setAmountInput] = useState('');
  const [label, setLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [dateValue, setDateValue] = useState(resolvedDefaultDate);
  const [memberId, setMemberId] = useState<string | undefined>(currentUserId);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const labelInputId = useId();
  const notesInputId = useId();
  const notesHintId = useId();

  useEffect(() => {
    if (!isOpen || !goal) return;

    if (initialWithdrawal) {
      setAmountInput(formatAmountToKeypadString(initialWithdrawal.amount));
      setLabel(initialWithdrawal.label);
      setNotes(initialWithdrawal.notes ?? '');
      setDateValue(toDateInputValue(initialWithdrawal.date));
      setMemberId(initialWithdrawal.memberId ?? currentUserId);
    } else {
      setAmountInput('');
      setLabel('');
      setNotes('');
      setDateValue(resolvedDefaultDate);
      setMemberId(currentUserId);
    }
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [isOpen, goal, initialWithdrawal, resolvedDefaultDate, currentUserId]);

  const numericAmount = parseAmountString(amountInput);

  const { rawRemainingBalance, projectedBalance } = useMemo(() => {
    if (!goal) {
      return { rawRemainingBalance: 0, projectedBalance: 0 };
    }
    const baseAvailable = goal.currentAmount + (initialWithdrawal?.amount ?? 0);
    const raw = Math.round((baseAvailable - numericAmount + Number.EPSILON) * 100) / 100;
    return {
      rawRemainingBalance: raw,
      projectedBalance: Math.max(0, raw)
    };
  }, [goal, initialWithdrawal, numericAmount]);

  if (!goal) {
    return null;
  }

  const isOverBalance = rawRemainingBalance < 0;
  const subtitleText = isOverBalance
    ? t('withdrawalOverBalance', { amount: formatCurrency(Math.abs(rawRemainingBalance)) })
    : t('withdrawalProjectedBalance', { amount: formatCurrency(projectedBalance) });

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (numericAmount <= 0) {
      setErrorMessage(t('amountMustBePositive'));
      return;
    }

    const trimmedLabel = label.trim();
    if (!trimmedLabel) {
      setErrorMessage(t('withdrawalLabelRequired'));
      return;
    }

    const trimmedNotes = notes.trim();
    const shouldSendNotes =
      trimmedNotes.length > 0 || (isEditing && Boolean(initialWithdrawal?.notes));

    try {
      await onSubmit({
        amount: numericAmount,
        label: trimmedLabel,
        date: new Date(`${dateValue}T12:00:00.000Z`).toISOString(),
        ...(isSharedBudget && memberId ? { memberId } : {}),
        ...(shouldSendNotes ? { notes: trimmedNotes } : {})
      });
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('withdrawalSaveError')
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialWithdrawal || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialWithdrawal.id);
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : t('withdrawalDeleteError')
      );
    }
  };

  const formId = 'goal-withdrawal-form';

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? t('withdrawalEditTitle') : t('withdrawalAddTitle', { name: goal.name })}
      errorMessage={errorMessage}
      footer={
        <div className="space-y-2">
          <Button type="submit" form={formId} variant="primary" fullWidth disabled={isSubmitting}>
            {isSubmitting ? t('saving') : isEditing ? t('save') : t('withdrawAction')}
          </Button>

          {isEditing && onDelete && (
            <div>
              {!isConfirmingDelete ? (
                <Button
                  type="button"
                  variant="danger"
                  fullWidth
                  disabled={isSubmitting}
                  onClick={() => setIsConfirmingDelete(true)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t('delete')}
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={() => setIsConfirmingDelete(false)}
                  >
                    {t('cancel')}
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={handleConfirmDelete}
                  >
                    {t('confirmDelete')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      }
    >
      <form
        id={formId}
        method="post"
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-amber-50/70 via-orange-50/35 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        <div className="flex items-center justify-center gap-3 pt-1" aria-hidden="true">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100/85 text-xl shadow-sm ring-4 ring-blue-100/40">
            🐷
          </span>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100/90 text-2xl shadow-sm ring-4 ring-orange-100/50">
            {goal.icon}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100/90 text-xl shadow-sm ring-4 ring-amber-100/45">
            💸
          </span>
        </div>

        <AmountHeroField
          value={amountInput}
          onChange={setAmountInput}
          subtitle={subtitleText}
          subtitleTone={isOverBalance ? 'red' : numericAmount > 0 ? 'emerald' : 'neutral'}
          subtitleTestId="live-goal-withdrawal-balance"
        />

        <p className="rounded-2xl bg-white/80 px-3.5 py-2 text-center text-[11px] font-medium text-slate-600 shadow-sm dark:bg-slate-800/70 dark:text-slate-300">
          {t('withdrawalNoImpactNote')}
        </p>

        <NumericKeypad value={amountInput} onChange={setAmountInput} />

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <label
              htmlFor={labelInputId}
              className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              {t('nameLabel')}
            </label>
            <input
              id={labelInputId}
              name="label"
              type="text"
              maxLength={100}
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              placeholder={t('withdrawalLabelPlaceholder')}
              className="mt-1 min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
          </div>

          <DateCardField value={dateValue} onChange={setDateValue} />

          <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <label
              htmlFor={notesInputId}
              className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              {t('withdrawalNotesLabel')}
            </label>
            <textarea
              id={notesInputId}
              name="notes"
              rows={2}
              maxLength={300}
              value={notes}
              aria-describedby={notesHintId}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={t('withdrawalNotesPlaceholder')}
              className="mt-1 w-full resize-y bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
            <p
              id={notesHintId}
              className="mt-1 text-right text-[11px] font-medium tabular-nums text-slate-400 dark:text-slate-500"
            >
              {notes.length} / 300
            </p>
          </div>

          {isSharedBudget && (
            <MemberPayerSelector
              label={t('withdrawalUsedBy')}
              members={members}
              selectedMemberId={memberId}
              currentUserId={currentUserId}
              onSelect={setMemberId}
            />
          )}
        </div>

      </form>
    </BottomSheet>
  );
}


```

---

## `frontend/src/features/savings/SavingsGoalCard.tsx`

```tsx
import { ChevronDown, Minus, MoreVertical, Pencil, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { resolvePastelTheme } from '../../components/ui/PastelEnvelopeCard';
import {
  getNextMilestone,
  MilestoneProgressBar
} from '../../components/ui/MilestoneProgressBar';
import { useSavingsMilestone, type SavingsMilestone } from '../../hooks/useSavingsMilestone';
import { getLanguage, translate } from '../../i18n';
import type {
  BudgetMember,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { formatCurrency, formatFullDate } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import { SavingsGoalMovementsList } from './SavingsGoalMovementsList';
import { computeSinkingFundInfo } from './sinkingFund';

export interface SavingsGoalCardProps {
  goal: SavingsGoalItem;
  linkedAssetLabel?: string;
  contributions: EnvelopeItem[];
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  onEditGoal: (goal: SavingsGoalItem) => void;
  onDeleteGoal: (goalId: string) => Promise<void> | void;
  onAddContribution: (goal: SavingsGoalItem) => void;
  onEditContribution: (goal: SavingsGoalItem, contribution: EnvelopeItem) => void;
  onDeleteContribution: (envelopeId: string) => Promise<void> | void;
  onAddWithdrawal?: (goal: SavingsGoalItem) => void;
  onEditWithdrawal?: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onDeleteWithdrawal?: (goalId: string, withdrawalId: string) => Promise<void> | void;
  onOpenForecast?: (goal: SavingsGoalItem, monthlySaved: number) => void;
}

/**
 * Carte d'objectif d'épargne (calibrée sur Finzee) :
 * icône cerclée + menu ⋮, Objectif / Total epargné, barre fine, accordéon ⌄ Epargne du mois et boutons − / + pastel.
 */
export function SavingsGoalCard({
  goal,
  linkedAssetLabel,
  contributions,
  members = [],
  currentUserId,
  isSharedBudget = false,
  onEditGoal,
  onDeleteGoal,
  onAddContribution,
  onEditContribution,
  onDeleteContribution,
  onAddWithdrawal,
  onEditWithdrawal,
  onDeleteWithdrawal,
  onOpenForecast
}: SavingsGoalCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [confirmingContribId, setConfirmingContribId] = useState<string | null>(null);
  const [confirmingWithdrawalId, setConfirmingWithdrawalId] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [isCelebratingGoal, setIsCelebratingGoal] = useState(false);
  const accordionId = useId();
  const withdrawals = goal.withdrawals ?? [];
  const isGoalCompleted = goal.targetAmount > 0 && goal.currentAmount >= goal.targetAmount;
  const nextMilestone = useMemo(
    () => getNextMilestone(goal.currentAmount, goal.targetAmount),
    [goal.currentAmount, goal.targetAmount]
  );
  const prevGoalCompletedRef = useRef(isGoalCompleted);
  const activeMilestone = useSavingsMilestone({
    goalId: goal.id,
    currentAmount: goal.currentAmount,
    targetAmount: goal.targetAmount
  });
  const isEn = getLanguage() === 'en';
  const milestoneLabels: Record<SavingsMilestone, string> = isEn
    ? {
        25: 'Great start · 25% reached',
        50: 'Halfway there! 50% reached',
        75: 'Final stretch · 75% reached'
      }
    : {
        25: 'Beau démarrage · 25 % atteints',
        50: 'À mi-chemin ! 50 % atteints',
        75: 'Dernière ligne droite · 75 % atteints'
      };

  useEffect(() => {
    const wasCompleted = prevGoalCompletedRef.current;
    prevGoalCompletedRef.current = isGoalCompleted;
    if (!wasCompleted && isGoalCompleted) {
      triggerHaptic('success');
      setIsCelebratingGoal(true);
      const timer = window.setTimeout(() => setIsCelebratingGoal(false), 1600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isGoalCompleted]);

  const pastelTheme = resolvePastelTheme(goal.color);
  const monthlyTotal = useMemo(
    () =>
      Math.round(
        contributions.reduce((acc, item) => acc + item.allocatedAmount, 0) * 100
      ) / 100,
    [contributions]
  );

  const memberMap = useMemo(
    () => new Map(members.map((member, index) => [member.userId, { member, index }])),
    [members]
  );

  const handleConfirmDeleteGoal = async () => {
    setIsBusy(true);
    try {
      await onDeleteGoal(goal.id);
    } finally {
      setIsBusy(false);
      setIsConfirmingDelete(false);
    }
  };

  const handleConfirmDeleteContribution = async (envelopeId: string) => {
    setIsBusy(true);
    try {
      await onDeleteContribution(envelopeId);
    } finally {
      setIsBusy(false);
      setConfirmingContribId(null);
    }
  };

  const handleConfirmDeleteWithdrawal = async (withdrawalId: string) => {
    if (!onDeleteWithdrawal) return;
    setIsBusy(true);
    try {
      await onDeleteWithdrawal(goal.id, withdrawalId);
    } finally {
      setIsBusy(false);
      setConfirmingWithdrawalId(null);
    }
  };

  return (
    <Card
      className={`relative space-y-3 ${isCelebratingGoal ? 'animate-eparnio-celebrate ring-2 ring-emerald-400/70' : ''}`.trim()}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] bg-white text-xl shadow-sm dark:bg-slate-800"
            style={{ borderColor: goal.color }}
            aria-hidden="true"
          >
            {goal.icon}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-slate-900 dark:text-slate-50">
              {goal.name}
            </h3>
            {linkedAssetLabel && (
              <p className="truncate text-[11px] font-medium text-violet-600 dark:text-violet-400">
                {linkedAssetLabel}
              </p>
            )}
            {goal.deadline ? (
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Échéance : {formatFullDate(goal.deadline)}
                </p>
                {(() => {
                  const sinkingInfo = computeSinkingFundInfo(
                    goal.targetAmount,
                    goal.currentAmount,
                    goal.deadline
                  );
                  if (sinkingInfo.status === 'completed') {
                    return (
                      <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                        Objectif atteint
                      </span>
                    );
                  }
                  if (sinkingInfo.status === 'overdue') {
                    return (
                      <span className="mt-1 inline-block rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                        Échéance dépassée — Reste {formatCurrency(sinkingInfo.remainingAmount)}
                      </span>
                    );
                  }
                  if (sinkingInfo.status === 'active') {
                    return (
                      <span className="mt-1 inline-block rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                        Conseillé : {formatCurrency(sinkingInfo.monthlySuggestedAmount)}/mois
                      </span>
                    );
                  }
                  return null;
                })()}
              </div>
            ) : (
              <p className="text-xs font-medium text-slate-400">
                {translate('common.a11y.savingsProject')}
              </p>
            )}
          </div>
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setIsMenuOpen((previous) => !previous);
              setIsConfirmingDelete(false);
            }}
            aria-label={`Options de l’objectif ${goal.name}`}
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <MoreVertical className="h-5 w-5" aria-hidden="true" />
          </button>

          {isMenuOpen && (
            <div
              role="menu"
              aria-label={`Actions pour ${goal.name}`}
              className="absolute right-0 top-12 z-20 w-48 rounded-2xl border border-slate-100 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  triggerHaptic('light');
                  setIsMenuOpen(false);
                  onEditGoal(goal);
                }}
                className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Pencil className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>{translate('common.a11y.editGoal')}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  triggerHaptic('warning');
                  setIsMenuOpen(false);
                  setIsConfirmingDelete(true);
                }}
                className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-left text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4 text-red-500" aria-hidden="true" />
                <span>{translate('common.a11y.deleteGoal')}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {isConfirmingDelete && (
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-red-50 p-3">
          <p className="text-xs font-semibold text-red-700">
            Supprimer cet objectif et ses versements liés ?
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={isBusy}
              onClick={() => setIsConfirmingDelete(false)}
              className="px-3 py-1.5 text-xs"
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="danger"
              disabled={isBusy}
              onClick={() => {
                triggerHaptic('warning');
                void handleConfirmDeleteGoal();
              }}
              className="px-3 py-1.5 text-xs"
            >
              Confirmer
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-1 text-right text-xs">
        <p className="text-slate-500">
          Objectif :{' '}
          <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(goal.targetAmount)}
          </span>
        </p>
        <p className="text-slate-500">
          Total epargné :{' '}
          <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(goal.currentAmount)}
          </span>
        </p>
      </div>

      {goal.targetAmount > 0 ? (
        <div className="space-y-1.5">
          <MilestoneProgressBar
            value={goal.currentAmount}
            max={goal.targetAmount}
            color={goal.color}
            label={goal.name}
          />
          {nextMilestone ? (
            <p
              data-testid="savings-next-milestone"
              className="text-right text-[11px] font-medium text-slate-500 dark:text-slate-400"
            >
              {translate('savingsSharedDomain.goalNextMilestonePrefix', {
                percent: nextMilestone.percent
              })}
              <span className="privacy-amount font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                {formatCurrency(nextMilestone.remainingAmount)}
              </span>
              {isEn ? ' left' : ''}
            </p>
          ) : null}
        </div>
      ) : null}

      {activeMilestone ? (
        <div
          role="status"
          aria-live="polite"
          data-testid="savings-milestone-banner"
          className="animate-eparnio-fade-in flex items-center gap-1.5 rounded-xl bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{milestoneLabels[activeMilestone]}</span>
        </div>
      ) : null}

      {goal.currentAmount < goal.targetAmount && (
        <div className="flex items-center justify-between gap-2">
          {goal.projection &&
          goal.projection.averageMonthlyContribution3m > 0 &&
          goal.projection.estimatedCompletionDate ? (
            <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
              À ton rythme actuel ({formatCurrency(goal.projection.averageMonthlyContribution3m)}
              /mois) : objectif atteint en{' '}
              <span className="font-semibold text-violet-700 dark:text-violet-300">
                {new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(
                  new Date(goal.projection.estimatedCompletionDate)
                )}
              </span>
            </p>
          ) : (
            <p className="text-[11px] text-slate-400">
              Estimez la date d&apos;atteinte de votre objectif
            </p>
          )}
          {onOpenForecast ? (
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onOpenForecast(
                  goal,
                  goal.projection?.averageMonthlyContribution3m &&
                    goal.projection.averageMonthlyContribution3m > 0
                    ? goal.projection.averageMonthlyContribution3m
                    : monthlyTotal
                );
              }}
              className="shrink-0 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 transition hover:bg-violet-100 dark:bg-violet-950/50 dark:text-violet-300"
            >
              Simuler
            </button>
          ) : null}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setIsExpanded((previous) => !previous);
          }}
          aria-expanded={isExpanded}
          aria-controls={accordionId}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-1 text-left text-xs text-slate-600 transition-colors hover:text-slate-900"
        >
          <span>
            Epargne du mois :{' '}
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(monthlyTotal)}
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div className="flex shrink-0 items-center gap-2">
          {onAddWithdrawal ? (
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onAddWithdrawal(goal);
              }}
              aria-label={`Utiliser ou retirer de ${goal.name}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700 shadow-sm transition-transform hover:bg-amber-100 active:scale-95 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-900/60"
            >
              <Minus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onAddContribution(goal);
            }}
            aria-label={`Ajouter un versement pour ${goal.name}`}
            style={{
              backgroundColor: pastelTheme.background,
              color: pastelTheme.ring
            }}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm transition-transform hover:brightness-95 active:scale-95"
          >
            <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {isExpanded && (
        <SavingsGoalMovementsList
          accordionId={accordionId}
          goal={goal}
          contributions={contributions}
          withdrawals={withdrawals}
          memberMap={memberMap}
          currentUserId={currentUserId}
          isSharedBudget={isSharedBudget}
          isBusy={isBusy}
          confirmingContribId={confirmingContribId}
          onSetConfirmingContribId={setConfirmingContribId}
          onEditContribution={onEditContribution}
          onConfirmDeleteContribution={handleConfirmDeleteContribution}
          confirmingWithdrawalId={confirmingWithdrawalId}
          onSetConfirmingWithdrawalId={setConfirmingWithdrawalId}
          onEditWithdrawal={onEditWithdrawal}
          onConfirmDeleteWithdrawal={handleConfirmDeleteWithdrawal}
          hasDeleteWithdrawal={Boolean(onDeleteWithdrawal)}
        />
      )}
    </Card>
  );
}

```

---

## `frontend/src/features/savings/SavingsGoalMovementsList.tsx`

```tsx
import { ArrowDownLeft, Pencil, RefreshCw, StickyNote, Trash2 } from 'lucide-react';
import { translate } from '../../i18n';
import type {
  BudgetMember,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { formatCurrency, formatFullDate } from '../../utils/format';

export interface SavingsGoalMovementsListProps {
  accordionId: string;
  goal: SavingsGoalItem;
  contributions: EnvelopeItem[];
  withdrawals: SavingsWithdrawalItem[];
  memberMap: Map<string, { member: BudgetMember; index: number }>;
  currentUserId?: string;
  isSharedBudget: boolean;
  isBusy: boolean;
  confirmingContribId: string | null;
  onSetConfirmingContribId: (id: string | null) => void;
  onEditContribution: (goal: SavingsGoalItem, contribution: EnvelopeItem) => void;
  onConfirmDeleteContribution: (envelopeId: string) => void;
  confirmingWithdrawalId: string | null;
  onSetConfirmingWithdrawalId: (id: string | null) => void;
  onEditWithdrawal?: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onConfirmDeleteWithdrawal: (withdrawalId: string) => void;
  hasDeleteWithdrawal: boolean;
}

export function SavingsGoalMovementsList({
  accordionId,
  goal,
  contributions,
  withdrawals,
  memberMap,
  currentUserId,
  isSharedBudget,
  isBusy,
  confirmingContribId,
  onSetConfirmingContribId,
  onEditContribution,
  onConfirmDeleteContribution,
  confirmingWithdrawalId,
  onSetConfirmingWithdrawalId,
  onEditWithdrawal,
  onConfirmDeleteWithdrawal,
  hasDeleteWithdrawal
}: SavingsGoalMovementsListProps) {
  return (
    <div
      id={accordionId}
      className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800"
    >
      {contributions.length === 0 && withdrawals.length === 0 ? (
        <p className="py-1 text-center text-xs text-slate-400 dark:text-slate-500">
          Aucun versement pour cet objectif ce mois-ci.
        </p>
      ) : (
        <>
          {contributions.map((contribution) => {
            const memberMeta = contribution.memberId
              ? memberMap.get(contribution.memberId)
              : undefined;
            const payerLabel =
              contribution.memberId && contribution.memberId === currentUserId
                ? 'Moi'
                : memberMeta
                  ? `Membre ${memberMeta.index + 1}`
                  : undefined;

            return (
              <div
                key={contribution.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-slate-50/80 px-3 py-2 dark:bg-slate-800/70"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-50">
                      {contribution.name}
                    </p>
                    {contribution.isRecurring && (
                      <RefreshCw
                        className="h-3 w-3 shrink-0 text-violet-500"
                        aria-label={translate('common.a11y.recurringContribution')}
                      />
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{formatFullDate(contribution.date)}</span>
                    {isSharedBudget && memberMeta && payerLabel && (
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: memberMeta.member.color }}
                          aria-hidden="true"
                        />
                        <span>{payerLabel}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <span className="mr-1 text-xs font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    + {formatCurrency(contribution.allocatedAmount)}
                  </span>

                  {confirmingContribId === contribution.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onSetConfirmingContribId(null)}
                        className="min-h-11 rounded-lg px-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        Annuler
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onConfirmDeleteContribution(contribution.id)}
                        className="min-h-11 rounded-lg bg-red-600 px-2 text-[11px] font-semibold text-white hover:bg-red-700"
                      >
                        Confirmer
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onEditContribution(goal, contribution)}
                        aria-label={`Modifier le versement ${contribution.name}`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-500 hover:bg-white hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetConfirmingContribId(contribution.id)}
                        aria-label={`Supprimer le versement ${contribution.name}`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {withdrawals.map((withdrawal) => {
            const memberMeta = withdrawal.memberId
              ? memberMap.get(withdrawal.memberId)
              : undefined;
            const payerLabel =
              withdrawal.memberId && withdrawal.memberId === currentUserId
                ? 'Moi'
                : memberMeta
                  ? `Membre ${memberMeta.index + 1}`
                  : undefined;

            return (
              <div
                key={withdrawal.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-amber-50/70 px-3 py-2 dark:bg-amber-950/30"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-50">
                      {withdrawal.label}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                      <ArrowDownLeft className="h-3 w-3" aria-hidden="true" />
                      Retrait
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{formatFullDate(withdrawal.date)}</span>
                    {isSharedBudget && memberMeta && payerLabel && (
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: memberMeta.member.color }}
                          aria-hidden="true"
                        />
                        <span>{payerLabel}</span>
                      </span>
                    )}
                  </div>
                  {withdrawal.notes ? (
                    <p className="mt-1 flex items-start gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <StickyNote
                        className="mt-0.5 h-3 w-3 shrink-0 text-slate-400 dark:text-slate-500"
                        aria-hidden="true"
                      />
                      <span className="line-clamp-2">{withdrawal.notes}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <span className="mr-1 text-xs font-bold tabular-nums text-amber-700 dark:text-amber-300">
                    − {formatCurrency(withdrawal.amount)}
                  </span>

                  {confirmingWithdrawalId === withdrawal.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onSetConfirmingWithdrawalId(null)}
                        className="min-h-11 rounded-lg px-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        Annuler
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onConfirmDeleteWithdrawal(withdrawal.id)}
                        className="min-h-11 rounded-lg bg-red-600 px-2 text-[11px] font-semibold text-white hover:bg-red-700"
                      >
                        Confirmer
                      </button>
                    </div>
                  ) : (
                    <>
                      {onEditWithdrawal ? (
                        <button
                          type="button"
                          onClick={() => onEditWithdrawal(goal, withdrawal)}
                          aria-label={`Modifier le retrait ${withdrawal.label}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-500 hover:bg-white hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : null}
                      {hasDeleteWithdrawal ? (
                        <button
                          type="button"
                          onClick={() => onSetConfirmingWithdrawalId(withdrawal.id)}
                          aria-label={`Supprimer le retrait ${withdrawal.label}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

```

---

## `frontend/src/features/savings/SavingsGoalsList.tsx`

```tsx
import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DonutSummaryCard, type DonutSegmentItem } from '../../components/ui/DonutChart';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import { fetchBudgetNetWorth } from '../../services/netWorth.service';
import type {
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import { GoalForecastSheet } from './GoalForecastSheet';
import { SavingsGoalCard, type SavingsGoalCardProps } from './SavingsGoalCard';

export { SavingsGoalCard };
export type { SavingsGoalCardProps };

export interface SavingsGoalsListProps {
  goals: SavingsGoalItem[];
  savingsEnvelopes: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  onAddGoal: () => void;
  onEditGoal: (goal: SavingsGoalItem) => void;
  onDeleteGoal: (goalId: string) => Promise<void> | void;
  onAddContribution: (goal: SavingsGoalItem) => void;
  onEditContribution: (goal: SavingsGoalItem, contribution: EnvelopeItem) => void;
  onDeleteContribution: (envelopeId: string) => Promise<void> | void;
  onAddWithdrawal?: (goal: SavingsGoalItem) => void;
  onEditWithdrawal?: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onDeleteWithdrawal?: (goalId: string, withdrawalId: string) => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Epargne » : Donut multicolore mensuel, bandeau Base Zéro
 * et liste « Historique des épargnes » avec cartes d'objectifs et accordéon des versements et retraits.
 */
export function SavingsGoalsList({
  goals,
  savingsEnvelopes,
  summary,
  members = [],
  currentUserId,
  isSharedBudget = false,
  onAddGoal,
  onEditGoal,
  onDeleteGoal,
  onAddContribution,
  onEditContribution,
  onDeleteContribution,
  onAddWithdrawal,
  onEditWithdrawal,
  onDeleteWithdrawal,
  zeroBasedActions
}: SavingsGoalsListProps) {
  const contributionsByGoal = useMemo(() => {
    const grouped = new Map<string, EnvelopeItem[]>();
    for (const item of savingsEnvelopes) {
      if (!item.linkedGoalId) continue;
      const bucket = grouped.get(item.linkedGoalId) ?? [];
      bucket.push(item);
      grouped.set(item.linkedGoalId, bucket);
    }
    return grouped;
  }, [savingsEnvelopes]);

  const donutItems = useMemo<DonutSegmentItem[]>(() => {
    const segments: DonutSegmentItem[] = [];
    for (const goal of goals) {
      const list = contributionsByGoal.get(goal.id) ?? [];
      const totalForGoal =
        Math.round(list.reduce((acc, item) => acc + item.allocatedAmount, 0) * 100) / 100;
      if (totalForGoal > 0) {
        segments.push({
          id: goal.id,
          label: goal.name,
          amount: totalForGoal,
          color: goal.color
        });
      }
    }

    const unlinkedTotal =
      Math.round(
        savingsEnvelopes
          .filter((item) => !item.linkedGoalId)
          .reduce((acc, item) => acc + item.allocatedAmount, 0) * 100
      ) / 100;
    if (unlinkedTotal > 0) {
      segments.push({
        id: 'unlinked-savings',
        label: 'Autres épargnes',
        amount: unlinkedTotal,
        color: '#94A3B8'
      });
    }

    return segments;
  }, [goals, contributionsByGoal, savingsEnvelopes]);

  const [forecastTarget, setForecastTarget] = useState<{
    goal: SavingsGoalItem;
    monthlySaved: number;
  } | null>(null);

  const budgetIdForNetWorth = goals[0]?.budgetId;
  const { data: netWorth } = useQuery({
    queryKey: ['net-worth', budgetIdForNetWorth],
    queryFn: () => fetchBudgetNetWorth(budgetIdForNetWorth!),
    enabled: Boolean(budgetIdForNetWorth)
  });

  const { t } = useTranslation('savings');
  const assetById = useMemo(() => {
    const map = new Map<string, { name: string; icon: string }>();
    for (const acc of netWorth?.accounts ?? []) {
      map.set(acc.id, { name: acc.name, icon: acc.icon });
    }
    return map;
  }, [netWorth]);

  return (
    <>
      <div className="space-y-4">
        <DonutSummaryCard
          title={t('total')}
          total={summary.plannedSavings}
          items={donutItems}
          allowModeToggle={false}
          emptyMessage={t('emptyDonut')}
        />

        <ZeroBasedBanner
          remainingToAllocate={summary.remainingToAllocate}
          plannedIncome={summary.plannedIncome}
          {...zeroBasedActions}
        />

        <section aria-label={t('title')} className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                {t('title')}
              </h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600">
                {goals.length}
              </span>
            </div>
          </div>

          {goals.length === 0 ? (
            <Card className="text-center">
              <EmptyStateIllustration variant="savings" className="mx-auto mb-2 h-24 w-28" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {t('emptyTitle')}
              </p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                {t('emptySubtitle')}
              </p>
              <div className="mt-4">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    triggerHaptic('light');
                    onAddGoal();
                  }}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {t('createFirstCta')}
                </Button>
              </div>
            </Card>
          ) : (
            <div className="space-y-3">
              {goals.map((goal) => (
                <SavingsGoalCard
                  key={goal.id}
                  goal={goal}
                  linkedAssetLabel={
                    goal.assetAccountId && assetById.get(goal.assetAccountId)
                      ? `${assetById.get(goal.assetAccountId)!.icon} Placé sur : ${
                          assetById.get(goal.assetAccountId)!.name
                        }`
                      : undefined
                  }
                  contributions={contributionsByGoal.get(goal.id) ?? []}
                  members={members}
                  currentUserId={currentUserId}
                  isSharedBudget={isSharedBudget}
                  onEditGoal={onEditGoal}
                  onDeleteGoal={onDeleteGoal}
                  onAddContribution={onAddContribution}
                  onEditContribution={onEditContribution}
                  onDeleteContribution={onDeleteContribution}
                  onAddWithdrawal={onAddWithdrawal}
                  onEditWithdrawal={onEditWithdrawal}
                  onDeleteWithdrawal={onDeleteWithdrawal}
                  onOpenForecast={(selectedGoal, savedPace) =>
                    setForecastTarget({ goal: selectedGoal, monthlySaved: savedPace })
                  }
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <GoalForecastSheet
        isOpen={Boolean(forecastTarget)}
        onClose={() => setForecastTarget(null)}
        goal={forecastTarget?.goal ?? null}
        monthlySaved={forecastTarget?.monthlySaved ?? 0}
        onApplyContribution={onAddContribution}
      />
    </>
  );
}

```

---

## `frontend/src/features/savings/sinkingFund.ts`

```ts
export type SinkingFundStatus = 'completed' | 'overdue' | 'active' | 'none';

export interface SinkingFundInfo {
  status: SinkingFundStatus;
  remainingAmount: number;
  monthsRemaining: number;
  monthlySuggestedAmount: number;
}

/**
 * Calcule la mensualité recommandée pour un objectif d'épargne avec échéance (Sinking Fund).
 */
export function computeSinkingFundInfo(
  targetAmount: number,
  currentAmount: number,
  deadline?: string | null,
  referenceDate: Date = new Date()
): SinkingFundInfo {
  const remainingAmount = Math.max(0, Number((targetAmount - currentAmount).toFixed(2)));

  if (targetAmount > 0 && currentAmount >= targetAmount) {
    return {
      status: 'completed',
      remainingAmount: 0,
      monthsRemaining: 0,
      monthlySuggestedAmount: 0
    };
  }

  if (!deadline) {
    return {
      status: 'none',
      remainingAmount,
      monthsRemaining: 0,
      monthlySuggestedAmount: 0
    };
  }

  const deadlineDate = new Date(deadline);
  if (Number.isNaN(deadlineDate.getTime())) {
    return {
      status: 'none',
      remainingAmount,
      monthsRemaining: 0,
      monthlySuggestedAmount: 0
    };
  }

  const monthsDiff =
    (deadlineDate.getFullYear() - referenceDate.getFullYear()) * 12 +
    (deadlineDate.getMonth() - referenceDate.getMonth());

  if (monthsDiff < 0 || (monthsDiff === 0 && deadlineDate.getDate() < referenceDate.getDate())) {
    return {
      status: 'overdue',
      remainingAmount,
      monthsRemaining: 0,
      monthlySuggestedAmount: remainingAmount
    };
  }

  const monthsRemaining = Math.max(1, monthsDiff);
  const monthlySuggestedAmount = Math.ceil((remainingAmount / monthsRemaining) * 100) / 100;

  return {
    status: 'active',
    remainingAmount,
    monthsRemaining,
    monthlySuggestedAmount
  };
}

```

---

## `frontend/src/features/shared-budget/ActivityFeedSheet.tsx`

```tsx
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Skeleton } from '../../components/ui/Skeleton';
import { getIntlLocale, translate, useTranslation } from '../../i18n';
import type { BudgetActivityItem } from '../../services/activity.service';

type ActivityFilterId = 'all' | 'transactions' | 'envelopes' | 'savings';

function matchesActivityFilter(item: BudgetActivityItem, filter: ActivityFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'transactions') {
    return (
      item.actionType === 'transaction_added' ||
      item.actionType === 'transaction_updated' ||
      item.actionType === 'transaction_deleted'
    );
  }
  if (filter === 'envelopes') {
    return (
      item.actionType === 'envelope_created' ||
      item.actionType === 'envelope_updated' ||
      item.actionType === 'envelope_paid_toggled' ||
      item.actionType === 'envelope_rebalanced'
    );
  }
  return item.actionType === 'goal_contributed';
}

export interface ActivityFeedSheetProps {
  isOpen: boolean;
  onClose: () => void;
  items: BudgetActivityItem[];
  isLoading?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
}

type GroupKey =
  | 'activityGroupToday'
  | 'activityGroupYesterday'
  | 'activityGroupThisWeek'
  | 'activityGroupOlder';

export function formatRelativeTimeFr(isoDate: string, now = new Date()): string {
  const date = new Date(isoDate);
  const diffMs = Math.max(0, now.getTime() - date.getTime());
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return translate('savingsSharedDomain.activityTimeJustNow');
  if (diffMin < 60) {
    return translate('savingsSharedDomain.activityTimeMinutesAgo', { count: diffMin });
  }
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return translate('savingsSharedDomain.activityTimeHoursAgo', { count: diffHours });
  }
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return translate('savingsSharedDomain.activityGroupYesterday');
  if (diffDays < 7) {
    return translate('savingsSharedDomain.activityTimeDaysAgo', { count: diffDays });
  }
  return date.toLocaleDateString(getIntlLocale(), { day: 'numeric', month: 'short' });
}

function getGroupKey(isoDate: string, now = new Date()): GroupKey {
  const date = new Date(isoDate);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;
  const startOfWeek = startOfToday - 6 * 24 * 60 * 60 * 1000;
  const ts = date.getTime();

  if (ts >= startOfToday) return 'activityGroupToday';
  if (ts >= startOfYesterday) return 'activityGroupYesterday';
  if (ts >= startOfWeek) return 'activityGroupThisWeek';
  return 'activityGroupOlder';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

/**
 * Tiroir chronologique du fil d'activité récente en Budget Commun (modes clair & sombre).
 */
export function ActivityFeedSheet({
  isOpen,
  onClose,
  items,
  isLoading = false,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore
}: ActivityFeedSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const [activeFilter, setActiveFilter] = useState<ActivityFilterId>('all');
  const [showOlderGroups, setShowOlderGroups] = useState(false);

  const filteredItems = useMemo(
    () => items.filter((item) => matchesActivityFilter(item, activeFilter)),
    [items, activeFilter]
  );

  const grouped = useMemo(() => {
    const map = new Map<GroupKey, BudgetActivityItem[]>();
    const order: GroupKey[] = [
      'activityGroupToday',
      'activityGroupYesterday',
      'activityGroupThisWeek',
      'activityGroupOlder'
    ];
    for (const item of filteredItems) {
      const key = getGroupKey(item.createdAt);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return order
      .map((key) => ({ key, label: t(key), items: map.get(key) ?? [] }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, t]);

  const shouldCollapseOlder = filteredItems.length > 10 && !showOlderGroups;
  const olderCollapsedCount = shouldCollapseOlder
    ? grouped
        .filter((g) => g.key === 'activityGroupThisWeek' || g.key === 'activityGroupOlder')
        .reduce((sum, g) => sum + g.items.length, 0)
    : 0;
  const visibleGroups = shouldCollapseOlder
    ? grouped.filter((g) => g.key === 'activityGroupToday' || g.key === 'activityGroupYesterday')
    : grouped;

  const filterChips: readonly { id: ActivityFilterId; label: string }[] = [
    { id: 'all', label: 'Tout' },
    { id: 'transactions', label: 'Dépenses' },
    { id: 'envelopes', label: 'Enveloppes' },
    { id: 'savings', label: 'Épargne' }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('activityFeedTitle')}>
      <div className="space-y-3 pb-2">
        {items.length > 0 && (
          <div
            role="group"
            aria-label={translate('common.a11y.filterActivityFeed')}
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filterChips.map((chip) => {
              const isSelected = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(chip.id)}
                  className={`min-h-9 shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}
        {isLoading ? (
          <div className="space-y-2.5 py-2" aria-label={t('activityLoadingAria')}>
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
              >
                <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-3/4" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : grouped.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-2xl">🔔</p>
            <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              {t('activityEmptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t('activityEmptySubtitle')}
            </p>
          </div>
        ) : (
          <div className="max-h-[65dvh] space-y-4 overflow-y-auto pr-1">
            {visibleGroups.map((group) => (
              <div key={group.key} className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.label}
                </p>
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                        {getInitials(item.actorName)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                          <span className="font-bold">{item.actorName}</span> · {item.summary}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                          {formatRelativeTimeFr(item.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {olderCollapsedCount > 0 && (
              <button
                type="button"
                onClick={() => setShowOlderGroups(true)}
                className="w-full rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100/70 dark:border-violet-900/60 dark:bg-violet-950/30 dark:text-violet-300"
              >
                Afficher {olderCollapsedCount} activités plus anciennes
              </button>
            )}

            {hasMore && onLoadMore && (
              <button
                type="button"
                disabled={isLoadingMore}
                onClick={onLoadMore}
                className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {isLoadingMore ? t('activityLoadingMore') : t('activityLoadMore')}
              </button>
            )}
          </div>
        )}
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/shared-budget/ContributionCalculatorSheet.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { Calculator, CheckCircle2, Scale, Users } from 'lucide-react';
import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import { updateContributionSplit } from '../../services/budget.service';
import type { BudgetSpace, ContributionMode } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface ContributionCalculatorSheetProps {
  isOpen: boolean;
  budget: BudgetSpace | null;
  periodId?: string;
  defaultTargetAmount: number;
  currentUserId?: string;
  onClose: () => void;
  onApplied?: () => void;
}

export interface ClientMemberPreview {
  userId: string;
  label: string;
  avatarEmoji: string;
  color: string;
  declaredMonthlyIncome: number;
  sharePercentage: number;
  recommendedContribution: number;
}

function roundCurrency(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

function roundPercent(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
  return rounded === 0 ? 0 : rounded;
}

/**
 * Calcule l'aperçu temps réel des quotes-parts (%) et apports (€) en 50/50 ou au prorata.
 */
export function computeClientContributionPreview(
  mode: Extract<ContributionMode, 'equal_50_50' | 'income_prorata'>,
  targetAmount: number,
  members: Array<{
    userId: string;
    label: string;
    avatarEmoji: string;
    color: string;
    declaredMonthlyIncome: number;
  }>
): ClientMemberPreview[] {
  const safeTarget = roundCurrency(Math.max(0, Number.isFinite(targetAmount) ? targetAmount : 0));
  if (members.length === 0) return [];

  let weights: number[];
  if (mode === 'equal_50_50') {
    weights = members.map(() => 1);
  } else {
    const incomes = members.map((m) =>
      Math.max(0, Number.isFinite(m.declaredMonthlyIncome) ? m.declaredMonthlyIncome : 0)
    );
    const totalIncome = incomes.reduce((acc, w) => acc + w, 0);
    weights = totalIncome > 0 ? incomes : members.map(() => 1);
  }

  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  let remainingPercent = 100;
  let remainingAmount = safeTarget;

  return members.map((member, index) => {
    const isLast = index === members.length - 1;
    const ratio = totalWeight > 0 ? weights[index] / totalWeight : 1 / members.length;

    const sharePercentage = isLast
      ? roundPercent(Math.max(0, remainingPercent))
      : roundPercent(ratio * 100);
    remainingPercent = roundPercent(remainingPercent - sharePercentage);

    const recommendedContribution = isLast
      ? roundCurrency(Math.max(0, remainingAmount))
      : roundCurrency(safeTarget * ratio);
    remainingAmount = roundCurrency(remainingAmount - recommendedContribution);

    return {
      ...member,
      sharePercentage,
      recommendedContribution
    };
  });
}

/**
 * Calculateur interactif d'apport équitable (50/50 ou Prorata des salaires) pour budget partagé.
 */
export function ContributionCalculatorSheet({
  isOpen,
  budget,
  periodId,
  defaultTargetAmount,
  currentUserId,
  onClose,
  onApplied
}: ContributionCalculatorSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<'equal_50_50' | 'income_prorata'>('equal_50_50');
  const [targetInput, setTargetInput] = useState('0');
  const [incomesByUser, setIncomesByUser] = useState<Record<string, string>>({});
  const [applyToPeriod, setApplyToPeriod] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen || !budget) return;
    setError(null);
    setMode(budget.contributionMode === 'income_prorata' ? 'income_prorata' : 'equal_50_50');
    setTargetInput(String(roundCurrency(Math.max(0, defaultTargetAmount))));
    setApplyToPeriod(Boolean(periodId));

    const initialIncomes: Record<string, string> = {};
    for (const member of budget.members) {
      initialIncomes[member.userId] = String(member.declaredMonthlyIncome ?? 0);
    }
    setIncomesByUser(initialIncomes);
  }, [isOpen, budget, defaultTargetAmount, periodId]);

  const parsedTarget = useMemo(() => {
    const numeric = Number(targetInput.replace(',', '.'));
    return Number.isFinite(numeric) && numeric >= 0 ? numeric : 0;
  }, [targetInput]);

  const previews = useMemo(() => {
    if (!budget) return [];
    return computeClientContributionPreview(
      mode,
      parsedTarget,
      budget.members.map((member, index) => {
        const rawIncome = (incomesByUser[member.userId] ?? '0').replace(',', '.');
        const numericIncome = Number(rawIncome);
        const label =
          member.displayName?.trim() ||
          (member.userId === currentUserId ? t('me') : t('memberFallback', { index: index + 1 }));
        return {
          userId: member.userId,
          label,
          avatarEmoji: member.avatarEmoji || '🧑',
          color: member.color,
          declaredMonthlyIncome:
            Number.isFinite(numericIncome) && numericIncome >= 0 ? numericIncome : 0
        };
      })
    );
  }, [budget, mode, parsedTarget, incomesByUser, currentUserId]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!budget) return;

    setError(null);
    setIsSaving(true);
    try {
      await updateContributionSplit(budget.id, {
        contributionMode: mode,
        targetAmount: parsedTarget,
        ...(periodId ? { periodId } : {}),
        applyToPeriod: Boolean(applyToPeriod && periodId),
        members: previews.map((item) => ({
          userId: item.userId,
          declaredMonthlyIncome: item.declaredMonthlyIncome
        }))
      });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['budgets'] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
      onApplied?.();
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err, t('calculatorSaveError')));
    } finally {
      setIsSaving(false);
    }
  };

  if (!budget) return null;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('calculatorTitle')}
      errorMessage={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4 pb-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t('calculatorIntroStart')}{' '}
          <strong className="font-semibold text-slate-800 dark:text-slate-100">{budget.name}</strong>{' '}
          {t('calculatorIntroMiddle')} <span className="font-semibold text-emerald-600 dark:text-emerald-400">0 €</span>.
        </p>

        <fieldset>
          <legend className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('calculatorMethodLegend')}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={mode === 'equal_50_50'}
              onClick={() => setMode('equal_50_50')}
              className={`flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border px-3 text-xs font-bold transition-colors ${
                mode === 'equal_50_50'
                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              {t('calculatorEqualMode')}
            </button>
            <button
              type="button"
              aria-pressed={mode === 'income_prorata'}
              onClick={() => setMode('income_prorata')}
              className={`flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border px-3 text-xs font-bold transition-colors ${
                mode === 'income_prorata'
                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              {t('calculatorProrataMode')}
            </button>
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="calc-target-amount"
            className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            {t('calculatorTargetLabel')}
          </label>
          <input
            id="calc-target-amount"
            type="text"
            inputMode="decimal"
            value={targetInput}
            onChange={(event) => setTargetInput(event.target.value)}
            className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 text-base font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-900 dark:focus:ring-violet-900/50"
          />
        </div>

        <div className="space-y-2.5">
          {previews.map((member) => {
            const incomeInputId = `calc-income-${member.userId}`;
            return (
              <div
                key={member.userId}
                className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white text-base shadow-sm"
                      style={{ borderColor: member.color }}
                      aria-hidden="true"
                    >
                      {member.avatarEmoji}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{member.label}</p>
                      <Badge tone="violet">{member.sharePercentage} %</Badge>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] font-medium text-slate-500">
                      {t('calculatorRecommendedContribution')}
                    </p>
                    <p className="text-base font-bold tabular-nums text-blue-600">
                      {formatCurrency(member.recommendedContribution)}
                    </p>
                  </div>
                </div>

                {mode === 'income_prorata' ? (
                  <div className="mt-2.5">
                    <label
                      htmlFor={incomeInputId}
                      className="mb-1 block text-[11px] font-semibold text-slate-500"
                    >
                      {t('calculatorMemberIncomeLabel', { name: member.label })}
                    </label>
                    <input
                      id={incomeInputId}
                      type="number"
                      step="1"
                      min="0"
                      inputMode="decimal"
                      value={incomesByUser[member.userId] ?? '0'}
                      onChange={(event) =>
                        setIncomesByUser((prev) => ({
                          ...prev,
                          [member.userId]: event.target.value
                        }))
                      }
                      className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {periodId ? (
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2 shadow-card">
            <input
              type="checkbox"
              checked={applyToPeriod}
              onChange={(event) => setApplyToPeriod(event.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
            <span className="text-xs font-semibold text-slate-700">
              {t('calculatorApplyToPeriod')}
            </span>
          </label>
        ) : null}

        <Button type="submit" fullWidth disabled={isSaving}>
          {isSaving ? (
            <>
              <Calculator className="h-4 w-4" aria-hidden="true" />
              {t('saving')}
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {t('calculatorApplyButton')}
            </>
          )}
        </Button>
      </form>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/shared-budget/InvitePartnerSheet.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { Link2, UserPlus } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import { extractInviteCodeFromInput, joinBudgetByCode } from '../../services/budget.service';
import type { BudgetSpace } from '../../types/budget.types';

export interface InvitePartnerSheetProps {
  isOpen: boolean;
  initialCode?: string;
  onClose: () => void;
  onJoined: (budget: BudgetSpace) => void;
}

/**
 * Tiroir permettant de rejoindre un budget partagé à l'aide d'un code ou d'une URL d'invitation.
 */
export function InvitePartnerSheet({
  isOpen,
  initialCode = '',
  onClose,
  onJoined
}: InvitePartnerSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const queryClient = useQueryClient();
  const [rawInput, setRawInput] = useState(initialCode);
  const [error, setError] = useState<string | null>(null);
  const [isJoining, setIsJoining] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRawInput(initialCode);
      setError(null);
    }
  }, [isOpen, initialCode]);

  const extractedCode = extractInviteCodeFromInput(rawInput);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!extractedCode || extractedCode.length < 4) {
      setError(t('inviteInvalidCode'));
      return;
    }

    setIsJoining(true);
    try {
      const response = await joinBudgetByCode(extractedCode);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      onJoined(response.budget);
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err, t('inviteJoinError')));
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('inviteSheetTitle')}
      errorMessage={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4 pb-2">
        <div className="flex items-start gap-3 rounded-2xl bg-violet-50/70 p-3.5 text-xs leading-relaxed text-violet-900 dark:bg-violet-950/50 dark:text-violet-100">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-slate-800 dark:text-violet-300">
            <Link2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <p>{t('inviteHelperText')}</p>
        </div>

        <div>
          <label
            htmlFor="invite-code-input"
            className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            {t('inviteInputLabel')}
          </label>
          <input
            id="invite-code-input"
            name="inviteCode"
            type="text"
            autoComplete="off"
            value={rawInput}
            onChange={(event) => setRawInput(event.target.value)}
            placeholder={t('inviteInputPlaceholder')}
            className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 dark:focus:ring-violet-900/50"
          />
          {extractedCode ? (
            <div className="mt-2">
              <Badge tone="violet">{t('inviteDetectedCode', { code: extractedCode })}</Badge>
            </div>
          ) : null}
        </div>

        <div className="space-y-2 pt-1">
          <Button type="submit" fullWidth disabled={isJoining}>
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            {isJoining ? t('inviteJoining') : t('inviteJoinButton')}
          </Button>
          <Button type="button" variant="ghost" fullWidth onClick={onClose}>
            {t('cancel')}
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/shared-budget/MembersList.tsx`

```tsx
import { RefreshCw, ShieldCheck, UserMinus, Users } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { useTranslation } from '../../i18n';
import type { BudgetMember, BudgetMemberRole } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface MembersListProps {
  members: BudgetMember[];
  ownerId: string;
  currentUserId?: string;
  inviteCode?: string;
  isBusy?: boolean;
  onChangeMemberRole?: (userId: string, role: Extract<BudgetMemberRole, 'editor' | 'viewer'>) => Promise<void> | void;
  onRemoveMember?: (userId: string) => Promise<void> | void;
  onRegenerateInvite?: () => Promise<void> | void;
}

const ROLE_LABEL_KEYS: Record<BudgetMemberRole, string> = {
  owner: 'roleOwner',
  editor: 'roleEditor',
  viewer: 'roleViewer'
};

const ROLE_TONES: Record<BudgetMemberRole, 'violet' | 'blue' | 'neutral'> = {
  owner: 'violet',
  editor: 'blue',
  viewer: 'neutral'
};

/**
 * Liste et gestion des membres d'un espace budgétaire (rôles, révocation/régénération du code, retrait).
 */
export function MembersList({
  members,
  ownerId,
  currentUserId,
  inviteCode,
  isBusy = false,
  onChangeMemberRole,
  onRemoveMember,
  onRegenerateInvite
}: MembersListProps) {
  const { t, language } = useTranslation('savingsSharedDomain');
  const isEn = language === 'en';
  const [pendingRemoveUserId, setPendingRemoveUserId] = useState<string | null>(null);
  const [isConfirmingLeave, setIsConfirmingLeave] = useState(false);
  const isOwner = Boolean(currentUserId && ownerId === currentUserId);
  const currentMember = members.find((m) => m.userId === currentUserId);

  return (
    <section aria-label={t('membersSectionAria')} className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Users className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-sm font-bold text-slate-900">
            {t('membersHeading', { count: members.length })}
          </h3>
        </div>
        {inviteCode ? (
          <Badge tone="violet">{t('membersCodeBadge', { code: inviteCode })}</Badge>
        ) : null}
      </div>

      <ul className="space-y-2">
        {members.map((member, index) => {
          const isMe = member.userId === currentUserId;
          const isMemberOwner = member.userId === ownerId || member.role === 'owner';
          const name =
            member.displayName?.trim() || (isMe ? t('me') : t('memberFallback', { index: index + 1 }));

          return (
            <li
              key={member.userId}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-3"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white text-lg shadow-sm"
                  style={{ borderColor: member.color }}
                  aria-hidden="true"
                >
                  {member.avatarEmoji || '🧑'}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-slate-900">{name}</span>
                    {isMe ? (
                      <span className="text-[11px] font-semibold text-violet-600">
                        {t('membersYouTag')}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                    <Badge tone={ROLE_TONES[member.role]}>
                      {isMemberOwner ? <ShieldCheck className="h-3 w-3" aria-hidden="true" /> : null}
                      {t(ROLE_LABEL_KEYS[member.role])}
                    </Badge>
                    {member.declaredMonthlyIncome > 0 ? (
                      <span className="text-[11px] font-medium tabular-nums text-slate-500">
                        {t('membersIncomeLabel', { amount: formatCurrency(member.declaredMonthlyIncome) })}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {isOwner && !isMemberOwner ? (
                <div className="flex items-center gap-1.5">
                  {onChangeMemberRole ? (
                    <label className="sr-only" htmlFor={`role-${member.userId}`}>
                      {t('membersRoleAria', { name })}
                    </label>
                  ) : null}
                  {onChangeMemberRole ? (
                    <div className="w-32 shrink-0">
                      <DropdownSelect
                        ariaLabel={t('membersRoleAria', { name })}
                        value={member.role === 'viewer' ? 'viewer' : 'editor'}
                        showEmptyOption={false}
                        disabled={isBusy}
                        onChange={(val) => {
                          const nextRole = val === 'viewer' ? 'viewer' : 'editor';
                          void onChangeMemberRole(member.userId, nextRole);
                        }}
                        options={[
                          { value: 'editor', label: t('roleEditor') },
                          { value: 'viewer', label: t('roleViewer') }
                        ]}
                      />
                    </div>
                  ) : null}

                  {onRemoveMember ? (
                    pendingRemoveUserId === member.userId ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setPendingRemoveUserId(null)}
                          className="inline-flex min-h-11 items-center rounded-xl bg-slate-100 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {isEn ? 'Cancel' : 'Annuler'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          aria-label={t('membersRemoveAria', { name })}
                          onClick={() => {
                            setPendingRemoveUserId(null);
                            void onRemoveMember(member.userId);
                          }}
                          className="inline-flex min-h-11 items-center rounded-xl bg-red-600 px-2.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          {isEn ? 'Confirm' : 'Confirmer'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        aria-label={t('membersRemoveAria', { name })}
                        onClick={() => setPendingRemoveUserId(member.userId)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-red-50 px-3 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
                      >
                        <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('membersRemoveButton')}</span>
                      </button>
                    )
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      {isOwner && onRegenerateInvite ? (
        <Button
          type="button"
          variant="secondary"
          fullWidth
          disabled={isBusy}
          onClick={() => void onRegenerateInvite()}
        >
          <RefreshCw className={`h-4 w-4 ${isBusy ? 'animate-spin' : ''}`} aria-hidden="true" />
          {inviteCode ? t('membersRegenerateCode') : t('membersGenerateInviteLink')}
        </Button>
      ) : null}

      {!isOwner && currentMember && currentUserId && onRemoveMember ? (
        isConfirmingLeave ? (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              disabled={isBusy}
              onClick={() => setIsConfirmingLeave(false)}
            >
              {isEn ? 'Cancel' : 'Annuler'}
            </Button>
            <Button
              type="button"
              variant="danger"
              fullWidth
              disabled={isBusy}
              onClick={() => {
                setIsConfirmingLeave(false);
                void onRemoveMember(currentUserId);
              }}
            >
              {isEn ? 'Confirm leave' : 'Confirmer le départ'}
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="danger"
            fullWidth
            disabled={isBusy}
            onClick={() => setIsConfirmingLeave(true)}
          >
            <UserMinus className="h-4 w-4" aria-hidden="true" />
            {t('membersLeaveSpace')}
          </Button>
        )
      ) : null}
    </section>
  );
}

```

---

## `frontend/src/features/shared-budget/QrCodeModal.tsx`

```tsx
import { Check, Copy, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import { buildQrMatrix } from '../../utils/qrCode';

export interface QrCodeModalProps {
  isOpen: boolean;
  budgetName: string;
  inviteCode: string;
  inviteUrl: string;
  isGenerating?: boolean;
  onRegenerate?: () => Promise<void> | void;
  onClose: () => void;
}

/**
 * Modale affichant le QR Code SVG scannable (100 % généré côté client) et le code d'invitation.
 */
export function QrCodeModal({
  isOpen,
  budgetName,
  inviteCode,
  inviteUrl,
  isGenerating = false,
  onRegenerate,
  onClose
}: QrCodeModalProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
    }
  }, [isOpen, inviteCode]);

  const { viewBoxSize, pathData } = useMemo(() => {
    const matrix = buildQrMatrix(inviteUrl);
    const margin = 2;
    const total = matrix.length + margin * 2;
    const segments: string[] = [];

    for (let r = 0; r < matrix.length; r += 1) {
      for (let c = 0; c < matrix.length; c += 1) {
        if (matrix[r][c]) {
          segments.push(`M${c + margin} ${r + margin}h1v1h-1z`);
        }
      }
    }

    return {
      viewBoxSize: total,
      pathData: segments.join('')
    };
  }, [inviteUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(inviteUrl);
    } catch {
      // Ignore les environnements sans presse-papiers actif
    }
    setCopied(true);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('qrModalTitle')}>
      <div className="space-y-4 text-center">
        <p className="text-xs leading-relaxed text-slate-500">
          {t('qrModalIntroPrefix')}{' '}
          <strong className="font-semibold text-slate-800">{budgetName}</strong>.
        </p>

        <div className="mx-auto flex w-fit flex-col items-center rounded-3xl border border-slate-100 bg-white p-5 shadow-card">
          <svg
            role="img"
            aria-label={t('qrSvgAria', { name: budgetName })}
            viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
            className="h-48 w-48 rounded-xl bg-white"
            shapeRendering="crispEdges"
          >
            <rect width={viewBoxSize} height={viewBoxSize} fill="#FFFFFF" />
            <path d={pathData} fill="#0F172A" />
          </svg>

          <div className="mt-3 rounded-xl bg-violet-50 px-3.5 py-1.5">
            <span className="text-[11px] font-medium text-violet-600">
              {t('qrInviteCodeLabel')}
            </span>
            <span className="font-mono text-sm font-bold tracking-wider text-violet-900">
              {inviteCode}
            </span>
          </div>
        </div>

        <p className="break-all rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
          {inviteUrl}
        </p>

        {copied ? (
          <p
            role="status"
            aria-live="polite"
            className="rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"
          >
            {t('qrUrlCopied')}
          </p>
        ) : null}

        <div className="space-y-2.5 pt-1">
          <Button type="button" fullWidth onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                {t('qrLinkCopied')}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                {t('qrCopyFullLink')}
              </>
            )}
          </Button>

          {onRegenerate ? (
            <Button
              type="button"
              variant="secondary"
              fullWidth
              disabled={isGenerating}
              onClick={() => void onRegenerate()}
            >
              <RefreshCw
                className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {isGenerating ? t('qrGenerating') : t('qrRegenerateCode')}
            </Button>
          ) : null}

          <Button type="button" variant="ghost" fullWidth onClick={onClose}>
            {t('close')}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/features/tabs/BudgetTab.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { ChevronRight, Wallet } from 'lucide-react';
import { lazy, Suspense, useState, type ComponentProps } from 'react';
import { updateEnvelope } from '../../services/envelope.service';
import type { TabId } from '../../components/layout/BottomNav';
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  BudgetSubViewId,
  EnvelopeItem,
  SavingsGoalItem
} from '../../types/budget.types';
import { ActivationChecklistCard } from '../analytics/ActivationChecklistCard';
import type { HabitMilestonesCard } from '../analytics/HabitMilestonesCard';
import type { MonthlyInsights as MonthlyInsightsComponent } from '../analytics/MonthlyInsights';
import type { TagAnalyticsCard } from '../analytics/TagAnalyticsCard';
import type { WeeklyDigestCard } from '../analytics/WeeklyDigestCard';
import { BudgetOverlaysHost } from '../budget/BudgetOverlaysHost';
import { BudgetSubViewSwitcher } from '../budget/BudgetSubViewSwitcher';
import { BudgetSynthesisSection } from '../budget/BudgetSynthesisSection';
import { BudgetTodayView, type BudgetTodayViewProps } from '../budget/BudgetTodayView';
import { useBudgetTabController } from './useBudgetTabController';

const BudgetCalendarView = lazy(() =>
  import('../budget/calendar/BudgetCalendarView').then((m) => ({ default: m.BudgetCalendarView }))
);

type MonthlyInsightsProps = ComponentProps<typeof MonthlyInsightsComponent>;

export interface BudgetTabViewProps {
  subView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  mode: 'essential' | 'advanced';
}

export interface BudgetTabContextProps {
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  summary: BudgetPeriodSummary;
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  currentUserId: string;
  activeBalance: number;
  emergencyFundAmount: number;
  hasLiquidAssets: boolean;
  quickTemplates?: BudgetTodayViewProps['quickTemplates'];
}

export interface BudgetTabInsightsProps {
  resolvedAnalytics: MonthlyInsightsProps['analytics'];
  trends: NonNullable<MonthlyInsightsProps['trends']>;
  anomalies: NonNullable<MonthlyInsightsProps['anomalies']>;
  tags: ComponentProps<typeof TagAnalyticsCard>['tags'];
  weeklyDigest: ComponentProps<typeof WeeklyDigestCard>['digest'] | null;
  milestones: ComponentProps<typeof HabitMilestonesCard>['milestones'] | null;
  onDismissAnomaly?: MonthlyInsightsProps['onDismissAnomaly'];
  onSelectTag: (tag: string) => void;
}

export interface BudgetTabModalsProps {
  isWhatIfOpen: boolean;
  isWrappedOpen: boolean;
  isPredictionsOpen?: boolean;
  onOpenWhatIf: () => void;
  onCloseWhatIf: () => void;
  onOpenPredictions?: () => void;
  onClosePredictions?: () => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onOpenWrapped: () => void;
  onCloseWrapped: () => void;
  onOpenWeeklyDigest: () => void;
  onOpenMonthClosing?: () => void;
  onOpenCsvImport?: () => void;
  onOpenCalculator?: () => void;
  onOpenQuickAdd?: () => void;
  onOpenQuickAddForDate?: (dateKey: string) => void;
  onOpenQuickAddWithAmount?: (amount: number) => void;
  onDuplicateCalendarExpense?: ComponentProps<typeof BudgetCalendarView>['onDuplicateExpense'];
}

export interface BudgetTabActionsProps {
  isAutoBalancing: boolean;
  onExportCsv?: MonthlyInsightsProps['onExportCsv'];
  onExportPdf?: MonthlyInsightsProps['onExportPdf'];
  onExportAnnualPdf?: MonthlyInsightsProps['onExportAnnualPdf'];
  onExportJson?: MonthlyInsightsProps['onExportJson'];
  onAutoBalanceToEnvelope: MonthlyInsightsProps['onAutoBalanceToEnvelope'];
  onAutoBalanceToGoal: MonthlyInsightsProps['onAutoBalanceToGoal'];
  onNavigateToTab: (tab: TabId) => void;
  onSelectEnvelopeForExpense?: (envelope: EnvelopeItem) => void;
  onToggleFixedChargePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onInstantQuickAdd?: BudgetTodayViewProps['onInstantQuickAdd'];
  onUndoInstantQuickAdd?: BudgetTodayViewProps['onUndoInstantQuickAdd'];
}

export interface BudgetTabProps {
  view: BudgetTabViewProps;
  context: BudgetTabContextProps;
  insights: BudgetTabInsightsProps;
  modals: BudgetTabModalsProps;
  actions: BudgetTabActionsProps;
}

export function BudgetTab({ view, context, insights, modals, actions }: BudgetTabProps) {
  const { subView: budgetSubView, onChangeSubView, mode: budgetViewMode } = view;
  const {
    activeBudget,
    activePeriod,
    summary,
    envelopes,
    variableEnvelopes,
    goals,
    currentUserId,
    activeBalance,
    emergencyFundAmount,
    hasLiquidAssets,
    quickTemplates
  } = context;
  const {
    resolvedAnalytics,
    trends,
    anomalies,
    tags,
    weeklyDigest,
    milestones,
    onDismissAnomaly,
    onSelectTag
  } = insights;
  const { t } = useTranslation('budget');
  const { t: tCoach } = useTranslation('microCoach');
  const queryClient = useQueryClient();
  const [isReconcileBalanceOpen, setIsReconcileBalanceOpen] = useState(false);
  const [localPredictionsOpen, setLocalPredictionsOpen] = useState(false);
  const isPredictionsOpen = modals.isPredictionsOpen ?? localPredictionsOpen;
  const openPredictions = modals.onOpenPredictions ?? (() => setLocalPredictionsOpen(true));
  const closePredictions = modals.onClosePredictions ?? (() => setLocalPredictionsOpen(false));

  const ctrl = useBudgetTabController({
    budgetSubView,
    onChangeSubView,
    budgetViewMode,
    activeBudget,
    activePeriod,
    summary,
    envelopes,
    variableEnvelopes,
    quickTemplatesCount: quickTemplates?.length ?? 0,
    trendsCount: trends.length,
    anomaliesCount: anomalies.length,
    daysRemaining: resolvedAnalytics.dailyBudget.daysRemaining,
    hasOnDismissAnomaly: Boolean(onDismissAnomaly),
    onOpenMonthClosing: modals.onOpenMonthClosing,
    onOpenQuickAdd: modals.onOpenQuickAdd
  });

  const incomes = envelopes.filter((item) => item.pillar === 'income');
  const paidIncomesCount = incomes.filter((item) => item.isPaid).length;

  const unallocatedCoach = useMicroCoach(
    'first_unallocated_income',
    summary.remainingToAllocate > 0 && !activePeriod?.closedAt,
    currentUserId
  );
  const monthClosingCoach = useMicroCoach(
    'month_closing_hint',
    resolvedAnalytics.dailyBudget.daysRemaining <= 3 &&
      !activePeriod?.closedAt &&
      Boolean(modals.onOpenMonthClosing),
    currentUserId
  );

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            actions.onNavigateToTab('revenus');
          }}
          data-testid="budget-revenues-reservoir"
          className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white px-3.5 py-2.5 text-left shadow-card transition-all hover:border-emerald-200 hover:bg-emerald-50/40 active:scale-[0.99] dark:border-emerald-900/40 dark:bg-slate-900 dark:hover:border-emerald-800/60 dark:hover:bg-emerald-950/20"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Wallet className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                {t('revenuesReservoir.title')}
              </span>
              <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {incomes.length > 0
                  ? t('revenuesReservoir.checkedCount', {
                      paid: paidIncomesCount,
                      total: incomes.length
                    })
                  : t('revenuesReservoir.empty')}
              </span>
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="privacy-amount text-sm font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
              {formatCurrency(summary.plannedIncome)}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          </span>
        </button>

        <BudgetSubViewSwitcher
          visibleSubViews={ctrl.visibleSubViews}
          activeSubView={ctrl.effectiveBudgetSubView}
          onChangeSubView={onChangeSubView}
          hasRecommendedRitual={ctrl.hasRecommendedRitual}
          onOpenTools={() => ctrl.setIsToolsSheetOpen(true)}
        />

        {ctrl.gettingStartedChecklist.isComplete ? (
          <ActivationChecklistCard
            envelopes={envelopes}
            summary={summary}
            onNavigateToTab={actions.onNavigateToTab}
            onOpenQuickAdd={modals.onOpenQuickAdd}
          />
        ) : null}

        {unallocatedCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-unallocated"
            message={tCoach('tips.first_unallocated_income', {
              amount: formatCurrency(summary.remainingToAllocate)
            })}
            actionLabel={tCoach('actions.allocate')}
            onAction={() => actions.onNavigateToTab('enveloppes')}
            onDismiss={unallocatedCoach.dismiss}
          />
        ) : monthClosingCoach.isVisible ? (
          <MicroCoachTip
            testId="micro-coach-month-closing"
            message={tCoach('tips.month_closing_hint')}
            actionLabel={tCoach('actions.discover')}
            onAction={modals.onOpenMonthClosing}
            onDismiss={monthClosingCoach.dismiss}
          />
        ) : null}

        <div key={ctrl.effectiveBudgetSubView} className="animate-eparnio-fade-in space-y-4">
          <SectionErrorBoundary
            variant="widget"
            sectionLabel={t(`subViews.${ctrl.effectiveBudgetSubView}`)}
            resetKey={`${ctrl.effectiveBudgetSubView}-${activePeriod?.id ?? ''}`}
          >
            <Suspense fallback={<TabSkeleton />}>
              {ctrl.effectiveBudgetSubView === 'aujourdhui' ? (
                <BudgetTodayView
                  budgetId={activeBudget?.id}
                  periodId={activePeriod?.id}
                  plannedIncome={summary.plannedIncome}
                  isPeriodClosed={Boolean(activePeriod?.closedAt)}
                  onGoToCalendar={() => onChangeSubView('calendrier')}
                  onOpenPredictions={openPredictions}
                  dailyBudget={resolvedAnalytics.dailyBudget}
                  remainingToAllocate={resolvedAnalytics.zeroBased.remainingToAllocate}
                  variableEnvelopes={variableEnvelopes}
                  fixedCharges={ctrl.fixedCharges}
                  pinnedEnvelopeNames={ctrl.pinnedEnvelopeNames}
                  quickTemplates={quickTemplates ?? []}
                  onSavePinnedEnvelopes={ctrl.handleSavePinnedEnvelopes}
                  onSelectEnvelopeForExpense={
                    actions.onSelectEnvelopeForExpense ?? (() => actions.onNavigateToTab('enveloppes'))
                  }
                  onToggleFixedChargePaid={actions.onToggleFixedChargePaid}
                  onInstantQuickAdd={actions.onInstantQuickAdd}
                  onUndoInstantQuickAdd={actions.onUndoInstantQuickAdd}
                  onOpenQuickAdd={modals.onOpenQuickAdd}
                  onGoToSynthese={() => onChangeSubView('synthese')}
                />
              ) : ctrl.effectiveBudgetSubView === 'calendrier' && activePeriod ? (
                <BudgetCalendarView
                  periodId={activePeriod.id}
                  onAddExpenseOnDay={
                    modals.onOpenQuickAddForDate ?? (() => actions.onNavigateToTab('enveloppes'))
                  }
                  onDuplicateExpense={modals.onDuplicateCalendarExpense}
                />
              ) : (
                <BudgetSynthesisSection
                  topBanner={ctrl.topBanner}
                  gettingStartedChecklist={ctrl.gettingStartedChecklist}
                  activeNudge={ctrl.activeNudge}
                  onDismissChecklist={ctrl.onDismissChecklist}
                  onNudgeAction={(id) => {
                    void ctrl.handleNudgeAction(id);
                  }}
                  onDismissNudge={ctrl.onDismissNudge}
                  showReimbursements={ctrl.showReimbursements}
                  showMilestones={ctrl.showMilestones}
                  activeBudget={activeBudget}
                  activePeriod={activePeriod}
                  envelopes={envelopes}
                  goals={goals}
                  currentUserId={currentUserId}
                  activeBalance={activeBalance}
                  emergencyFundAmount={emergencyFundAmount}
                  hasLiquidAssets={hasLiquidAssets}
                  resolvedAnalytics={resolvedAnalytics}
                  trends={trends}
                  anomalies={anomalies}
                  tags={tags}
                  weeklyDigest={weeklyDigest}
                  milestones={milestones}
                  budgetViewMode={budgetViewMode}
                  dashboardLayout={ctrl.dashboardLayout}
                  isAutoBalancing={actions.isAutoBalancing}
                  isSavingAllocationTarget={ctrl.isSavingAllocationTarget}
                  onDismissAnomaly={onDismissAnomaly}
                  onOpenCalculator={modals.onOpenCalculator}
                  onOpenWeeklyDigest={modals.onOpenWeeklyDigest}
                  onSelectTag={onSelectTag}
                  onAutoBalanceToEnvelope={actions.onAutoBalanceToEnvelope}
                  onAutoBalanceToGoal={actions.onAutoBalanceToGoal}
                  onNavigateToTab={actions.onNavigateToTab}
                  onUpdateAllocationTarget={
                    activeBudget ? ctrl.updateAllocationTarget : undefined
                  }
                  onApplyRecalibration={ctrl.applyRecalibration}
                />
              )}
            </Suspense>
          </SectionErrorBoundary>
        </div>
      </div>

      <BudgetOverlaysHost
        activeBudgetId={activeBudget?.id ?? null}
        activePeriod={activePeriod}
        summary={summary}
        daysRemaining={resolvedAnalytics.dailyBudget.daysRemaining}
        envelopes={envelopes}
        activeBalance={activeBalance}
        variableEnvelopes={variableEnvelopes}
        isSharedBudget={resolvedAnalytics.budgetType === 'shared'}
        hasWeeklyDigest={Boolean(weeklyDigest)}
        budgetViewMode={budgetViewMode}
        dashboardLayout={ctrl.dashboardLayout}
        isCustomLayout={ctrl.resolvedLayout.isCustom}
        isSavingLayout={ctrl.isSavingLayout}
        isWhatIfOpen={modals.isWhatIfOpen}
        isWrappedOpen={modals.isWrappedOpen}
        isMonthComparatorOpen={ctrl.isMonthComparatorOpen}
        isReconcileBalanceOpen={isReconcileBalanceOpen}
        isPredictionsOpen={isPredictionsOpen}
        isToolsSheetOpen={ctrl.isToolsSheetOpen}
        isDashboardConfigOpen={ctrl.isDashboardConfigOpen}
        onOpenWhatIf={modals.onOpenWhatIf}
        onCloseWhatIf={modals.onCloseWhatIf}
        onOpenWrapped={modals.onOpenWrapped}
        onCloseWrapped={modals.onCloseWrapped}
        onOpenMonthComparator={() => ctrl.setIsMonthComparatorOpen(true)}
        onCloseMonthComparator={() => ctrl.setIsMonthComparatorOpen(false)}
        onOpenReconcileBalance={() => setIsReconcileBalanceOpen(true)}
        onCloseReconcileBalance={() => setIsReconcileBalanceOpen(false)}
        onOpenPredictions={openPredictions}
        onClosePredictions={closePredictions}
        onApplyCalibration={async (items) => {
          if (!activePeriod) return;
          for (const item of items) {
            await updateEnvelope(activePeriod.id, item.envelopeId, {
              allocatedAmount: item.suggestedAllocated
            });
          }
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['period'] }),
            queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
            queryClient.invalidateQueries({ queryKey: ['analytics'] }),
            queryClient.invalidateQueries({ queryKey: ['period-predictions'] })
          ]);
        }}
        onMarkRecurring={async (candidate) => {
          if (!activePeriod || !candidate.envelopeId) return;
          await updateEnvelope(activePeriod.id, candidate.envelopeId, {
            isRecurring: true
          });
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['period'] }),
            queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
            queryClient.invalidateQueries({ queryKey: ['period-predictions'] })
          ]);
        }}
        onCoverOverspend={
          modals.onCoverOverspend
            ? (envelopeId) => {
                const target = variableEnvelopes.find((e) => e.id === envelopeId);
                if (target) modals.onCoverOverspend?.(target);
              }
            : undefined
        }
        onToggleEnvelopePaid={actions.onToggleFixedChargePaid}
        onQuickAddExpenseFromReconcile={
          modals.onOpenQuickAddWithAmount ??
          (modals.onOpenQuickAdd ? () => modals.onOpenQuickAdd?.() : undefined)
        }
        onCloseToolsSheet={() => ctrl.setIsToolsSheetOpen(false)}
        onOpenDashboardConfig={() => ctrl.setIsDashboardConfigOpen(true)}
        onCloseDashboardConfig={() => ctrl.setIsDashboardConfigOpen(false)}
        onOpenWeeklyDigest={modals.onOpenWeeklyDigest}
        onOpenMonthClosing={modals.onOpenMonthClosing}
        onOpenCsvImport={modals.onOpenCsvImport}
        onExportCsv={actions.onExportCsv}
        onExportPdf={actions.onExportPdf}
        onExportAnnualPdf={actions.onExportAnnualPdf}
        onExportJson={actions.onExportJson}
        onSaveDashboardLayout={ctrl.saveDashboardLayout}
      />
    </>
  );
}

```

---

## `frontend/src/features/tabs/EnvelopesTab.tsx`

```tsx
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { EnvelopesList } from '../budget/EnvelopesList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface EnvelopesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddEnvelope: () => void;
  onSelectEnvelope: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onReorder?: (orderedIds: string[]) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

export function EnvelopesTab(props: EnvelopesTabProps) {
  const { t: tCoach } = useTranslation('microCoach');
  const overspentEnvelope = props.items.find(
    (item) => item.spentOrPaidAmount > item.allocatedAmount + (item.rolloverAmount ?? 0)
  );
  const overspendCoach = useMicroCoach('first_overspend', Boolean(overspentEnvelope));

  return (
    <div className="space-y-3">
      {overspendCoach.isVisible && overspentEnvelope ? (
        <MicroCoachTip
          testId="micro-coach-overspend"
          message={tCoach('tips.first_overspend')}
          actionLabel={props.onCoverOverspend ? tCoach('actions.cover') : undefined}
          onAction={
            props.onCoverOverspend ? () => props.onCoverOverspend?.(overspentEnvelope) : undefined
          }
          onDismiss={overspendCoach.dismiss}
        />
      ) : null}
      <EnvelopesList {...props} />
    </div>
  );
}

```

---

## `frontend/src/features/tabs/FixedChargesTab.tsx`

```tsx
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { FixedChargesList } from '../budget/FixedChargesList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface FixedChargesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  activeBalance: number;
  onAddFixedCharge: () => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onBulkTogglePaid: (envelopeIds: string[], isPaid: boolean) => Promise<void>;
  onReorder: (orderedIds: string[]) => void;
  onDeleteFixedCharge: (item: EnvelopeItem) => Promise<void> | void;
  onSyncRecurring: () => Promise<void>;
  zeroBasedActions?: ZeroBasedQuickActions;
  isPeriodClosed?: boolean;
}

export function FixedChargesTab({ isPeriodClosed = false, ...props }: FixedChargesTabProps) {
  const { t: tCoach } = useTranslation('microCoach');
  const hasUnpaidFixed = props.items.some((item) => !item.isPaid);
  const hasManyFixedWithoutSub =
    props.items.length >= 3 && !props.items.some((item) => item.isSubscription);

  const checkCoach = useMicroCoach('fixed_charge_check', hasUnpaidFixed);
  const subscriptionsCoach = useMicroCoach('subscriptions_hint', hasManyFixedWithoutSub);

  return (
    <div className="space-y-3">
      {checkCoach.isVisible ? (
        <MicroCoachTip
          testId="micro-coach-fixed-check"
          message={tCoach('tips.fixed_charge_check')}
          onDismiss={checkCoach.dismiss}
        />
      ) : subscriptionsCoach.isVisible ? (
        <MicroCoachTip
          testId="micro-coach-subscriptions"
          message={tCoach('tips.subscriptions_hint')}
          onDismiss={subscriptionsCoach.dismiss}
        />
      ) : null}
      <div
        aria-disabled={isPeriodClosed || undefined}
        className={isPeriodClosed ? 'pointer-events-none select-none opacity-75' : undefined}
      >
        <FixedChargesList {...props} />
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/tabs/RevenuesTab.tsx`

```tsx
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { IncomeList } from '../budget/IncomeList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface RevenuesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddIncome: () => void;
  onEditIncome: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteIncome: (item: EnvelopeItem) => Promise<void> | void;
  onBackToBudget?: () => void;
  zeroBasedActions?: ZeroBasedQuickActions;
  isPeriodClosed?: boolean;
}

export function RevenuesTab({
  onBackToBudget,
  isPeriodClosed = false,
  ...incomeProps
}: RevenuesTabProps) {
  const { t } = useTranslation('common');

  return (
    <div className="space-y-3">
      {onBackToBudget ? (
        <div className="flex items-center">
          <button
            type="button"
            onClick={onBackToBudget}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-card transition-all hover:border-violet-200 hover:text-eparnio-violet active:scale-[0.98] dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-800 dark:hover:text-violet-300"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('nav.backToBudget')}</span>
          </button>
        </div>
      ) : null}
      <div
        aria-disabled={isPeriodClosed || undefined}
        className={isPeriodClosed ? 'pointer-events-none select-none opacity-75' : undefined}
      >
        <IncomeList {...incomeProps} />
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/tabs/SavingsTab.tsx`

```tsx
import { lazy, Suspense, useState } from 'react';
import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { SectionErrorBoundary } from '../../components/ui/SectionErrorBoundary';
import { TabSkeleton } from '../../components/ui/TabSkeleton';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import type {
  AgeOfMoneyAnalytics,
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem,
  SavingsWithdrawalItem
} from '../../types/budget.types';
import { SavingsHealthCard } from '../analytics/SavingsHealthCard';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import { SavingsGoalsList } from '../savings/SavingsGoalsList';

const BudgetPatrimoineView = lazy(() =>
  import('../budget/patrimoine/BudgetPatrimoineView').then((m) => ({ default: m.BudgetPatrimoineView }))
);

export type SavingsSubViewId = 'objectifs' | 'patrimoine';

export interface SavingsTabProps {
  subView?: SavingsSubViewId;
  onChangeSubView?: (view: SavingsSubViewId) => void;
  patrimoineAddTrigger?: number;
  activeBudgetId?: string;
  activePeriodId?: string;
  goals: SavingsGoalItem[];
  savingsEnvelopes: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  members: BudgetMember[];
  currentUserId: string;
  isSharedBudget: boolean;
  onAddGoal: () => void;
  onEditGoal: (goal: SavingsGoalItem) => void;
  onDeleteGoal: (goalId: string) => Promise<void> | void;
  onAddContribution: (goal: SavingsGoalItem) => void;
  onEditContribution: (goal: SavingsGoalItem, envelope: EnvelopeItem) => void;
  onDeleteContribution: (envelopeId: string) => Promise<void> | void;
  onAddWithdrawal: (goal: SavingsGoalItem) => void;
  onEditWithdrawal: (goal: SavingsGoalItem, withdrawal: SavingsWithdrawalItem) => void;
  onDeleteWithdrawal: (goalId: string, withdrawalId: string) => Promise<void> | void;
  zeroBasedActions?: ZeroBasedQuickActions;
  emergencyFundAmount?: number;
  hasLiquidAssets?: boolean;
  ageOfMoney?: AgeOfMoneyAnalytics;
  isPeriodClosed?: boolean;
}

export function SavingsTab({
  subView,
  onChangeSubView,
  patrimoineAddTrigger = 0,
  activeBudgetId,
  activePeriodId,
  emergencyFundAmount,
  hasLiquidAssets = false,
  ageOfMoney,
  isPeriodClosed = false,
  ...goalsListProps
}: SavingsTabProps) {
  const { t } = useTranslation('budget');
  const { t: tCoach } = useTranslation('microCoach');
  const [internalSubView, setInternalSubView] = useState<SavingsSubViewId>('objectifs');
  const goalAssetCoach = useMicroCoach(
    'goal_asset_link_hint',
    goalsListProps.goals.length > 0 && Boolean(activeBudgetId),
    goalsListProps.currentUserId
  );
  const activeSubView = subView ?? internalSubView;
  const handleChangeSubView = onChangeSubView ?? setInternalSubView;

  const canShowPatrimoine = Boolean(activeBudgetId);
  const effectiveSubView: SavingsSubViewId =
    activeSubView === 'patrimoine' && canShowPatrimoine ? 'patrimoine' : 'objectifs';

  return (
    <div className="space-y-4">
      {canShowPatrimoine ? (
        <div
          role="tablist"
          aria-label={t('savingsSubViews.objectifs')}
          className="flex items-center gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800"
        >
          {(['objectifs', 'patrimoine'] as const).map((view) => (
            <button
              key={view}
              type="button"
              role="tab"
              aria-selected={effectiveSubView === view}
              onClick={() => {
                if (effectiveSubView !== view) triggerHaptic('light');
                handleChangeSubView(view);
              }}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
                effectiveSubView === view
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-100'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t(`savingsSubViews.${view}`)}
            </button>
          ))}
        </div>
      ) : null}

      {goalAssetCoach.isVisible ? (
        <MicroCoachTip
          testId="micro-coach-goal-asset"
          message={tCoach('tips.goal_asset_link_hint')}
          onDismiss={goalAssetCoach.dismiss}
        />
      ) : null}

      <div key={effectiveSubView} className="animate-eparnio-fade-in">
        {effectiveSubView === 'patrimoine' && activeBudgetId ? (
          <SectionErrorBoundary
            variant="widget"
            sectionLabel={t('savingsSubViews.patrimoine')}
            resetKey={`patrimoine-${activeBudgetId}-${activePeriodId ?? ''}`}
          >
            <Suspense fallback={<TabSkeleton />}>
              <BudgetPatrimoineView
                budgetId={activeBudgetId}
                activePeriodId={activePeriodId}
                goals={goalsListProps.goals}
                addAccountTrigger={patrimoineAddTrigger}
              />
            </Suspense>
          </SectionErrorBoundary>
        ) : (
          <div className="space-y-4">
            <div
            aria-disabled={isPeriodClosed || undefined}
            className={isPeriodClosed ? 'pointer-events-none select-none opacity-75' : undefined}
          >
            <SavingsGoalsList {...goalsListProps} />
          </div>
            <SectionErrorBoundary
              variant="widget"
              resetKey={`savings-health-${activeBudgetId ?? ''}-${activePeriodId ?? ''}`}
            >
              <SavingsHealthCard
                plannedIncome={goalsListProps.summary.plannedIncome}
                plannedSavings={goalsListProps.summary.plannedSavings}
                plannedFixedCharges={goalsListProps.summary.plannedFixedCharges}
                totalSavingsGoals={goalsListProps.goals.reduce((sum, g) => sum + g.currentAmount, 0)}
                emergencyFundAmount={emergencyFundAmount}
                hasLiquidAssets={hasLiquidAssets}
                ageOfMoney={ageOfMoney}
              />
            </SectionErrorBoundary>
          </div>
        )}
      </div>
    </div>
  );
}

```

---

## `frontend/src/features/tabs/index.ts`

```ts
export { BudgetTab } from './BudgetTab';
export { EnvelopesTab } from './EnvelopesTab';
export { FixedChargesTab } from './FixedChargesTab';
export { RevenuesTab } from './RevenuesTab';
export { SavingsTab } from './SavingsTab';

```

---

## `frontend/src/features/tabs/useBudgetTabController.ts`

```ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { updateMe } from '../../services/auth.service';
import { updateBudget } from '../../services/budget.service';
import { updateEnvelope } from '../../services/envelope.service';
import { useAuthStore } from '../../store/useAuthStore';
import type {
  AllocationTarget,
  BudgetPeriod,
  BudgetPeriodSummary,
  BudgetSubViewId,
  DashboardLayout,
  EnvelopeItem
} from '../../types/budget.types';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  dismissNudge,
  hasRecommendedBudgetRitual,
  loadProgressiveDisclosureState,
  selectContextualNudge,
  selectTopBudgetBanner,
  type ContextualNudgeId
} from '../../utils/progressiveDisclosure';
import { DASHBOARD_PRESETS, resolveDashboardLayout } from '../analytics/dashboardWidgets';

export interface UseBudgetTabControllerParams {
  budgetSubView: BudgetSubViewId;
  onChangeSubView: (view: BudgetSubViewId) => void;
  budgetViewMode: 'essential' | 'advanced';
  activeBudget: { id: string; name: string; allocationTarget?: AllocationTarget } | null;
  activePeriod: BudgetPeriod | null;
  summary: BudgetPeriodSummary;
  envelopes: EnvelopeItem[];
  variableEnvelopes: EnvelopeItem[];
  quickTemplatesCount: number;
  trendsCount: number;
  anomaliesCount: number;
  daysRemaining: number;
  hasOnDismissAnomaly: boolean;
  onOpenMonthClosing?: () => void;
  onOpenQuickAdd?: () => void;
}

export function useBudgetTabController({
  budgetSubView,
  onChangeSubView,
  budgetViewMode,
  activeBudget,
  activePeriod,
  summary,
  envelopes,
  variableEnvelopes,
  quickTemplatesCount,
  trendsCount,
  anomaliesCount,
  daysRemaining,
  hasOnDismissAnomaly,
  onOpenMonthClosing,
  onOpenQuickAdd
}: UseBudgetTabControllerParams) {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);

  const [isDashboardConfigOpen, setIsDashboardConfigOpen] = useState(false);
  const [isMonthComparatorOpen, setIsMonthComparatorOpen] = useState(false);
  const [isToolsSheetOpen, setIsToolsSheetOpen] = useState(false);
  const [disclosureState, setDisclosureState] = useState(() => loadProgressiveDisclosureState());

  const dashboardLayout = user?.preferences?.dashboardLayout;
  const resolvedLayout = useMemo(
    () => resolveDashboardLayout(dashboardLayout, budgetViewMode),
    [dashboardLayout, budgetViewMode]
  );

  const visibleSubViews = useMemo<BudgetSubViewId[]>(
    () =>
      (['aujourdhui', 'synthese', 'calendrier'] as BudgetSubViewId[]).filter(
        (sub) =>
          sub === 'aujourdhui' ||
          sub === 'synthese' ||
          !resolvedLayout.hiddenSubViews.includes(sub as 'calendrier' | 'patrimoine')
      ),
    [resolvedLayout.hiddenSubViews]
  );

  const fixedCharges = useMemo(
    () => envelopes.filter((item) => item.pillar === 'fixed_charge'),
    [envelopes]
  );

  const effectiveBudgetSubView = visibleSubViews.includes(budgetSubView)
    ? budgetSubView
    : 'synthese';

  useEffect(() => {
    if (effectiveBudgetSubView !== budgetSubView) {
      onChangeSubView('synthese');
    }
  }, [effectiveBudgetSubView, budgetSubView, onChangeSubView]);

  const updateDashboardLayoutMutation = useMutation({
    mutationFn: async (input: {
      layout: DashboardLayout | null;
      budgetViewMode?: 'essential' | 'advanced';
    }) => {
      const updatedUser = await updateMe({
        dashboardLayout: input.layout,
        ...(input.budgetViewMode ? { budgetViewMode: input.budgetViewMode } : {})
      });
      updateUser(updatedUser);
    }
  });

  const updateAllocationTargetMutation = useMutation({
    mutationFn: async (target: AllocationTarget) => {
      if (!activeBudget) return;
      await updateBudget(activeBudget.id, { allocationTarget: target });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['budgets'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const applyRecalibrationMutation = useMutation({
    mutationFn: async ({
      envelopeId,
      suggestedAllocated
    }: {
      envelopeId: string;
      suggestedAllocated: number;
    }) => {
      if (!activePeriod) return;
      await updateEnvelope(activePeriod.id, envelopeId, { allocatedAmount: suggestedAllocated });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] })
      ]);
    }
  });

  const showMilestones = true;
  const showReimbursements = resolvedLayout.isCustom
    ? !resolvedLayout.hiddenSet.has('reimbursements')
    : true;

  const gettingStartedChecklist = useMemo(
    () => computeGettingStartedChecklist({ envelopes, variableEnvelopes, summary }),
    [envelopes, variableEnvelopes, summary]
  );

  const activeNudge = useMemo(
    () =>
      gettingStartedChecklist.isComplete || disclosureState.checklistDismissed
        ? selectContextualNudge({
            trendsCount,
            remainingDays: daysRemaining,
            isPeriodClosed: Boolean(activePeriod?.closedAt),
            totalVariableSpent: summary.spentVariables,
            hasQuickTemplates: quickTemplatesCount > 0,
            budgetViewMode,
            dismissedIds: disclosureState.dismissedNudges
          })
        : null,
    [
      gettingStartedChecklist.isComplete,
      disclosureState.checklistDismissed,
      disclosureState.dismissedNudges,
      trendsCount,
      daysRemaining,
      activePeriod?.closedAt,
      summary.spentVariables,
      quickTemplatesCount,
      budgetViewMode
    ]
  );

  const showGettingStarted =
    !disclosureState.checklistDismissed && !gettingStartedChecklist.isComplete;

  const topBanner = useMemo(
    () =>
      selectTopBudgetBanner({
        isPeriodClosed: Boolean(activePeriod?.closedAt),
        showGettingStarted,
        hasAnomalies: anomaliesCount > 0 && hasOnDismissAnomaly,
        activeNudge
      }),
    [activePeriod?.closedAt, showGettingStarted, anomaliesCount, hasOnDismissAnomaly, activeNudge]
  );

  const hasRecommendedRitual = hasRecommendedBudgetRitual({
    isPeriodClosed: Boolean(activePeriod?.closedAt),
    daysRemaining,
    periodMonth: activePeriod?.month
  });

  const handleNudgeAction = async (nudgeId: ContextualNudgeId) => {
    setDisclosureState(dismissNudge(nudgeId));
    if (nudgeId === 'month_closing') {
      onOpenMonthClosing?.();
    } else if (nudgeId === 'pilotage_preset') {
      await updateDashboardLayoutMutation.mutateAsync({
        layout: DASHBOARD_PRESETS.pilotage.layout,
        budgetViewMode: 'advanced'
      });
    } else if (nudgeId === 'quick_templates') {
      onOpenQuickAdd?.();
    }
  };

  const handleSavePinnedEnvelopes = async (names: string[]) => {
    const updatedUser = await updateMe({ pinnedEnvelopeNames: names });
    updateUser(updatedUser);
  };

  return {
    pinnedEnvelopeNames: user?.preferences?.pinnedEnvelopeNames,
    dashboardLayout,
    resolvedLayout,
    visibleSubViews,
    fixedCharges,
    effectiveBudgetSubView,
    showMilestones,
    showReimbursements,
    gettingStartedChecklist,
    activeNudge,
    topBanner,
    hasRecommendedRitual,
    isDashboardConfigOpen,
    setIsDashboardConfigOpen,
    isMonthComparatorOpen,
    setIsMonthComparatorOpen,
    isToolsSheetOpen,
    setIsToolsSheetOpen,
    isSavingLayout: updateDashboardLayoutMutation.isPending,
    isSavingAllocationTarget: updateAllocationTargetMutation.isPending,
    onDismissChecklist: () => setDisclosureState(dismissChecklist()),
    onDismissNudge: (id: ContextualNudgeId) => setDisclosureState(dismissNudge(id)),
    handleNudgeAction,
    handleSavePinnedEnvelopes,
    saveDashboardLayout: (input: {
      layout: DashboardLayout | null;
      budgetViewMode?: 'essential' | 'advanced';
    }) => updateDashboardLayoutMutation.mutateAsync(input),
    updateAllocationTarget: (target: AllocationTarget) =>
      updateAllocationTargetMutation.mutateAsync(target),
    applyRecalibration: (envelopeId: string, suggestedAllocated: number) =>
      applyRecalibrationMutation.mutateAsync({ envelopeId, suggestedAllocated })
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
import { DropdownSelect } from '../../components/ui/DropdownSelect';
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
                      <DropdownSelect
                        value={op.selectedEnvelopeId}
                        showEmptyOption={false}
                        ariaLabel={t('csvEnvelopeForAria', { label: op.label })}
                        onChange={(nextEnvId) => handleEnvelopeChange(op.id, nextEnvId)}
                        options={envelopes.map((env) => ({
                          value: env.id,
                          label: env.name,
                          icon: env.icon
                        }))}
                      />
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
import { DropdownSelect } from '../../components/ui/DropdownSelect';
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
              <DropdownSelect
                label={t('transferToLabel')}
                value={activeTargetId}
                showEmptyOption={false}
                onChange={setTargetEnvelopeId}
                options={otherEnvelopes.map((item) => ({
                  value: item.id,
                  label: item.name,
                  icon: item.icon,
                  sublabel: formatCurrency(item.allocatedAmount)
                }))}
              />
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
                    ? 'bg-eparnio-violet text-white shadow-xs dark:bg-violet-500 dark:text-white'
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
                    ? 'bg-eparnio-blue text-white shadow-sm'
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
import { DropdownSelect } from '../../../components/ui/DropdownSelect';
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
              <div className="min-w-0 flex-1">
                <DropdownSelect
                  value={part.envelopeId}
                  showEmptyOption={false}
                  ariaLabel={t('splitEnvelopeAria', { index: idx + 1 })}
                  onChange={(nextEnvId) =>
                    onChangeSplitParts((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, envelopeId: nextEnvId } : p))
                    )
                  }
                  options={envelopes.map((env) => ({
                    value: env.id,
                    label: env.name,
                    icon: env.icon
                  }))}
                />
              </div>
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
import { fetchPayeeRules, suggestCategoryServer } from '../../../services/payeeRule.service';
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

  // Suggestion évolutive côté backend (Naïve Bayes multi-mois, source de vérité multi-appareils)
  // avec fallback silencieux sur les règles et le moteur local en mode hors-ligne.
  useEffect(() => {
    if (
      !queryClient ||
      !isOpen ||
      isEditing ||
      envelope ||
      manualEnvelopeLockRef.current ||
      !activeBudgetId ||
      transactionType !== 'expense'
    ) {
      return;
    }

    const trimmed = label.trim();
    if (trimmed.length < 3) return;

    const numericAmount = parseAmountString(amountInput);
    const amountForRule =
      Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : undefined;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      void suggestCategoryServer(activeBudgetId, {
        label: trimmed,
        amount: amountForRule,
        date: dateValue
      })
        .then((suggestion) => {
          if (cancelled || !suggestion || manualEnvelopeLockRef.current) return;
          const exists = envelopes.some((env) => env.id === suggestion.envelopeId);
          if (!exists) return;

          const serverKey = `server:${suggestion.source}:${suggestion.envelopeId}`;
          if (lastAutoRuleKeyRef.current === serverKey) return;
          lastAutoRuleKeyRef.current = serverKey;

          setSelectedEnvelopeId(suggestion.envelopeId);
          setSuggestedEnvelopeId(suggestion.envelopeId);
        })
        .catch(() => {
          // Mode hors-ligne ou erreur transitoire : le fallback local reste actif.
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    queryClient,
    isOpen,
    isEditing,
    envelope,
    activeBudgetId,
    transactionType,
    label,
    amountInput,
    dateValue,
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
