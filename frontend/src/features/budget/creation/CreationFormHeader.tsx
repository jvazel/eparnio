import { resolvePastelTheme } from '../../../components/ui/PastelEnvelopeCard';
import { formatCurrency } from '../../../utils/format';
import { triggerHaptic } from '../../../utils/haptics';
import { QuickPresetChips } from '../QuickPresetChips';
import type { FormPillar } from './creationFormConfig';

interface CreationFormHeaderProps {
  pillar: FormPillar;
  isEditing: boolean;
  isEn: boolean;
  name: string;
  icon: string;
  color: string;
  numericAmount: number;
  onSelectPreset: (preset: {
    name: string;
    icon: string;
    color: string;
    isRecurring?: boolean;
  }) => void;
}

const INCOME_PRESETS = [
  { name: 'Salaire', icon: '💼', color: '#16A34A', isRecurring: true },
  { name: 'Prime', icon: '🎁', color: '#F59E0B', isRecurring: false },
  { name: 'Aides / CAF', icon: '🏛️', color: '#3B82F6', isRecurring: true },
  { name: 'Freelance', icon: '💻', color: '#8B5CF6', isRecurring: false },
  { name: 'Remboursement', icon: '💸', color: '#10B981', isRecurring: false },
  { name: 'Loyer perçu', icon: '🏠', color: '#06B6D4', isRecurring: true }
];

const ENVELOPE_PRESETS = [
  { name: 'Courses', icon: '🛒', color: '#16A34A' },
  { name: 'Sorties', icon: '🍽️', color: '#F472B6' },
  { name: 'Carburant', icon: '🚗', color: '#38BDF8' },
  { name: 'Loisirs', icon: '🎉', color: '#4F46E5' },
  { name: 'Santé', icon: '🩺', color: '#34D399' },
  { name: 'Imprévus', icon: '🛡️', color: '#FB923C' }
];

/**
 * En-tête du formulaire de création : suggestions rapides (chips 1-tap)
 * et aperçu pastel en direct pour les enveloppes variables.
 */
export function CreationFormHeader({
  pillar,
  isEditing,
  isEn,
  name,
  icon,
  color,
  numericAmount,
  onSelectPreset
}: CreationFormHeaderProps) {
  if (pillar === 'income') {
    if (isEditing) return null;
    return (
      <div
        aria-label="Suggestions de revenus"
        className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {INCOME_PRESETS.map((preset) => {
          const isSelected = name.trim().toLowerCase() === preset.name.toLowerCase();
          return (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onSelectPreset(preset);
              }}
              className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-slate-200/80 bg-white text-slate-700 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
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

  if (pillar === 'variable_envelope') {
    return (
      <div className="space-y-2.5">
        {!isEditing && (
          <QuickPresetChips
            ariaLabel="Suggestions d'enveloppes"
            activeName={name}
            presets={ENVELOPE_PRESETS}
            onSelect={onSelectPreset}
          />
        )}

        <div
          data-testid="envelope-live-preview"
          className="mx-auto flex max-w-[230px] items-center gap-3 rounded-2xl px-4 py-3 shadow-sm transition-colors"
          style={{ backgroundColor: resolvePastelTheme(color).background }}
        >
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] bg-white text-xl shadow-xs"
            style={{ borderColor: resolvePastelTheme(color).ring }}
            aria-hidden="true"
          >
            {icon}
          </span>
          <div className="min-w-0 text-left">
            <p className="truncate text-sm font-bold text-slate-900">
              {name.trim() || (isEn ? 'My envelope' : 'Mon enveloppe')}
            </p>
            <p className="text-xs font-semibold tabular-nums text-slate-700">
              {formatCurrency(numericAmount)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isEditing) return null;

  return (
    <QuickPresetChips
      ariaLabel={isEn ? 'Fixed charge suggestions' : 'Suggestions de dépenses fixes'}
      activeName={name}
      presets={[
        { name: isEn ? 'Rent' : 'Loyer', icon: '🏠', color: '#4F46E5', isRecurring: true },
        {
          name: isEn ? 'Electricity' : 'Électricité',
          icon: '⚡',
          color: '#F59E0B',
          isRecurring: true
        },
        { name: 'Mobile', icon: '📱', color: '#0EA5E9', isRecurring: true },
        { name: 'Internet', icon: '🌐', color: '#8B5CF6', isRecurring: true },
        {
          name: isEn ? 'Insurance' : 'Assurance',
          icon: '🛡️',
          color: '#10B981',
          isRecurring: true
        },
        {
          name: isEn ? 'Subscription' : 'Abonnement',
          icon: '🍿',
          color: '#EC4899',
          isRecurring: true
        }
      ]}
      onSelect={onSelectPreset}
    />
  );
}
