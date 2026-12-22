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
                  ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-700 dark:text-violet-300'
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
                  ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-700 dark:text-violet-300'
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
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-eparnio-violet disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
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
                  <ArrowLeftRight className="h-3.5 w-3.5 text-eparnio-violet" aria-hidden="true" />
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
