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
