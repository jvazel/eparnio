import { triggerHaptic } from '../../utils/haptics';

export interface QuickPresetItem {
  name: string;
  icon: string;
  color: string;
  isRecurring?: boolean;
}

export interface QuickPresetChipsProps {
  ariaLabel: string;
  presets: readonly QuickPresetItem[];
  activeName: string;
  onSelect: (preset: QuickPresetItem) => void;
}

/**
 * Rangée horizontale scrollable de chips de suggestions 1-tap
 * partagée entre Revenus, Dépenses fixes et Enveloppes variables.
 */
export function QuickPresetChips({
  ariaLabel,
  presets,
  activeName,
  onSelect
}: QuickPresetChipsProps) {
  const normalizedActive = activeName.trim().toLowerCase();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
    >
      {presets.map((preset) => {
        const isSelected = normalizedActive === preset.name.toLowerCase();
        return (
          <button
            key={preset.name}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              onSelect(preset);
              triggerHaptic('light');
            }}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              isSelected
                ? 'border-violet-500 bg-violet-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <span aria-hidden="true">{preset.icon}</span>
            <span>{preset.name}</span>
          </button>
        );
      })}
    </div>
  );
}
