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
