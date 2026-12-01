import { Check, Lock, Minus, Plus, Unlock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import type { AllocationTarget, AllocationTargetPreset } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export const ALLOCATION_PRESETS: Array<{
  id: Exclude<AllocationTargetPreset, 'custom'>;
  emoji: string;
  label: string;
  subtitle: string;
  fixedPct: number;
  variablePct: number;
  savingsPct: number;
}> = [
  {
    id: 'classic',
    emoji: '⚖️',
    label: 'Classique',
    subtitle: '50 / 30 / 20',
    fixedPct: 50,
    variablePct: 30,
    savingsPct: 20
  },
  {
    id: 'tight',
    emoji: '🏙️',
    label: 'Loyer élevé',
    subtitle: '65 / 25 / 10',
    fixedPct: 65,
    variablePct: 25,
    savingsPct: 10
  },
  {
    id: 'saver',
    emoji: '🚀',
    label: 'Épargne forte',
    subtitle: '50 / 20 / 30',
    fixedPct: 50,
    variablePct: 20,
    savingsPct: 30
  }
];

type AllocationKey = 'fixedPct' | 'variablePct' | 'savingsPct';

/**
 * Rééquilibre automatiquement les 3 pourcentages pour garantir une somme strictement égale à 100 %.
 */
export function rebalanceAllocationPercentages(
  current: Pick<AllocationTarget, 'fixedPct' | 'variablePct' | 'savingsPct'>,
  changedKey: AllocationKey,
  nextRawValue: number,
  lockedKey: AllocationKey | null = null
): Pick<AllocationTarget, 'fixedPct' | 'variablePct' | 'savingsPct'> {
  const keys: AllocationKey[] = ['fixedPct', 'variablePct', 'savingsPct'];
  const otherKeys = keys.filter((k) => k !== changedKey);

  const effectiveLock = lockedKey && lockedKey !== changedKey ? lockedKey : null;
  const maxAllowed = effectiveLock ? 100 - current[effectiveLock] : 100;
  const clampedValue = Math.max(0, Math.min(maxAllowed, Math.round(nextRawValue)));

  const next = { ...current, [changedKey]: clampedValue };
  const remaining = 100 - clampedValue;

  if (effectiveLock) {
    const freeKey = otherKeys.find((k) => k !== effectiveLock)!;
    next[freeKey] = Math.max(0, remaining - next[effectiveLock]);
    return next;
  }

  const [firstOther, secondOther] = otherKeys;
  const otherSum = current[firstOther] + current[secondOther];

  if (otherSum === 0) {
    const firstVal = Math.floor(remaining / 2);
    next[firstOther] = firstVal;
    next[secondOther] = remaining - firstVal;
  } else {
    const firstVal = Math.max(
      0,
      Math.min(remaining, Math.round((current[firstOther] / otherSum) * remaining))
    );
    next[firstOther] = firstVal;
    next[secondOther] = remaining - firstVal;
  }

  return next;
}

export interface AllocationTargetSheetProps {
  isOpen: boolean;
  onClose: () => void;
  initialTarget?: AllocationTarget;
  plannedIncome?: number;
  isSaving?: boolean;
  onSave: (target: AllocationTarget) => Promise<void> | void;
}

const DEFAULT_TARGET: AllocationTarget = {
  preset: 'classic',
  fixedPct: 50,
  variablePct: 30,
  savingsPct: 20
};

/**
 * Tiroir Mobile-First permettant de choisir un profil type ou de personnaliser librement
 * la répartition cible (Fixes / Variables / Épargne = 100 %).
 */
export function AllocationTargetSheet({
  isOpen,
  onClose,
  initialTarget,
  plannedIncome = 0,
  isSaving = false,
  onSave
}: AllocationTargetSheetProps) {
  const { t } = useTranslation('analyticsDomain');
  const [target, setTarget] = useState<AllocationTarget>(initialTarget ?? DEFAULT_TARGET);
  const [lockedKey, setLockedKey] = useState<AllocationKey | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const presetLabels: Record<Exclude<AllocationTargetPreset, 'custom'>, string> = {
    classic: t('allocPresetClassic'),
    tight: t('allocPresetTight'),
    saver: t('allocPresetSaver')
  };

  useEffect(() => {
    if (isOpen) {
      setTarget(initialTarget ?? DEFAULT_TARGET);
      setLockedKey(null);
      setErrorMessage(null);
    }
  }, [isOpen, initialTarget]);

  const handleSelectPreset = (presetId: Exclude<AllocationTargetPreset, 'custom'>) => {
    const found = ALLOCATION_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setLockedKey(null);
    setTarget({
      preset: found.id,
      fixedPct: found.fixedPct,
      variablePct: found.variablePct,
      savingsPct: found.savingsPct
    });
  };

  const handleChangeValue = (key: AllocationKey, value: number) => {
    const rebalanced = rebalanceAllocationPercentages(target, key, value, lockedKey);
    const matchingPreset = ALLOCATION_PRESETS.find(
      (p) =>
        p.fixedPct === rebalanced.fixedPct &&
        p.variablePct === rebalanced.variablePct &&
        p.savingsPct === rebalanced.savingsPct
    );
    setTarget({
      preset: matchingPreset ? matchingPreset.id : 'custom',
      ...rebalanced
    });
  };

  const handleSubmit = async () => {
    setErrorMessage(null);
    try {
      await onSave(target);
      onClose();
    } catch {
      setErrorMessage(t('allocSaveError'));
    }
  };

  const rows: Array<{
    key: AllocationKey;
    label: string;
    color: string;
    barCls: string;
  }> = [
    { key: 'fixedPct', label: t('allocFixedLabel'), color: '#8B5CF6', barCls: 'bg-violet-500' },
    { key: 'variablePct', label: t('allocVariableLabel'), color: '#3B82F6', barCls: 'bg-blue-500' },
    { key: 'savingsPct', label: t('allocSavingsLabel'), color: '#22C55E', barCls: 'bg-emerald-500' }
  ];

  const totalPct = target.fixedPct + target.variablePct + target.savingsPct;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('allocSheetTitle')}>
      <div className="space-y-4 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('allocSheetDesc')}
        </p>

        {/* Grille 2x2 des profils types + Personnalisé */}
        <div className="grid grid-cols-2 gap-2.5">
          {ALLOCATION_PRESETS.map((preset) => {
            const isActive = target.preset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`flex min-h-11 flex-col items-start rounded-2xl border p-3 text-left transition ${
                  isActive
                    ? 'border-violet-500 bg-violet-50/80 dark:border-violet-400 dark:bg-violet-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70'
                }`}
              >
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {preset.emoji} {presetLabels[preset.id]}
                </span>
                <span className="mt-0.5 text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                  {preset.subtitle}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setTarget((prev) => ({ ...prev, preset: 'custom' }))}
            className={`flex min-h-11 flex-col items-start rounded-2xl border p-3 text-left transition ${
              target.preset === 'custom'
                ? 'border-violet-500 bg-violet-50/80 dark:border-violet-400 dark:bg-violet-950/40'
                : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70'
            }`}
          >
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
              🎛️ {t('allocCustomLabel')}
            </span>
            <span className="mt-0.5 text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
              {target.fixedPct} / {target.variablePct} / {target.savingsPct}
            </span>
          </button>
        </div>

        {/* Barre empilée visuelle en direct */}
        <div className="space-y-1.5">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {target.fixedPct > 0 ? (
              <div
                className="h-full bg-violet-500 transition-all duration-150"
                style={{ width: `${target.fixedPct}%` }}
              />
            ) : null}
            {target.variablePct > 0 ? (
              <div
                className="h-full bg-blue-500 transition-all duration-150"
                style={{ width: `${target.variablePct}%` }}
              />
            ) : null}
            {target.savingsPct > 0 ? (
              <div
                className="h-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${target.savingsPct}%` }}
              />
            ) : null}
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>{t('allocAutoBalanced')}</span>
            <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {t('allocTotalPct', { pct: totalPct })}
            </span>
          </div>
        </div>

        {/* 3 lignes de réglage tactile */}
        <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          {rows.map((row) => {
            const value = target[row.key];
            const isLocked = lockedKey === row.key;
            const euroPreview =
              plannedIncome > 0 ? Math.round((plannedIncome * value) / 100) : null;

            return (
              <div key={row.key} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: row.color }}
                      aria-hidden="true"
                    />
                    {row.label}
                  </span>

                  <div className="flex items-center gap-2">
                    {euroPreview !== null ? (
                      <span
                        data-sensitive-amount="true"
                        className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400"
                      >
                        ≈ {formatCurrency(euroPreview)}
                      </span>
                    ) : null}
                    <span className="min-w-[42px] text-right text-xs font-bold tabular-nums text-slate-900 dark:text-slate-50">
                      {value} %
                    </span>
                    <button
                      type="button"
                      onClick={() => setLockedKey(isLocked ? null : row.key)}
                      aria-label={
                        isLocked
                          ? t('allocUnlockAria', { label: row.label })
                          : t('allocLockAria', { label: row.label })
                      }
                      className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                        isLocked
                          ? 'border-violet-400 bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300'
                          : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600 dark:border-slate-700 dark:bg-slate-800'
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isLocked || value <= 0}
                    onClick={() => handleChangeValue(row.key, value - 5)}
                    aria-label={t('allocDecreaseAria', { label: row.label })}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    disabled={isLocked}
                    value={value}
                    aria-label={t('allocRangeAria', { label: row.label })}
                    onChange={(e) => handleChangeValue(row.key, Number(e.target.value))}
                    className="h-2 flex-1 cursor-pointer accent-violet-600 disabled:opacity-40"
                  />

                  <button
                    type="button"
                    disabled={isLocked || value >= 100}
                    onClick={() => handleChangeValue(row.key, value + 5)}
                    aria-label={t('allocIncreaseAria', { label: row.label })}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {errorMessage ? (
          <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {errorMessage}
          </p>
        ) : null}

        <button
          type="button"
          disabled={isSaving || totalPct !== 100}
          onClick={() => void handleSubmit()}
          className="min-h-12 w-full rounded-2xl bg-[#1D7DFA] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 disabled:opacity-50"
        >
          {isSaving ? t('allocSaving') : t('allocSaveBtn')}
        </button>
      </div>
    </BottomSheet>
  );
}
