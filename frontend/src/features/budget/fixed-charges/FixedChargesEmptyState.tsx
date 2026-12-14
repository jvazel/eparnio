import { Plus } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyStateIllustration } from '../../../components/ui/EmptyStateIllustration';
import { useTranslation } from '../../../i18n';
import type { FixedChargeQuickPreset } from '../FixedChargesList';

interface FixedChargeEmptyPresetDef {
  key: 'rent' | 'electricity' | 'mobile' | 'internet';
  icon: string;
  color: string;
  isRecurring: boolean;
}

const FIXED_CHARGE_EMPTY_PRESETS: readonly FixedChargeEmptyPresetDef[] = [
  { key: 'rent', icon: '🏠', color: '#8B5CF6', isRecurring: true },
  { key: 'electricity', icon: '⚡', color: '#F59E0B', isRecurring: true },
  { key: 'mobile', icon: '📱', color: '#3B82F6', isRecurring: true },
  { key: 'internet', icon: '🌐', color: '#06B6D4', isRecurring: true }
];

export interface FixedChargesEmptyStateProps {
  onAddFixedCharge: () => void;
  onAddFixedChargePreset?: (preset: FixedChargeQuickPreset) => void;
}

export function FixedChargesEmptyState({
  onAddFixedCharge,
  onAddFixedChargePreset
}: FixedChargesEmptyStateProps) {
  const { t: tCommon } = useTranslation('common');

  return (
    <Card className="text-center">
      <EmptyStateIllustration variant="fixed_charges" className="mx-auto mb-2 h-24 w-28" />
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
        Aucune dépense fixe enregistrée sur cette période.
      </p>
      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
        Ajoutez votre loyer, vos factures, abonnements ou mensualités de crédit.
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {FIXED_CHARGE_EMPTY_PRESETS.map((preset) => {
          const presetName = tCommon(`fixedChargePresets.${preset.key}`);
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() =>
                onAddFixedChargePreset
                  ? onAddFixedChargePreset({
                      name: presetName,
                      icon: preset.icon,
                      color: preset.color,
                      isRecurring: preset.isRecurring
                    })
                  : onAddFixedCharge()
              }
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:bg-violet-950/50"
            >
              <span aria-hidden="true">{preset.icon}</span>
              <span>{presetName}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4">
        <Button type="button" variant="primary" onClick={onAddFixedCharge}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Saisir ma première dépense fixe
        </Button>
      </div>
    </Card>
  );
}
