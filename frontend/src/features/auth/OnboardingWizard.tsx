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
import { listBudgets } from '../../services/budget.service';
import { bootstrapCurrentPeriod } from '../../services/period.service';
import { useAuthStore } from '../../store/useAuthStore';
import { downloadRecoveryKeyFile } from '../../utils/format';

const PAYDAY_PRESETS = [1, 25, 27, 28];

/**
 * Parcours pédagogique en 3 étapes expliquant la méthode Budget Base Zéro
 * et configurant le jour de début de cycle (`budgetStartDay`).
 */
export function OnboardingWizard() {
  const { t } = useTranslation('authDomain');
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const lastRecoveryKey = useAuthStore((state) => state.lastRecoveryKey);
  const updateUser = useAuthStore((state) => state.updateUser);
  const setLastRecoveryKey = useAuthStore((state) => state.setLastRecoveryKey);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [budgetStartDay, setBudgetStartDay] = useState<number>(
    user?.preferences.budgetStartDay ?? 1
  );
  const [monthlyIncome, setMonthlyIncome] = useState<number>(2000);
  const [fixedAmount, setFixedAmount] = useState<number>(800);
  const [groceriesAmount, setGroceriesAmount] = useState<number>(400);
  const [leisureAmount, setLeisureAmount] = useState<number>(300);
  const [savingsAmount, setSavingsAmount] = useState<number>(500);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [copiedRecoveryKey, setCopiedRecoveryKey] = useState(false);
  const [downloadedRecoveryKey, setDownloadedRecoveryKey] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleCopyRecoveryKey = async () => {
    if (!lastRecoveryKey) return;
    try {
      await navigator.clipboard?.writeText(lastRecoveryKey);
    } catch {
      // Ignore les environnements sans presse-papiers actif
    }
    setCopiedRecoveryKey(true);
  };

  const handleDownloadRecoveryKey = () => {
    if (!lastRecoveryKey) return;
    downloadRecoveryKeyFile(lastRecoveryKey, user?.email);
    setDownloadedRecoveryKey(true);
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
          const budgets = await listBudgets();
          const primaryBudget = budgets[0];
          if (primaryBudget) {
            await bootstrapCurrentPeriod(primaryBudget.id, {
              monthlyIncome,
              fixedAmount,
              groceriesAmount,
              leisureAmount,
              savingsAmount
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
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between bg-[#F6F7FB] px-4 py-8">
      <div>
        <div className="mb-5 text-center">
          <span
            className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#8B3DFF] text-2xl shadow-sm"
            aria-hidden="true"
          >
            {user?.avatarEmoji ?? '🧑'}
          </span>
          <h1 className="text-xl font-bold text-slate-900">
            {t('onboardingWelcomeTitle', { name: user?.displayName ?? '' })}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t('onboardingSubtitle')}
          </p>
        </div>

        <nav aria-label={t('onboardingProgressAriaLabel')} className="mb-5">
          <ol className="grid grid-cols-3 gap-2">
            {[
              { id: 1, label: t('onboardingStep1Label') },
              { id: 2, label: t('onboardingStep2Label') },
              { id: 3, label: t('onboardingStep3Label') }
            ].map((item) => {
              const isActive = step === item.id;
              const isDone = step > item.id;
              return (
                <li
                  key={item.id}
                  aria-current={isActive ? 'step' : undefined}
                  className={`rounded-2xl px-2.5 py-2 text-center text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-sm'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-white text-slate-500'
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
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  {t('onboardingStep1Title')}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                {t('onboardingStep1DescBefore')}
                <strong>0,00 €</strong>
                {t('onboardingStep1DescAfter')}
              </p>
              <div className="rounded-2xl bg-slate-50 p-3.5 text-center text-xs font-semibold text-slate-800">
                {t('onboardingFormulaPrefix')}{' '}
                <span className="text-emerald-600 font-bold">0 €</span>
              </div>
              {lastRecoveryKey ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900">
                      <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('onboardingRecoveryKeyTitle')}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleCopyRecoveryKey()}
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
                            {t('onboardingRecoveryKeyCopy')}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadRecoveryKey}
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
                  <p className="mt-2 select-all rounded-xl bg-white px-3 py-2 text-center font-mono text-sm font-bold tracking-wider text-slate-900">
                    {lastRecoveryKey}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-amber-800">
                    {t('onboardingRecoveryKeyNote')}
                  </p>
                </div>
              ) : null}
              <Button fullWidth onClick={() => setStep(2)}>
                {t('onboardingNextToPillars')}
              </Button>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  {t('onboardingStep2Title')}
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>
                    <strong>{t('onboardingPillar1Title')}</strong> {t('onboardingPillar1Desc')}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                  <span>
                    <strong>{t('onboardingPillar2Title')}</strong> {t('onboardingPillar2Desc')}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                  <span>
                    <strong>{t('onboardingPillar3Title')}</strong> {t('onboardingPillar3Desc')}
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
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  {t('onboardingStep3Title')}
                </h2>
              </div>
              <p className="text-sm text-slate-600">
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
                        ? 'bg-[#1D7DFA] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {t('onboardingPaydayPreset', { day })}
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="budget-start-day"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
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
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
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
            <div className="space-y-4">
              {(() => {
                const remaining =
                  Math.round(
                    (monthlyIncome -
                      (fixedAmount + groceriesAmount + leisureAmount + savingsAmount)) *
                      100
                  ) / 100;
                const isBalanced = remaining === 0 && monthlyIncome > 0;

                return isCelebrating ? (
                  <div className="space-y-4 py-4 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl dark:bg-emerald-900/40 animate-bounce">
                      🎉
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                      {t('onboardingCelebrateTitle')}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {t('onboardingCelebrateDescBefore')}
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        0,00 €
                      </span>
                      {t('onboardingCelebrateDescAfter')}
                    </p>
                    <div className="space-y-2.5">
                      <Button
                        type="button"
                        fullWidth
                        disabled={isSaving}
                        onClick={() => void finishOnboarding(true)}
                      >
                        {isSaving
                          ? t('onboardingCreatingBudget')
                          : t('onboardingCreateWithAmounts')}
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

                    <div
                      className={`rounded-2xl p-3 text-center ${
                        isBalanced
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-200'
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wide">
                        {t('onboardingRemainingToAllocate')}
                      </p>
                      <p className="text-2xl font-extrabold tabular-nums">
                        {remaining.toFixed(2).replace('.', ',')} €
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <label className="space-y-1">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {t('onboardingFieldIncome')}
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={monthlyIncome}
                          onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {t('onboardingFieldFixed')}
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={fixedAmount}
                          onChange={(e) => setFixedAmount(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {t('onboardingFieldGroceries')}
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={groceriesAmount}
                          onChange={(e) => setGroceriesAmount(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {t('onboardingFieldLeisure')}
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={leisureAmount}
                          onChange={(e) => setLeisureAmount(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {t('onboardingFieldSavings')}
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={savingsAmount}
                        onChange={(e) => setSavingsAmount(Math.max(0, Number(e.target.value)))}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold tabular-nums dark:border-slate-700 dark:bg-slate-800"
                      />
                    </label>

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
                      <Button variant="secondary" className="flex-1" onClick={() => setStep(3)}>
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
                );
              })()}
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
