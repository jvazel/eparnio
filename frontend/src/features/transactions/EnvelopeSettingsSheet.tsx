import { ArrowLeftRight, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeSettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  envelope: EnvelopeItem;
  otherEnvelopes: EnvelopeItem[];
  allocated: number;
  remaining: number;
  isRebalancing: boolean;
  isDeletingEnvelope: boolean;
  onEditEnvelope: (envelope: EnvelopeItem) => void;
  onRebalanceEnvelope: (
    sourceEnvelopeId: string,
    targetEnvelopeId: string,
    amount: number
  ) => Promise<void> | void;
  onTransferToSavings?: (envelope: EnvelopeItem) => void;
  onDeleteEnvelope: (envelopeId: string) => Promise<void> | void;
}

export function EnvelopeSettingsSheet({
  isOpen,
  onClose,
  envelope,
  otherEnvelopes,
  allocated,
  remaining,
  isRebalancing,
  isDeletingEnvelope,
  onEditEnvelope,
  onRebalanceEnvelope,
  onTransferToSavings,
  onDeleteEnvelope
}: EnvelopeSettingsSheetProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');
  const [showRebalance, setShowRebalance] = useState(false);
  const [targetEnvelopeId, setTargetEnvelopeId] = useState('');
  const [rebalanceAmount, setRebalanceAmount] = useState('');
  const [rebalanceError, setRebalanceError] = useState<string | null>(null);
  const [confirmDeleteEnvelope, setConfirmDeleteEnvelope] = useState(false);

  const activeTargetId =
    targetEnvelopeId && otherEnvelopes.some((item) => item.id === targetEnvelopeId)
      ? targetEnvelopeId
      : (otherEnvelopes[0]?.id ?? '');

  const handleClose = () => {
    setShowRebalance(false);
    setConfirmDeleteEnvelope(false);
    setRebalanceError(null);
    onClose();
  };

  const handleRebalanceSubmit = async () => {
    setRebalanceError(null);
    const parsed = Number.parseFloat(rebalanceAmount.replace(',', '.'));
    if (!activeTargetId) {
      setRebalanceError(t('rebalanceNoOtherEnvelope'));
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setRebalanceError(t('rebalanceAmountPositive'));
      return;
    }
    if (parsed > allocated) {
      setRebalanceError(t('rebalanceExceedsBudget'));
      return;
    }

    await onRebalanceEnvelope(envelope.id, activeTargetId, parsed);
    setRebalanceAmount('');
    handleClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={handleClose}
      title={t('settingsSheetTitle', { name: envelope.name })}
    >
      <div className="space-y-3">
        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={() => {
            handleClose();
            onEditEnvelope(envelope);
          }}
        >
          <Pencil className="mr-2 h-4 w-4" aria-hidden="true" />
          {t('envelopeEditTitle')}
        </Button>

        {otherEnvelopes.length > 0 && (
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              setShowRebalance((prev) => !prev);
              setRebalanceError(null);
            }}
          >
            <ArrowLeftRight className="mr-2 h-4 w-4" aria-hidden="true" />
            {t('rebalanceWithOtherButton')}
          </Button>
        )}

        {onTransferToSavings && remaining > 0 && (
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              handleClose();
              onTransferToSavings(envelope);
            }}
          >
            <ArrowLeftRight className="mr-2 h-4 w-4" aria-hidden="true" />
            {tCommon('envelopeSavingsTransfer.transferToSavingsCta')}
          </Button>
        )}

        {showRebalance && otherEnvelopes.length > 0 && (
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div>
              <label
                htmlFor="rebalance-target-page"
                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('transferToLabel')}
              </label>
              <select
                id="rebalance-target-page"
                value={activeTargetId}
                onChange={(event) => setTargetEnvelopeId(event.target.value)}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              >
                {otherEnvelopes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.icon} {item.name} ({formatCurrency(item.allocatedAmount)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="rebalance-amount-page"
                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('transferAmountLabel')}
              </label>
              <input
                id="rebalance-amount-page"
                type="text"
                inputMode="decimal"
                value={rebalanceAmount}
                onChange={(event) => setRebalanceAmount(event.target.value)}
                placeholder={t('transferAmountPlaceholder')}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              />
            </div>
            {rebalanceError && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {rebalanceError}
              </p>
            )}
            <Button
              type="button"
              variant="primary"
              fullWidth
              disabled={isRebalancing}
              onClick={() => void handleRebalanceSubmit()}
            >
              {isRebalancing ? t('transferringButton') : t('confirmTransferButton')}
            </Button>
          </div>
        )}

        {!confirmDeleteEnvelope ? (
          <Button
            type="button"
            variant="danger"
            fullWidth
            onClick={() => setConfirmDeleteEnvelope(true)}
          >
            <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
            {t('deleteEnvelopeButton')}
          </Button>
        ) : (
          <div className="space-y-2 rounded-2xl border border-red-200 bg-red-50 p-3 dark:border-red-900/50 dark:bg-red-950/30">
            <p className="text-xs font-medium text-red-700 dark:text-red-300">
              {t('confirmDeleteEnvelopeMessage')}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                fullWidth
                onClick={() => setConfirmDeleteEnvelope(false)}
              >
                {t('cancelButton')}
              </Button>
              <Button
                type="button"
                variant="danger"
                fullWidth
                disabled={isDeletingEnvelope}
                onClick={() => void onDeleteEnvelope(envelope.id)}
              >
                {isDeletingEnvelope ? t('deletingButton') : t('deleteButton')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
