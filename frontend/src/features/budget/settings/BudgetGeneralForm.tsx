import type { FormEvent } from 'react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import type { BudgetType } from '../../../types/budget.types';

export interface BudgetGeneralFormProps {
  mode: 'edit' | 'create';
  name: string;
  type: BudgetType;
  budgetStartDay: number;
  cyclePreviewText: string;
  error: string | null;
  isSaving: boolean;
  isDirty: boolean;
  onNameChange: (value: string) => void;
  onTypeChange: (value: BudgetType) => void;
  onBudgetStartDayChange: (value: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function BudgetGeneralForm({
  mode,
  name,
  type,
  budgetStartDay,
  cyclePreviewText,
  error,
  isSaving,
  isDirty,
  onNameChange,
  onTypeChange,
  onBudgetStartDayChange,
  onSubmit
}: BudgetGeneralFormProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      className="space-y-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
    >
      <div>
        <label
          htmlFor="budget-space-name"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {t('settingsSpaceNameLabel')}
        </label>
        <input
          id="budget-space-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder={t('settingsSpaceNamePlaceholder')}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder:text-slate-500"
        />
      </div>

      {mode === 'create' ? (
        <fieldset>
          <legend className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            {t('settingsSpaceTypeLegend')}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <label
              className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold ${
                type === 'personal'
                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <input
                type="radio"
                name="budgetType"
                value="personal"
                checked={type === 'personal'}
                onChange={() => onTypeChange('personal')}
                className="sr-only"
              />
              {t('settingsTypePersonal')}
            </label>
            <label
              className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold ${
                type === 'shared'
                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <input
                type="radio"
                name="budgetType"
                value="shared"
                checked={type === 'shared'}
                onChange={() => onTypeChange('shared')}
                className="sr-only"
              />
              {t('settingsTypeShared')}
            </label>
          </div>
        </fieldset>
      ) : null}

      <div>
        <label
          htmlFor="budget-space-start-day"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {t('settingsStartDayLabel')}
        </label>
        <input
          id="budget-space-start-day"
          name="budgetStartDay"
          type="number"
          inputMode="numeric"
          min={1}
          max={31}
          required
          value={budgetStartDay}
          onChange={(e) => onBudgetStartDayChange(Number(e.target.value))}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[1, 25, 27, 28].map((presetDay) => {
            const isActive = budgetStartDay === presetDay;
            return (
              <button
                key={presetDay}
                type="button"
                onClick={() => onBudgetStartDayChange(presetDay)}
                className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-500'
                }`}
              >
                {presetDay === 1 ? t('settingsQuickStartDayFirst') : String(presetDay)}
              </button>
            );
          })}
        </div>
        {Number.isInteger(budgetStartDay) && budgetStartDay >= 1 && budgetStartDay <= 31 ? (
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {cyclePreviewText}
          </p>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}

      <Button type="submit" fullWidth disabled={isSaving || (mode === 'edit' && !isDirty)}>
        {isSaving
          ? t('settingsValidating')
          : mode === 'create'
            ? t('settingsCreateSpaceButton')
            : t('settingsSaveChangesButton')}
      </Button>
    </form>
  );
}
