import { RefreshCw, Trash2, Tv } from 'lucide-react';
import { resolvePastelTheme } from '../../components/ui/PastelEnvelopeCard';
import { type FormEvent, useEffect, useId, useMemo, useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import {
  formatAmountToKeypadString,
  NumericKeypad,
  parseAmountString
} from '../../components/ui/NumericKeypad';
import type { CreateEnvelopePayload } from '../../services/envelope.service';
import type {
  BudgetMember,
  EnvelopeItem,
  PillarType,
  RecurrenceFrequency
} from '../../types/budget.types';
import { formatCurrency, toDateInputValue } from '../../utils/format';
import { computeAnnualizedCost, isLikelySubscriptionName } from '../../utils/subscriptionUtils';
import { loadProgressiveDisclosureState } from '../../utils/progressiveDisclosure';
import { RECURRENCE_FREQUENCY_OPTIONS } from './recurrence';
import {
  AmountHeroField,
  ColorSwatchPicker,
  CREATION_COLOR_SWATCHES,
  DateCardField,
  IconAppearanceCard,
  MemberPayerSelector
} from './SharedFormFields';

export { CREATION_COLOR_SWATCHES };

type FormPillar = Extract<PillarType, 'income' | 'fixed_charge' | 'variable_envelope'>;

interface PillarFormConfig {
  defaultIcon: string;
  defaultColor: string;
  headerIcons: readonly [string, string, string];
  emojis: readonly string[];
  createTitleKey: string;
  editTitleKey: string;
  namePlaceholderKey: string;
  recurringLabelKey: string;
  memberLabelKey: string;
  showScheduleCards: boolean;
}

const PILLAR_FORM_CONFIG: Record<FormPillar, PillarFormConfig> = {
  income: {
    defaultIcon: '💵',
    defaultColor: '#16A34A',
    headerIcons: ['💵', '💰', '🏦'],
    emojis: ['💵', '💰', '🏦', '💼', '🎁', '📈', '🧾', '🤝'],
    createTitleKey: 'incomeCreateTitle',
    editTitleKey: 'incomeEditTitle',
    namePlaceholderKey: 'incomeNamePlaceholder',
    recurringLabelKey: 'incomeRecurringLabel',
    memberLabelKey: 'incomeMemberLabel',
    showScheduleCards: true
  },
  fixed_charge: {
    defaultIcon: '💡',
    defaultColor: '#4F46E5',
    headerIcons: ['🏠', '🚗', '📱'],
    emojis: ['🏠', '⚡', '💧', '📱', '🚗', '🍿', '🛡️', '💡', '🔥', '💳', '🎓', '🏋️'],
    createTitleKey: 'fixedChargeCreateTitle',
    editTitleKey: 'fixedChargeEditTitle',
    namePlaceholderKey: 'fixedChargeNamePlaceholder',
    recurringLabelKey: 'fixedChargeRecurringLabel',
    memberLabelKey: 'fixedChargeMemberLabel',
    showScheduleCards: true
  },
  variable_envelope: {
    defaultIcon: '🛒',
    defaultColor: '#16A34A',
    headerIcons: ['🛒', '🍽️', '🛍️'],
    emojis: ['🛒', '🍽️', '🛍️', '⛽', '🎉', '🐶', '💅', '🏥', '🎁', '☕', '🚌', '🖤'],
    createTitleKey: 'envelopeCreateTitle',
    editTitleKey: 'envelopeEditTitle',
    namePlaceholderKey: 'envelopeNamePlaceholder',
    recurringLabelKey: '',
    memberLabelKey: 'envelopeMemberLabel',
    showScheduleCards: false
  }
};

export interface CreationFormPreset {
  name: string;
  icon: string;
  color: string;
  isRecurring?: boolean;
}

export interface CreationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  pillar: FormPillar;
  currentRemainingToAllocate: number;
  defaultDate?: string;
  initialItem?: EnvelopeItem | null;
  initialPreset?: CreationFormPreset | null;
  members?: BudgetMember[];
  currentUserId?: string;
  isSharedBudget?: boolean;
  isSubmitting?: boolean;
  showRolloverOption?: boolean;
  onSubmit: (payload: CreateEnvelopePayload) => Promise<void> | void;
  onDelete?: (envelopeId: string) => Promise<void> | void;
}

