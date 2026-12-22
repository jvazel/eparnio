import { Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { formatCurrency } from '../../../utils/format';

export interface CreationFormFooterProps {
  formId?: string;
  isEditing: boolean;
  isSubmitting: boolean;
  numericAmount: number;
  hasDelete: boolean;
  isConfirmingDelete: boolean;
  onStartDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}

export function CreationFormFooter({
  formId,
  isEditing,
  isSubmitting,
  numericAmount,
  hasDelete,
  isConfirmingDelete,
  onStartDelete,
  onCancelDelete,
  onConfirmDelete
}: CreationFormFooterProps) {
  const { t } = useTranslation('transactionsDomain');

  return (
    <div className="space-y-2">
      <Button type="submit" form={formId} variant="primary" fullWidth disabled={isSubmitting}>
        {isSubmitting
          ? t('savingButton')
          : `${isEditing ? t('saveButton') : t('addButton')}${
              numericAmount > 0 ? ` · ${formatCurrency(numericAmount)}` : ''
            }`}
      </Button>

      {isEditing && hasDelete && (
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
