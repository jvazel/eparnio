import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

export interface TemplateSnapshotFormProps {
  isEn: boolean;
  name: string;
  setName: (val: string) => void;
  icon: string;
  setIcon: (val: string) => void;
  templateIcons: readonly string[];
  isBusy: boolean;
  onBack: () => void;
  onSave: () => void;
}

export function TemplateSnapshotForm({
  isEn,
  name,
  setName,
  icon,
  setIcon,
  templateIcons,
  isBusy,
  onBack,
  onSave
}: TemplateSnapshotFormProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500 dark:text-slate-400">{t('templatesSnapshotIntro')}</p>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { icon: '🌿', fr: 'Mois normal', en: 'Normal month' },
            { icon: '❄️', fr: 'Mois serré', en: 'Tight month' },
            { icon: '✈️', fr: 'Vacances', en: 'Vacation' },
            { icon: '🛡️', fr: 'Épargne max', en: 'Max savings' }
          ] as const
        ).map((preset) => (
          <button
            key={preset.fr}
            type="button"
            onClick={() => {
              setName(isEn ? preset.en : preset.fr);
              setIcon(preset.icon);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <span aria-hidden="true">{preset.icon}</span>
            <span>{isEn ? preset.en : preset.fr}</span>
          </button>
        ))}
      </div>
      <div>
        <label
          htmlFor="tpl-snapshot-name"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          {t('templatesNameLabel')}
        </label>
        <input
          id="tpl-snapshot-name"
          type="text"
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('templatesSnapshotPlaceholder')}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {templateIcons.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => setIcon(emoji)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg ${
              icon === emoji
                ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/50'
                : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onBack}>
          {t('templatesBackButton')}
        </Button>
        <Button
          type="button"
          variant="primary"
          className="flex-1"
          disabled={isBusy}
          onClick={onSave}
        >
          {isBusy ? t('templatesSavingButton') : t('templatesSaveButton')}
        </Button>
      </div>
    </div>
  );
}
