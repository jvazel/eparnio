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
