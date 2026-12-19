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
