import { NumericKeypad } from '../../../components/ui/NumericKeypad';
import type { EnvelopeAnomalyThreshold } from '../../../services/transaction.service';
import { formatCurrency } from '../../../utils/format';
import { AmountHeroField } from '../../budget/SharedFormFields';

export interface ExpenseAmountHeaderProps {
  amountInput: string;
  onChangeAmount: (value: string) => void;
  numericAmount: number;
  isRefund: boolean;
  isKeypadOpen: boolean;
  onOpenKeypad: () => void;
  onToggleKeypad: () => void;
  projectedRemainingInEnvelope: number;
  envelopeAvailable: number;
  envelopeName: string;
  subtitleText: string;
  isAnomalyWarning: boolean;
  anomalyThreshold?: EnvelopeAnomalyThreshold;
}

export function ExpenseAmountHeader({
  amountInput,
  onChangeAmount,
  numericAmount,
  isRefund,
  isKeypadOpen,
  onOpenKeypad,
  onToggleKeypad,
  projectedRemainingInEnvelope,
  envelopeAvailable,
  envelopeName,
  subtitleText,
  isAnomalyWarning,
  anomalyThreshold
}: ExpenseAmountHeaderProps) {
  return (
    <>
      <div className="space-y-2">
        <div onClick={onOpenKeypad}>
          <AmountHeroField
            value={amountInput}
            onChange={onChangeAmount}
            subtitle=""
            useCustomKeypad
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span
            data-testid="live-remaining-in-envelope"
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
              projectedRemainingInEnvelope < 0
                ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300'
                : (isRefund && numericAmount > 0) ||
                    (envelopeAvailable > 0 &&
                      projectedRemainingInEnvelope / envelopeAvailable >= 0.2)
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
            }`}
          >
            {subtitleText}
          </span>

          <button
            type="button"
            onClick={onToggleKeypad}
            aria-expanded={isKeypadOpen}
            className="inline-flex min-h-7 items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {isKeypadOpen ? 'Masquer clavier ▴' : 'Clavier ▾'}
          </button>
        </div>

        {isAnomalyWarning && anomalyThreshold && (
          <p
            role="status"
            className="mx-auto max-w-xs rounded-xl bg-amber-50 px-3 py-1.5 text-center text-[11px] font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
          >
            ⚠️ Montant inhabituel pour {envelopeName} (médiane{' '}
            {formatCurrency(anomalyThreshold.median)})
          </p>
        )}

        {envelopeAvailable > 0 && (
          <div className="mx-auto h-1.5 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                projectedRemainingInEnvelope < 0
                  ? 'bg-red-500'
                  : projectedRemainingInEnvelope / envelopeAvailable < 0.2
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
              }`}
              style={{
                width: `${Math.min(
                  100,
                  Math.max(
                    0,
                    ((envelopeAvailable - projectedRemainingInEnvelope) / envelopeAvailable) * 100
                  )
                )}%`
              }}
            />
          </div>
        )}
      </div>

      {isKeypadOpen && <NumericKeypad value={amountInput} onChange={onChangeAmount} />}
    </>
  );
}
