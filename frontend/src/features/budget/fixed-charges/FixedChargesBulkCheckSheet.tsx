import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';

export interface FixedChargesBulkCheckSheetProps {
  isOpen: boolean;
  onClose: () => void;
  dueUnpaidItems: EnvelopeItem[];
  selectedBulkIds: string[];
  selectedBulkTotal: number;
  activeBalance?: number;
  isBulkSubmitting: boolean;
  onToggleSelectId: (id: string) => void;
  onConfirm: () => void;
}

export function FixedChargesBulkCheckSheet({
  isOpen,
  onClose,
  dueUnpaidItems,
  selectedBulkIds,
  selectedBulkTotal,
  activeBalance,
  isBulkSubmitting,
  onToggleSelectId,
  onConfirm
}: FixedChargesBulkCheckSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Pointer les charges échues">
      <div className="space-y-4">
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Sélectionnez les charges fixes déjà prélevées sur votre compte pour mettre à jour votre
          solde estimé en 1 tap.
        </p>

        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {dueUnpaidItems.map((item) => {
            const checked = selectedBulkIds.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleSelectId(item.id)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
                  {formatCurrency(item.allocatedAmount)}
                </span>
              </label>
            );
          })}
        </div>

        {activeBalance !== undefined && (
          <div className="rounded-2xl bg-slate-50 p-3 text-xs dark:bg-slate-800/70">
            <p className="font-semibold text-slate-600 dark:text-slate-300">
              Solde estimé en compte
            </p>
            <p className="mt-1 font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(activeBalance)} → {formatCurrency(activeBalance - selectedBulkTotal)}
            </p>
          </div>
        )}

        <div className="flex gap-2">
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
            Annuler
          </Button>
          <Button
            type="button"
            className="flex-1"
            disabled={selectedBulkIds.length === 0 || isBulkSubmitting}
            onClick={onConfirm}
          >
            {isBulkSubmitting ? 'Pointage…' : `Confirmer (${selectedBulkIds.length})`}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
