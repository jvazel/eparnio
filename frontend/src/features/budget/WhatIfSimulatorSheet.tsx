import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { NumericKeypad } from '../../components/ui/NumericKeypad';
import { PillSelect } from '../../components/ui/PillSelect';
import { useTranslation } from '../../i18n';
import type { CashFlowPoint } from '../../services/calendar.service';
import { createEnvelope } from '../../services/envelope.service';
import { createTransaction } from '../../services/transaction.service';
import type { EnvelopeItem } from '../../types/budget.types';
import type { PeriodPredictionsResult } from '../../types/prediction.types';
import {
  buildAnnualTrendScenarios,
  type WhatIfPresetScenario,
} from './whatIfScenarios';
import { simulateWhatIf, type SimulationType } from './whatIfSimulator';

interface WhatIfSimulatorSheetProps {
  isOpen: boolean;
  onClose: () => void;
  periodId: string;
  remainingToLive: number;
  remainingToAllocate: number;
  daysRemaining: number;
  totalIncome: number;
  variableEnvelopes: EnvelopeItem[];
  cashFlowCurve?: CashFlowPoint[];
  predictions?: PeriodPredictionsResult | null;
}

export function WhatIfSimulatorSheet({
  isOpen,
  onClose,
  periodId,
  remainingToLive,
  remainingToAllocate,
  daysRemaining,
  totalIncome,
  variableEnvelopes,
  cashFlowCurve,
  predictions,
}: WhatIfSimulatorSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [amountInput, setAmountInput] = useState('0');
  const [simType, setSimType] = useState<SimulationType>('one_time');
  const [installmentsCount, setInstallmentsCount] = useState(3);
  const [label, setLabel] = useState('');
  const [selectedEnvelopeId, setSelectedEnvelopeId] = useState(
    variableEnvelopes[0]?.id ?? ''
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const numericAmount = useMemo(() => {
    const parsed = Number.parseFloat(amountInput.replace(',', '.'));
    return Number.isFinite(parsed) ? parsed : 0;
  }, [amountInput]);

  const presetScenarios = useMemo(
    () => buildAnnualTrendScenarios(predictions, totalIncome),
    [predictions, totalIncome]
  );

  const applyPresetScenario = (scenario: WhatIfPresetScenario) => {
    const amount = Math.abs(
      scenario.incomeDelta || scenario.expenseDelta || scenario.savingsDelta
    );
    setSimType(scenario.id === 'savings-boost' ? 'recurring_fixed' : 'one_time');
    setAmountInput(String(Math.round(amount * 100) / 100));
    setLabel(
      scenario.titleKey === 'incomeDrop'
        ? t('whatIfScenarioIncomeDrop')
        : scenario.titleKey === 'seasonalPeak'
          ? t('whatIfScenarioSeasonalPeak')
          : t('whatIfScenarioSavingsBoost')
    );
    setErrorMsg(null);
  };

  const result = useMemo(
    () =>
      simulateWhatIf({
        type: simType,
        amount: numericAmount,
        installmentsCount,
        remainingToLive,
        remainingToAllocate,
        daysRemaining,
        totalIncome,
        cashFlowCurve,
      }),
    [
      simType,
      numericAmount,
      installmentsCount,
      remainingToLive,
      remainingToAllocate,
      daysRemaining,
      totalIncome,
      cashFlowCurve,
    ]
  );

  const saveMutation = useMutation({
    mutationFn: async () => {
      const cleanLabel = label.trim() || t('whatIfDefaultLabel');
      if (simType === 'one_time') {
        const targetEnvId = selectedEnvelopeId || variableEnvelopes[0]?.id;
        if (!targetEnvId) {
          throw new Error(t('whatIfNoEnvelopeError'));
        }
        await createTransaction(periodId, {
          envelopeId: targetEnvId,
          amount: numericAmount,
          label: cleanLabel,
          date: new Date().toISOString(),
        });
      } else {
        await createEnvelope(periodId, {
          pillar: 'fixed_charge',
          name: cleanLabel,
          icon: '📌',
          color: '#8B5CF6',
          allocatedAmount: result.monthlyImpact,
          isRecurring: true,
          recurrenceFrequency: 'monthly',
          recurrenceRemainingCount:
            simType === 'installments' ? installmentsCount : undefined,
          date: new Date().toISOString(),
        });
      }
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['transactions'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
      ]);
      onClose();
    },
    onError: (err: unknown) => {
      setErrorMsg(err instanceof Error ? err.message : t('whatIfSaveError'));
    },
  });

  const feasibilityBadge =
    result.feasibility === 'compatible'
      ? {
          text: t('whatIfFeasibleCompatible'),
          Icon: CheckCircle2,
          classes:
            'border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300',
        }
      : result.feasibility === 'tight'
        ? {
            text: t('whatIfFeasibleTight'),
            Icon: AlertTriangle,
            classes:
              'border-amber-200/70 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300',
          }
        : {
            text: t('whatIfFeasibleRisk'),
            Icon: ShieldAlert,
            classes:
              'border-red-200/70 bg-red-50 text-red-700 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300',
          };
  const FeasibilityIcon = feasibilityBadge.Icon;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('whatIfTitle')}
      errorMessage={errorMsg}
      footer={
        <button
          type="button"
          disabled={numericAmount <= 0 || saveMutation.isPending}
          onClick={() => {
            setErrorMsg(null);
            saveMutation.mutate();
          }}
          className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-[#1D7DFA] to-[#7C3AED] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-45"
        >
          {saveMutation.isPending ? t('whatIfSaving') : t('whatIfSaveRealButton')}
        </button>
      }
    >
      <div className="space-y-3.5">
        <p className="px-1 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Testez l’impact d’un achat ou d’un abonnement sur votre reste à vivre.{' '}
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Rien n’est enregistré tant que vous ne validez pas.
          </span>
        </p>

        {presetScenarios.length > 0 && (
          <div className="space-y-1.5" data-testid="whatif-preset-scenarios">
            <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('whatIfScenariosTitle')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {presetScenarios.map((scenario) => {
                const title =
                  scenario.titleKey === 'incomeDrop'
                    ? t('whatIfScenarioIncomeDrop')
                    : scenario.titleKey === 'seasonalPeak'
                      ? t('whatIfScenarioSeasonalPeak')
                      : t('whatIfScenarioSavingsBoost');
                const delta =
                  scenario.incomeDelta ||
                  scenario.expenseDelta ||
                  scenario.savingsDelta;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => applyPresetScenario(scenario)}
                    title={scenario.reason}
                    className="min-h-9 rounded-full border border-violet-200/80 bg-violet-50/80 px-3 py-1.5 text-xs font-semibold text-violet-800 transition-colors hover:border-violet-400 hover:bg-violet-100 dark:border-violet-800/70 dark:bg-violet-950/40 dark:text-violet-200 dark:hover:border-violet-600"
                  >
                    <span>{title}</span>{' '}
                    <span className="privacy-amount tabular-nums opacity-80">
                      ({delta > 0 ? `+${Math.round(delta)}` : Math.round(delta)} €)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Montant Hero */}
        <div className="rounded-2xl border border-violet-100/80 bg-gradient-to-br from-violet-50/90 to-blue-50/70 px-4 py-3.5 text-center dark:border-slate-700/80 dark:from-slate-800/90 dark:to-slate-900/90">
          <p className="privacy-amount font-display text-4xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
            {numericAmount.toLocaleString('fr-FR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            €
          </p>
          {simType === 'installments' && (
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
              {t('whatIfInstallmentsSummary', {
                monthly: result.monthlyImpact.toFixed(2),
                count: installmentsCount,
              })}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            {[50, 100, 300].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => setAmountInput(String(Math.round((numericAmount + quick) * 100) / 100))}
                className="min-h-8 rounded-full border border-white/80 bg-white/80 px-3 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500"
              >
                +{quick} €
              </button>
            ))}
            {numericAmount > 0 && (
              <button
                type="button"
                onClick={() => setAmountInput('0')}
                className="min-h-8 rounded-full px-2.5 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              >
                Effacer
              </button>
            )}
          </div>
        </div>

        {/* Sélecteur de type */}
        <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800">
          {(
            [
              { key: 'one_time', label: t('whatIfTypeOneTime') },
              { key: 'recurring_fixed', label: t('whatIfTypeRecurring') },
              { key: 'installments', label: t('whatIfTypeInstallments') },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSimType(opt.key)}
              className={`min-h-10 rounded-xl px-2 py-1.5 text-xs font-semibold transition-all ${
                simType === opt.key
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {simType === 'installments' && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[3, 4, 12].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setInstallmentsCount(n)}
                className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  installmentsCount === n
                    ? 'bg-eparnio-violet text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {n}x
              </button>
            ))}
            <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-1 py-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                aria-label="Diminuer le nombre de mensualités"
                onClick={() => setInstallmentsCount((prev) => Math.max(2, prev - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                −
              </button>
              <span className="min-w-[2.5rem] text-center text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {installmentsCount}x
              </span>
              <button
                type="button"
                aria-label="Augmenter le nombre de mensualités"
                onClick={() => setInstallmentsCount((prev) => Math.min(60, prev + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Badge faisabilité + Avant / Après */}
        <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
          <div
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold ${feasibilityBadge.classes}`}
          >
            <FeasibilityIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feasibilityBadge.text}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('whatIfRemainingToLive')}
              </p>
              <p className="privacy-amount mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {result.remainingToLiveBefore.toFixed(0)} € →{' '}
                <span
                  className={
                    result.remainingToLiveAfter < 0
                      ? 'text-red-500'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }
                >
                  {result.remainingToLiveAfter.toFixed(0)} €
                </span>
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/80">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('whatIfDailyBudget')}
              </p>
              <p className="privacy-amount mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {result.dailyBudgetBefore.toFixed(1)} € → {result.dailyBudgetAfter.toFixed(1)} €
              </p>
            </div>
          </div>

          {result.remainingToLiveBefore > 0 && numericAmount > 0 && (
            <div className="space-y-1">
              {(() => {
                const absorbedPercent = Math.min(
                  100,
                  Math.max(0, Math.round((result.monthlyImpact / result.remainingToLiveBefore) * 100))
                );
                const remainingPercent = Math.max(0, 100 - absorbedPercent);
                const isOver = result.remainingToLiveAfter < 0;
                return (
                  <>
                    <div
                      className="flex h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
                      aria-hidden="true"
                    >
                      <div
                        className={`h-full transition-[width] duration-300 motion-reduce:transition-none ${
                          isOver ? 'bg-red-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${remainingPercent}%` }}
                      />
                      <div
                        className="h-full bg-violet-500/80 transition-[width] duration-300 motion-reduce:transition-none"
                        style={{ width: `${absorbedPercent}%` }}
                      />
                    </div>
                    <p className="text-center text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                      {isOver
                        ? 'Dépasse votre reste à vivre actuel'
                        : `Absorbe ${absorbedPercent} % de votre reste à vivre`}
                    </p>
                  </>
                );
              })()}
            </div>
          )}

          {numericAmount > 0 && (totalIncome > 0 || simType !== 'one_time') && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {totalIncome > 0 && (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {Math.round((result.monthlyImpact / totalIncome) * 100)} % des revenus
                </span>
              )}
              {simType !== 'one_time' && (
                <span className="privacy-amount rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                  Soit {Math.round(result.monthlyImpact * 12)} €/an
                </span>
              )}
            </div>
          )}

          {numericAmount > 0 && simType === 'one_time' && (() => {
            const targetEnv =
              variableEnvelopes.find((env) => env.id === selectedEnvelopeId) ??
              variableEnvelopes[0];
            if (!targetEnv) return null;
            const envBudget = targetEnv.allocatedAmount + (targetEnv.rolloverAmount ?? 0);
            const envRemainingBefore = Math.round((envBudget - targetEnv.spentOrPaidAmount) * 100) / 100;
            const envRemainingAfter = Math.round((envRemainingBefore - numericAmount) * 100) / 100;
            const envOver = envRemainingAfter < 0;
            return (
              <div
                className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-xs ${
                  envOver
                    ? 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                    : 'bg-emerald-50/80 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300'
                }`}
              >
                <span className="truncate font-semibold">
                  <span aria-hidden="true">{targetEnv.icon}</span> {targetEnv.name}
                </span>
                <span className="privacy-amount shrink-0 font-bold tabular-nums">
                  {envRemainingBefore.toFixed(0)} € → {envRemainingAfter.toFixed(0)} €
                </span>
              </div>
            );
          })()}

          {result.projectedEndBalanceAfter !== null && (
            <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 tabular-nums">
              {t('whatIfProjectedEndBalancePrefix')}{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                {result.projectedEndBalanceAfter.toFixed(2)} €
              </strong>
            </p>
          )}
        </div>

        {/* Nom & Enveloppe */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-3 shadow-sm space-y-2">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder={t('whatIfLabelPlaceholder')}
            className="w-full text-sm bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 outline-none"
          />
          {simType === 'one_time' && variableEnvelopes.length > 0 && (
            <PillSelect
              label={t('whatIfTargetEnvelopeLabel')}
              value={selectedEnvelopeId}
              onChange={setSelectedEnvelopeId}
              options={variableEnvelopes.map((env) => ({
                value: env.id,
                label: env.name,
                icon: env.icon,
              }))}
            />
          )}
        </div>

        <NumericKeypad value={amountInput} onChange={setAmountInput} />
      </div>
    </BottomSheet>
  );
}
