import { useQueryClient } from '@tanstack/react-query';
import { lazy, type ComponentProps } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import type { BudgetSwitcherOverlay as BudgetSwitcherOverlayType } from '../../components/layout/BudgetSwitcher';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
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

  isPlaceholderAddOpen: boolean;
  placeholderTitle: string;
  onClosePlaceholderAdd: () => void;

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
  isPlaceholderAddOpen,
  placeholderTitle,
  onClosePlaceholderAdd,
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
      <BottomSheet
        isOpen={isPlaceholderAddOpen}
        onClose={onClosePlaceholderAdd}
        title={placeholderTitle || 'Action rapide'}
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Ce module ({placeholderTitle.toLowerCase()}) sera disponible dès les prochaines étapes
            de développement.
          </p>
          <Button fullWidth onClick={onClosePlaceholderAdd}>
            Fermer l’aperçu
          </Button>
        </div>
      </BottomSheet>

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