/**
 * Formulaire modal unifié (calibré sur Finzee) pour créer ou éditer
 * un revenu, une dépense fixe ou une enveloppe variable avec calcul en direct de « Restant à répartir ».
 */
export function CreationFormModal({
  isOpen,
  onClose,
  pillar,
  currentRemainingToAllocate,
  defaultDate,
  initialItem,
  initialPreset,
  members = [],
  currentUserId,
  isSharedBudget = false,
  isSubmitting = false,
  showRolloverOption = true,
  onSubmit,
  onDelete
}: CreationFormModalProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');
  const config = PILLAR_FORM_CONFIG[pillar];
  const isEditing = Boolean(initialItem);
  const { defaultIcon, defaultColor, headerIcons, emojis: emojiChoices, showScheduleCards } = config;
  const resolvedDefaultDate = useMemo(
    () => defaultDate ?? toDateInputValue(new Date()),
    [defaultDate]
  );

  const [amountInput, setAmountInput] = useState('');
  const [name, setName] = useState('');
  const [dateValue, setDateValue] = useState(resolvedDefaultDate);
  const [isRecurring, setIsRecurring] = useState(false);
  const [isSubscription, setIsSubscription] = useState(false);
  const [hasTouchedSubscription, setHasTouchedSubscription] = useState(false);
  const [recurrenceFrequency, setRecurrenceFrequency] = useState<RecurrenceFrequency>('monthly');
  const [recurrenceLimitMode, setRecurrenceLimitMode] = useState<'none' | 'count' | 'end_date'>('none');
  const [remainingCountInput, setRemainingCountInput] = useState('3');
  const [endDateValue, setEndDateValue] = useState('');
  const [rolloverEnabled, setRolloverEnabled] = useState(false);
  const [rolloverMode, setRolloverMode] = useState<'positive_only' | 'both'>('positive_only');
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [isKeypadOpen, setIsKeypadOpen] = useState(true);
  const [isAppearanceOpen, setIsAppearanceOpen] = useState(false);
  const [showFixedAdvancedOptions, setShowFixedAdvancedOptions] = useState(false);
  const [showIncomeAdvancedOptions, setShowIncomeAdvancedOptions] = useState(false);
  const [icon, setIcon] = useState(defaultIcon);
  const [color, setColor] = useState<string>(defaultColor);
  const [memberId, setMemberId] = useState<string | undefined>(currentUserId);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nameInputId = useId();
  const remainingCountInputId = useId();
  const remainingCountHintId = useId();
  const endDateInputId = useId();
  const endDateHintId = useId();

  useEffect(() => {
    if (!isOpen) return;

    if (initialItem) {
      setAmountInput(formatAmountToKeypadString(initialItem.allocatedAmount));
      setName(initialItem.name);
      setDateValue(toDateInputValue(initialItem.date));
      setIsRecurring(initialItem.isRecurring);
      setIsSubscription(Boolean(initialItem.isSubscription));
      setHasTouchedSubscription(true);
      setRecurrenceFrequency(initialItem.recurrenceFrequency ?? 'monthly');
      if (typeof initialItem.recurrenceRemainingCount === 'number') {
        setRecurrenceLimitMode('count');
        setRemainingCountInput(String(initialItem.recurrenceRemainingCount));
        setEndDateValue('');
      } else if (initialItem.recurrenceEndDate) {
        setRecurrenceLimitMode('end_date');
        setEndDateValue(toDateInputValue(initialItem.recurrenceEndDate));
        setRemainingCountInput('3');
      } else {
        setRecurrenceLimitMode('none');
        setRemainingCountInput('3');
        setEndDateValue('');
      }
      setRolloverEnabled(initialItem.rolloverEnabled ?? false);
      setRolloverMode(initialItem.rolloverMode ?? 'positive_only');
      setShowAdvancedOptions(
        Boolean(initialItem.rolloverEnabled) ||
          loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions
      );
      setIsKeypadOpen(true);
      setIsAppearanceOpen(false);
      setShowFixedAdvancedOptions(
        Boolean(initialItem.isSubscription) ||
          (initialItem.recurrenceFrequency ?? 'monthly') !== 'monthly' ||
          typeof initialItem.recurrenceRemainingCount === 'number' ||
          Boolean(initialItem.recurrenceEndDate)
      );
      setIcon(initialItem.icon || defaultIcon);
      setColor(initialItem.color || defaultColor);
      setMemberId(initialItem.memberId ?? currentUserId);
    } else {
      setAmountInput('');
      setName(initialPreset?.name ?? '');
      setDateValue(resolvedDefaultDate);
      setIsRecurring(initialPreset?.isRecurring ?? pillar === 'fixed_charge');
      setIsSubscription(false);
      setShowAdvancedOptions(loadProgressiveDisclosureState().alwaysShowAdvancedFormOptions);
      setIsKeypadOpen(true);
      setIsAppearanceOpen(false);
      setShowFixedAdvancedOptions(false);
      setShowIncomeAdvancedOptions(false);
      setHasTouchedSubscription(false);
      setRecurrenceFrequency('monthly');
      setRecurrenceLimitMode('none');
      setRemainingCountInput('3');
      setEndDateValue('');
      setRolloverEnabled(false);
      setRolloverMode('positive_only');
      setIcon(initialPreset?.icon || defaultIcon);
      setColor(initialPreset?.color || defaultColor);
      setMemberId(currentUserId);
    }
    setIsConfirmingDelete(false);
    setErrorMessage(null);
  }, [isOpen, initialItem, resolvedDefaultDate, defaultIcon, defaultColor, currentUserId]);

  const numericAmount = parseAmountString(amountInput);

  useEffect(() => {
    if (!isOpen || initialItem || pillar !== 'fixed_charge' || hasTouchedSubscription) return;
    if (isLikelySubscriptionName(name)) {
      setIsSubscription(true);
      setIsRecurring(true);
      setShowFixedAdvancedOptions(true);
    }
  }, [hasTouchedSubscription, initialItem, isOpen, name, pillar]);

  const projectedRemainingToAllocate = useMemo(() => {
    const previousContribution = initialItem
      ? initialItem.pillar === 'income'
        ? initialItem.allocatedAmount
        : -initialItem.allocatedAmount
      : 0;
    const nextContribution = pillar === 'income' ? numericAmount : -numericAmount;
    const raw = currentRemainingToAllocate - previousContribution + nextContribution;
    return Math.round((raw + Number.EPSILON) * 100) / 100;
  }, [currentRemainingToAllocate, initialItem, numericAmount, pillar]);

  const modalTitle = isEditing ? t(config.editTitleKey) : t(config.createTitleKey);

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (numericAmount <= 0) {
      setErrorMessage(t('errorAmountPositive'));
      return;
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage(t('errorNameRequired'));
      return;
    }

    let parsedRemainingCount: number | null = null;
    let resolvedEndDateIso: string | null = null;

    if (showScheduleCards && isRecurring) {
      if (recurrenceLimitMode === 'count') {
        const parsed = Number.parseInt(remainingCountInput, 10);
        if (!remainingCountInput || Number.isNaN(parsed) || parsed < 1 || parsed > 600) {
          setErrorMessage(t('errorInstallmentsRange'));
          return;
        }
        parsedRemainingCount = parsed;
      } else if (recurrenceLimitMode === 'end_date') {
        if (!endDateValue || endDateValue < dateValue) {
          setErrorMessage(t('errorEndDateInvalid'));
          return;
        }
        resolvedEndDateIso = new Date(`${endDateValue}T23:59:59.999Z`).toISOString();
      }
    }

    try {
      await onSubmit({
        pillar,
        name: trimmedName,
        icon,
        color,
        allocatedAmount: numericAmount,
        date: new Date(`${dateValue}T12:00:00.000Z`).toISOString(),
        isRecurring: pillar === 'variable_envelope' ? true : isRecurring,
        ...(pillar === 'fixed_charge' ? { isSubscription } : {}),
        ...(showScheduleCards
          ? {
              recurrenceFrequency: isRecurring ? recurrenceFrequency : 'monthly',
              recurrenceRemainingCount: isRecurring ? parsedRemainingCount : null,
              recurrenceEndDate: isRecurring ? resolvedEndDateIso : null
            }
          : {}),
        isPaid: initialItem?.isPaid ?? false,
        ...(pillar === 'variable_envelope'
          ? { rolloverEnabled, rolloverMode }
          : {}),
        ...(isSharedBudget && memberId ? { memberId } : {})
      });
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorSaveItem'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!initialItem || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(initialItem.id);
      triggerHaptic('success');
      onClose();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('errorDeleteItem'));
    }
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={modalTitle}>
      <form
        method="post"
        noValidate
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-3xl bg-gradient-to-b from-violet-50/75 via-blue-50/45 to-slate-50/60 p-3.5 dark:from-slate-800/80 dark:via-slate-900/90 dark:to-slate-900"
      >
        {/* En-tête : aperçu pastel + chips 1-tap pour enveloppes, chips 1-tap pour revenus, ou trio de bulles */}
        {pillar === 'income' ? (
          !isEditing ? (
            <div
              aria-label="Suggestions de revenus"
              className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[
                { name: 'Salaire', icon: '💼', color: '#16A34A', isRecurring: true },
                { name: 'Prime', icon: '🎁', color: '#F59E0B', isRecurring: false },
                { name: 'Aides / CAF', icon: '🏛️', color: '#3B82F6', isRecurring: true },
                { name: 'Freelance', icon: '💻', color: '#8B5CF6', isRecurring: false },
                { name: 'Remboursement', icon: '💸', color: '#10B981', isRecurring: false },
                { name: 'Loyer perçu', icon: '🏠', color: '#06B6D4', isRecurring: true }
              ].map((preset) => {
                const isSelected = name.trim().toLowerCase() === preset.name.toLowerCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      triggerHaptic('light');
                      setName(preset.name);
                      setIcon(preset.icon);
                      setColor(preset.color);
                      setIsRecurring(preset.isRecurring);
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
          ) : null
        ) : pillar === 'variable_envelope' ? (
          <div className="space-y-2.5">
            {!isEditing && (
              <div
                aria-label="Suggestions d'enveloppes"
                className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {[
                  { name: 'Courses', icon: '🛒', color: '#16A34A' },
                  { name: 'Sorties', icon: '🍽️', color: '#F472B6' },
                  { name: 'Carburant', icon: '🚗', color: '#38BDF8' },
                  { name: 'Loisirs', icon: '🎉', color: '#4F46E5' },
                  { name: 'Santé', icon: '🩺', color: '#34D399' },
                  { name: 'Imprévus', icon: '🛡️', color: '#FB923C' }
                ].map((chip) => (
                  <button
                    key={chip.name}
                    type="button"
                    onClick={() => {
                      setName(chip.name);
                      setIcon(chip.icon);
                      setColor(chip.color);
                    }}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <span aria-hidden="true">{chip.icon}</span>
                    <span>{chip.name}</span>
                  </button>
                ))}
              </div>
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
                  {name.trim() || 'Mon enveloppe'}
                </p>
                <p className="text-xs font-semibold tabular-nums text-slate-700">
                  {formatCurrency(numericAmount)}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-3 pt-1" aria-hidden="true">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100/85 text-xl shadow-sm ring-4 ring-blue-100/40">
              {headerIcons[0]}
            </span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100/90 text-2xl shadow-sm ring-4 ring-orange-100/50">
              {headerIcons[1]}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100/85 text-xl shadow-sm ring-4 ring-rose-100/40">
              {headerIcons[2]}
            </span>
          </div>
        )}

        {/* Montant Hero centré + pastille dynamique Base Zéro & bouton Solder */}
        <div className="space-y-2">
          <div onClick={() => setIsKeypadOpen(true)}>
            <AmountHeroField value={amountInput} onChange={setAmountInput} subtitle="" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              data-testid="live-remaining-to-allocate"
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                projectedRemainingToAllocate < 0
                  ? 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300'
                  : Math.abs(projectedRemainingToAllocate) < 0.01
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {Math.abs(projectedRemainingToAllocate) < 0.01
                ? '0 € équilibré ✓'
                : t('remainingToAllocate', {
                    amount: formatCurrency(projectedRemainingToAllocate)
                  })}
            </span>

            {pillar !== 'income' &&
              currentRemainingToAllocate > 0 &&
              Math.abs(projectedRemainingToAllocate) >= 0.01 && (
                <button
                  type="button"
                  onClick={() => {
                    const baseRemaining = initialItem
                      ? currentRemainingToAllocate + initialItem.allocatedAmount
                      : currentRemainingToAllocate;
                    if (baseRemaining > 0) {
                      setAmountInput(formatAmountToKeypadString(baseRemaining));
                    }
                  }}
                  className="inline-flex min-h-7 items-center rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-700 transition-colors hover:bg-violet-200 dark:bg-violet-950/70 dark:text-violet-300 dark:hover:bg-violet-900"
                >
                  Solder
                </button>
              )}

            {pillar === 'variable_envelope' && numericAmount > 0 && (
              <span
                data-testid="envelope-weekly-hint"
                className="inline-flex items-center rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-sky-700 dark:bg-sky-950/70 dark:text-sky-300"
              >
                ≈ {formatCurrency(numericAmount / 4.33)}/sem
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsKeypadOpen((prev) => !prev)}
              aria-expanded={isKeypadOpen}
              className="inline-flex min-h-7 items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {isKeypadOpen ? 'Masquer clavier ▴' : 'Clavier ▾'}
            </button>
          </div>
        </div>

        {/* Pavé numérique tactile intégré (repliable) */}
        {isKeypadOpen && <NumericKeypad value={amountInput} onChange={setAmountInput} />}

        {/* Pile de cartes blanches arrondies */}
        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <label htmlFor={nameInputId} className="block text-xs font-semibold text-slate-500">
              {t('nameLabel')}
            </label>
            <div className="mt-1 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsAppearanceOpen((prev) => !prev)}
                aria-expanded={isAppearanceOpen}
                aria-label="Modifier l'icône et la couleur"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-slate-50 text-xl transition-transform active:scale-95 dark:bg-slate-800"
                style={{ borderColor: color }}
              >
                <span aria-hidden="true">{icon}</span>
              </button>
              <input
                id={nameInputId}
                type="text"
                maxLength={80}
                value={name}
                onFocus={() => setIsKeypadOpen(false)}
                onChange={(event) => setName(event.target.value)}
                placeholder={t(config.namePlaceholderKey)}
                className="min-h-11 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
              />
            </div>
          </div>

          {isAppearanceOpen && (
            <div className="space-y-3">
              <IconAppearanceCard
                icon={icon}
                color={color}
                emojis={emojiChoices}
                onSelectIcon={setIcon}
              />
              <ColorSwatchPicker selectedColor={color} onSelectColor={setColor} />
            </div>
          )}

          {showScheduleCards && pillar === 'fixed_charge' && (
            <>
              {/* Date en pleine largeur + barre compacte Récurrence (Mensuelle / Ponctuelle) */}
              <DateCardField value={dateValue} onChange={setDateValue} />

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    Récurrence
                  </span>
                </div>
                <div
                  role="group"
                  aria-label="Type de dépense fixe"
                  className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
                >
                  <button
                    type="button"
                    aria-pressed={isRecurring}
                    onClick={() => setIsRecurring(true)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      isRecurring
                        ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Mensuelle
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isRecurring}
                    onClick={() => setIsRecurring(false)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      !isRecurring
                        ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Ponctuelle
                  </button>
                </div>
              </div>

              {/* Bloc pliable Plus d'options (Abonnement + badge €/an, Fréquence/Durée, Membre) */}
              <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  aria-expanded={showFixedAdvancedOptions}
                  onClick={() => setShowFixedAdvancedOptions((prev) => !prev)}
                  className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <span>
                    {showFixedAdvancedOptions ? '▾' : '▸'} Plus d’options
                  </span>
                  <span className="text-[11px] font-normal text-slate-400">
                    {isSubscription && numericAmount > 0
                      ? `≈ ${formatCurrency(computeAnnualizedCost(numericAmount, isRecurring ? recurrenceFrequency : 'monthly'))}/an`
                      : 'Abonnement, fréquence, durée'}
                  </span>
                </button>

                {showFixedAdvancedOptions && (
                  <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <label className="flex cursor-pointer items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300"
                          aria-hidden="true"
                        >
                          <Tv className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                              Abonnement (streaming, télécom, sport…)
                            </p>
                            {isSubscription && numericAmount > 0 && (
                              <span
                                data-testid="subscription-annual-badge"
                                className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-bold tabular-nums text-violet-700 dark:bg-violet-950/70 dark:text-violet-300"
                              >
                                ≈{' '}
                                {formatCurrency(
                                  computeAnnualizedCost(
                                    numericAmount,
                                    isRecurring ? recurrenceFrequency : 'monthly'
                                  )
                                )}
                                /an
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Suivez le coût annuel cumulé dans la vue Abonnements
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        aria-label="Marquer comme abonnement"
                        checked={isSubscription}
                        onChange={(event) => {
                          setHasTouchedSubscription(true);
                          setIsSubscription(event.target.checked);
                          if (event.target.checked && !isRecurring) {
                            setIsRecurring(true);
                          }
                        }}
                        className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500 dark:border-slate-600 dark:bg-slate-800"
                      />
                    </label>

                    {isRecurring && (
                      <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                        <fieldset>
                          <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t('frequencyLegend')}
                          </legend>
                          <div className="grid grid-cols-2 gap-2">
                            {RECURRENCE_FREQUENCY_OPTIONS.map((option) => {
                              const isSelected = recurrenceFrequency === option.value;
                              return (
                                <label
                                  key={option.value}
                                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                                    isSelected
                                      ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="recurrenceFrequency"
                                    value={option.value}
                                    checked={isSelected}
                                    onChange={() => setRecurrenceFrequency(option.value)}
                                    className="sr-only"
                                  />
                                  <span>{option.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </fieldset>

                        <fieldset>
                          <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t('optionalLimitLegend')}
                          </legend>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(
                              [
                                { value: 'none', label: t('limitNone') },
                                { value: 'count', label: t('limitCount') },
                                { value: 'end_date', label: t('limitEndDate') }
                              ] as const
                            ).map((modeOption) => {
                              const isSelected = recurrenceLimitMode === modeOption.value;
                              return (
                                <label
                                  key={modeOption.value}
                                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                                    isSelected
                                      ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="recurrenceLimitMode"
                                    value={modeOption.value}
                                    checked={isSelected}
                                    onChange={() => setRecurrenceLimitMode(modeOption.value)}
                                    className="sr-only"
                                  />
                                  <span>{modeOption.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </fieldset>

                        {recurrenceLimitMode === 'count' && (
                          <div className="space-y-1">
                            <label
                              htmlFor={remainingCountInputId}
                              className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                            >
                              {t('remainingInstallmentsLabel')}
                            </label>
                            <input
                              id={remainingCountInputId}
                              name="recurrenceRemainingCount"
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              maxLength={3}
                              value={remainingCountInput}
                              onChange={(event) =>
                                setRemainingCountInput(event.target.value.replace(/\D+/g, ''))
                              }
                              aria-describedby={remainingCountHintId}
                              placeholder={t('remainingInstallmentsPlaceholder')}
                              className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                            />
                            <p
                              id={remainingCountHintId}
                              className="text-[11px] text-slate-500 dark:text-slate-400"
                            >
                              {t('remainingInstallmentsHint')}
                            </p>
                          </div>
                        )}

                        {recurrenceLimitMode === 'end_date' && (
                          <div className="space-y-1">
                            <label
                              htmlFor={endDateInputId}
                              className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                            >
                              {t('recurrenceEndDateLabel')}
                            </label>
                            <input
                              id={endDateInputId}
                              name="recurrenceEndDate"
                              type="date"
                              min={dateValue}
                              value={endDateValue}
                              onChange={(event) => setEndDateValue(event.target.value)}
                              aria-describedby={endDateHintId}
                              className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                            />
                            <p
                              id={endDateHintId}
                              className="text-[11px] text-slate-500 dark:text-slate-400"
                            >
                              {t('recurrenceEndDateHint')}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {showScheduleCards && pillar !== 'fixed_charge' && (
            <>
              {/* Toggle rapide 1-tap : Tous les mois / Ponctuel */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    Tous les mois
                  </span>
                </div>
                <div
                  role="group"
                  aria-label="Récurrence du revenu"
                  className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
                >
                  <button
                    type="button"
                    aria-pressed={isRecurring}
                    onClick={() => setIsRecurring(true)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      isRecurring
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Mensuel
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isRecurring}
                    onClick={() => setIsRecurring(false)}
                    className={`min-h-9 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      !isRecurring
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    Ponctuel
                  </button>
                </div>
              </div>

              {/* Bloc pliable Plus d'options (Date, Fréquence/Durée, Membre) */}
              <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  aria-expanded={showIncomeAdvancedOptions}
                  onClick={() => setShowIncomeAdvancedOptions((prev) => !prev)}
                  className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <span>
                    {showIncomeAdvancedOptions ? '▾' : '▸'} ⚙️ Plus d’options
                  </span>
                  <span className="text-[11px] font-normal text-slate-400">
                    Date, fréquence{isSharedBudget ? ', membre' : ''}
                  </span>
                </button>

                {showIncomeAdvancedOptions && (
                  <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <DateCardField value={dateValue} onChange={setDateValue} />

                    {isSharedBudget && (
                      <MemberPayerSelector
                        label={t(config.memberLabelKey)}
                        members={members}
                        selectedMemberId={memberId}
                        currentUserId={currentUserId}
                        onSelect={setMemberId}
                      />
                    )}

                    {isRecurring && (
                      <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <fieldset>
                      <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {t('frequencyLegend')}
                      </legend>
                      <div className="grid grid-cols-2 gap-2">
                        {RECURRENCE_FREQUENCY_OPTIONS.map((option) => {
                          const isSelected = recurrenceFrequency === option.value;
                          return (
                            <label
                              key={option.value}
                              className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                                isSelected
                                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                              }`}
                            >
                              <input
                                type="radio"
                                name="recurrenceFrequency"
                                value={option.value}
                                checked={isSelected}
                                onChange={() => setRecurrenceFrequency(option.value)}
                                className="sr-only"
                              />
                              <span>{option.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {t('optionalLimitLegend')}
                      </legend>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { value: 'none', label: t('limitNone') },
                            { value: 'count', label: t('limitCount') },
                            { value: 'end_date', label: t('limitEndDate') }
                          ] as const
                        ).map((modeOption) => {
                          const isSelected = recurrenceLimitMode === modeOption.value;
                          return (
                            <label
                              key={modeOption.value}
                              className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                                isSelected
                                  ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-200'
                                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                              }`}
                            >
                              <input
                                type="radio"
                                name="recurrenceLimitMode"
                                value={modeOption.value}
                                checked={isSelected}
                                onChange={() => setRecurrenceLimitMode(modeOption.value)}
                                className="sr-only"
                              />
                              <span>{modeOption.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {recurrenceLimitMode === 'count' && (
                      <div className="space-y-1">
                        <label
                          htmlFor={remainingCountInputId}
                          className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                        >
                          {t('remainingInstallmentsLabel')}
                        </label>
                        <input
                          id={remainingCountInputId}
                          name="recurrenceRemainingCount"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={3}
                          value={remainingCountInput}
                          onChange={(event) =>
                            setRemainingCountInput(event.target.value.replace(/\D+/g, ''))
                          }
                          aria-describedby={remainingCountHintId}
                          placeholder={t('remainingInstallmentsPlaceholder')}
                          className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                        />
                        <p
                          id={remainingCountHintId}
                          className="text-[11px] text-slate-500 dark:text-slate-400"
                        >
                          {t('remainingInstallmentsHint')}
                        </p>
                      </div>
                    )}

                    {recurrenceLimitMode === 'end_date' && (
                      <div className="space-y-1">
                        <label
                          htmlFor={endDateInputId}
                          className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                        >
                          {t('recurrenceEndDateLabel')}
                        </label>
                        <input
                          id={endDateInputId}
                          name="recurrenceEndDate"
                          type="date"
                          min={dateValue}
                          value={endDateValue}
                          onChange={(event) => setEndDateValue(event.target.value)}
                          aria-describedby={endDateHintId}
                          className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
                        />
                        <p
                          id={endDateHintId}
                          className="text-[11px] text-slate-500 dark:text-slate-400"
                        >
                          {t('recurrenceEndDateHint')}
                        </p>
                      </div>
                    )}
                  </div>
                )}
                  </div>
                )}
              </div>
            </>
          )}

          {pillar === 'variable_envelope' && showRolloverOption && (
            <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
              <button
                type="button"
                aria-expanded={showAdvancedOptions}
                onClick={() => setShowAdvancedOptions((prev) => !prev)}
                className="flex w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <span>
                  {showAdvancedOptions ? '▾' : '▸'} {tCommon('advancedOptions')}
                </span>
                <span className="text-[11px] font-normal text-slate-400">
                  {rolloverEnabled ? t('rolloverTitle') : 'Rollover'}
                </span>
              </button>

              {showAdvancedOptions && (
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <label className="flex cursor-pointer items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {t('rolloverTitle')}
                      </p>
                      <p className="text-xs text-slate-500">
                        {t('rolloverSubtitle')}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={rolloverEnabled}
                      onChange={(event) => setRolloverEnabled(event.target.checked)}
                      className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                    />
                  </label>

                  {rolloverEnabled && (
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setRolloverMode('positive_only')}
                        className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                          rolloverMode === 'positive_only'
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {t('rolloverPositiveOnly')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRolloverMode('both')}
                        className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                          rolloverMode === 'both'
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {t('rolloverBoth')}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {isSharedBudget && pillar !== 'income' && (
            <MemberPayerSelector
              label={t(config.memberLabelKey)}
              members={members}
              selectedMemberId={memberId}
              currentUserId={currentUserId}
              onSelect={setMemberId}
            />
          )}
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/60 dark:text-red-300"
          >
            {errorMessage}
          </p>
        )}

        <div className="sticky bottom-0 z-10 -mx-3.5 space-y-2 border-t border-slate-200/70 bg-white/95 px-3.5 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
          <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
            {isSubmitting
              ? t('savingButton')
              : `${isEditing ? t('saveButton') : t('addButton')}${
                  numericAmount > 0 ? ` · ${formatCurrency(numericAmount)}` : ''
                }`}
          </Button>

          {isEditing && onDelete && (
            <div>
              {!isConfirmingDelete ? (
                <Button
                  type="button"
                  variant="danger"
                  fullWidth
                  disabled={isSubmitting}
                  onClick={() => setIsConfirmingDelete(true)}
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
                    onClick={() => setIsConfirmingDelete(false)}
                  >
                    {t('cancelButton')}
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    fullWidth
                    disabled={isSubmitting}
                    onClick={handleConfirmDelete}
                  >
                    {t('confirmDeleteButton')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </form>
    </BottomSheet>
  );
}
