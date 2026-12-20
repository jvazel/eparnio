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
