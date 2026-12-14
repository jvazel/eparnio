import { AlertTriangle, Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

export interface BudgetDangerZoneProps {
  budgetName: string;
  confirmDelete: boolean;
  isSaving: boolean;
  onRequestDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

export function BudgetDangerZone({
  budgetName,
  confirmDelete,
  isSaving,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete
}: BudgetDangerZoneProps) {
  const { t } = useTranslation('budgetToolsDomain');

  return (
    <div className="space-y-2 rounded-2xl border border-red-200/80 bg-red-50/50 p-3.5 dark:border-red-900/50 dark:bg-red-950/20">
      <div className="flex items-center gap-1.5">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
        <p className="text-[11px] font-bold uppercase tracking-wider text-red-700 dark:text-red-300">
          {t('settingsDangerZoneHeading')}
        </p>
      </div>
      <p className="text-xs text-red-700/80 dark:text-red-300/80">
        {t('settingsDangerZoneHint')}
      </p>
      {confirmDelete ? (
        <div className="space-y-2 pt-1">
          <p className="text-xs font-semibold text-red-700 dark:text-red-300">
            {t('settingsConfirmDeletePrompt', { name: budgetName })}
          </p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={onCancelDelete}
            >
              {t('settingsCancel')}
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              disabled={isSaving}
              onClick={onConfirmDelete}
            >
              {t('settingsConfirmDeleteButton')}
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="danger" fullWidth onClick={onRequestDelete}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          {t('settingsDeleteSpaceButton')}
        </Button>
      )}
    </div>
  );
}
