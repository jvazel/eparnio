import { Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { formatCurrency } from '../../../utils/format';

export interface ExpenseSheetFooterProps {
  isEditing: boolean;
  isSubmitting: boolean;
  numericAmount: number;
  canDelete: boolean;
  isConfirmingDelete: boolean;
  onStartDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

/**
 * Pied collant de validation et de suppression sécurisée du tiroir de dépense.
 */
export function ExpenseSheetFooter({
  isEditing,
  isSubmitting,
  numericAmount,
  canDelete,
  isConfirmingDelete,
  onStartDelete,
  onCancelDelete,
  onConfirmDelete
}: ExpenseSheetFooterProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="sticky bottom-0 z-10 -mx-3.5 space-y-2 border-t border-slate-200/70 bg-white/95 px-3.5 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
        {isSubmitting
          ? t('savingButton')
          : `${isEditing ? t('saveButton') : t('addButton')}${
              numericAmount > 0 ? ` · ${formatCurrency(numericAmount)}` : ''
            }`}
      </Button>

      {isEditing && canDelete && (
        <div>
          {!isConfirmingDelete ? (
            <Button
              type="button"
              variant="danger"
              fullWidth
              disabled={isSubmitting}
              onClick={onStartDelete}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {t('deleteButton')}
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isSubmitting}
                onClick={onCancelDelete}
              >
                {t('cancelButton')}
              </Button>
              <Button
                type="button"
                variant="danger"
                fullWidth
                disabled={isSubmitting}
                onClick={onConfirmDelete}
              >
                {t('confirmDeleteButton')}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
