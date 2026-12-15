import { AlertTriangle, Check } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import type { ApplyTemplateResult } from '../../../services/budgetTemplate.service';

export interface TemplatePreviewSectionProps {
  previewResult: ApplyTemplateResult;
  formatEuro: (amount: number) => string;
  isBusy: boolean;
  onBack: () => void;
  onConfirmApply: () => void;
}

export function TemplatePreviewSection({
  previewResult,
  formatEuro,
  isBusy,
  onBack,
  onConfirmApply
}: TemplatePreviewSectionProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/70">
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {t('templatesRemainingToAllocate')}
          </span>
          <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatEuro(previewResult.summaryBefore.remainingToAllocate)} →{' '}
            {formatEuro(previewResult.summaryAfter.remainingToAllocate)}
          </p>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">
            {t('templatesRemainingToLive')}
          </span>
          <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatEuro(previewResult.summaryBefore.remainingToLive)} →{' '}
            {formatEuro(previewResult.summaryAfter.remainingToLive)}
          </p>
        </div>
      </div>

      {previewResult.warnings.length > 0 ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/60 dark:bg-amber-950/40">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('templatesWarningsTitle')}</span>
          </div>
          <ul className="mt-1 space-y-1 text-xs text-amber-800 dark:text-amber-200">
            {previewResult.warnings.map((w) => (
              <li key={w}>• {w}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
        {previewResult.changes.map((c, idx) => (
          <div
            key={`${c.pillar}-${c.name}-${idx}`}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {c.icon} {c.name}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {c.status === 'created'
                  ? t('templatesStatusCreated')
                  : c.status === 'reset_to_zero'
                    ? t('templatesStatusResetToZero')
                    : c.status === 'updated'
                      ? t('templatesStatusUpdated')
                      : t('templatesStatusUnchanged')}
              </p>
            </div>
            <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {formatEuro(c.previousAmount)} → {formatEuro(c.newAmount)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          className="flex-1"
          disabled={isBusy}
          onClick={onBack}
        >
          {t('templatesBackButton')}
        </Button>
        <Button
          type="button"
          variant="primary"
          className="flex-1"
          disabled={isBusy}
          onClick={onConfirmApply}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isBusy ? t('templatesApplyingButton') : t('templatesConfirmApplyButton')}
        </Button>
      </div>
    </div>
  );
}
