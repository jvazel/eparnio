import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import type {
  EnvelopeMatchCandidate,
  PayeeAmountCondition,
  PayeeMatchType,
  PayeeRuleTransactionType
} from '../../../utils/applyPayeeRules';

export interface PayeeRuleFormSectionProps {
  isEn: boolean;
  t: (key: string) => string;
  isBusy: boolean;
  editingRuleId: string | null;
  availableEnvelopes: EnvelopeMatchCandidate[];
  pattern: string;
  matchType: PayeeMatchType;
  transactionType: PayeeRuleTransactionType;
  amountCondition: PayeeAmountCondition;
  amountMinInput: string;
  amountMaxInput: string;
  targetEnvelopeName: string;
  renameLabel: string;
  tagsInput: string;
  autoExcludeFromImport: boolean;
  showAdvanced: boolean;
  onPatternChange: (value: string) => void;
  onMatchTypeChange: (value: PayeeMatchType) => void;
  onTransactionTypeChange: (value: PayeeRuleTransactionType) => void;
  onAmountConditionChange: (value: PayeeAmountCondition) => void;
  onAmountMinChange: (value: string) => void;
  onAmountMaxChange: (value: string) => void;
  onTargetEnvelopeNameChange: (value: string) => void;
  onRenameLabelChange: (value: string) => void;
  onTagsInputChange: (value: string) => void;
  onAutoExcludeChange: (checked: boolean) => void;
  onToggleAdvanced: () => void;
  onCancel: () => void;
  onSave: () => void;
}

/**
 * Formulaire en 2 blocs (« 1. Quand (SI) » / « 2. Alors faire (ALORS) »)
 * pour créer ou modifier une règle d'auto-catégorisation (Payee Rule).
 */
export function PayeeRuleFormSection({
  isEn,
  t,
  isBusy,
  editingRuleId,
  availableEnvelopes,
  pattern,
  matchType,
  transactionType,
  amountCondition,
  amountMinInput,
  amountMaxInput,
  targetEnvelopeName,
  renameLabel,
  tagsInput,
  autoExcludeFromImport,
  showAdvanced,
  onPatternChange,
  onMatchTypeChange,
  onTransactionTypeChange,
  onAmountConditionChange,
  onAmountMinChange,
  onAmountMaxChange,
  onTargetEnvelopeNameChange,
  onRenameLabelChange,
  onTagsInputChange,
  onAutoExcludeChange,
  onToggleAdvanced,
  onCancel,
  onSave
}: PayeeRuleFormSectionProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-violet-200 bg-violet-50/40 p-3.5 dark:border-violet-800/60 dark:bg-violet-950/20">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
          {editingRuleId
            ? isEn
              ? 'Edit rule'
              : 'Modifier la règle'
            : isEn
              ? 'New rule'
              : 'Nouvelle règle'}
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400"
        >
          {isEn ? 'Cancel' : 'Annuler'}
        </button>
      </div>

      {/* BLOC 1 — QUAND ? */}
      <div className="space-y-2.5 rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
        <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {isEn ? '1. When (IF)' : '1. Quand (SI)'}
        </p>

        {/* Type de transaction */}
        <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={isEn ? 'Transaction type' : 'Type de transaction'}>
          {(
            [
              { id: 'all', fr: 'Toutes', en: 'All' },
              { id: 'expense', fr: 'Dépense', en: 'Expense' },
              { id: 'income', fr: 'Revenu', en: 'Income' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={transactionType === item.id}
              onClick={() => onTransactionTypeChange(item.id)}
              className={`rounded-xl py-1.5 text-xs font-semibold transition-colors ${
                transactionType === item.id
                  ? 'bg-eparnio-violet text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {isEn ? item.en : item.fr}
            </button>
          ))}
        </div>

        {/* Libellé (optionnel si montant défini) */}
        <div className="space-y-1.5">
          <input
            type="text"
            value={pattern}
            onChange={(e) => onPatternChange(e.target.value)}
            placeholder={
              isEn
                ? 'Label contains… (optional if amount set)'
                : 'Libellé (ex. Carrefour, Netflix… optionnel si montant)'
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          {pattern.trim() ? (
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'contains', fr: 'Contient', en: 'Contains' },
                  { id: 'starts_with', fr: 'Commence par', en: 'Starts with' },
                  { id: 'exact', fr: 'Exact', en: 'Exact' }
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onMatchTypeChange(m.id)}
                  className={`rounded-lg py-1 text-[11px] font-semibold transition-colors ${
                    matchType === m.id
                      ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 dark:bg-slate-800/60 dark:text-slate-400'
                  }`}
                >
                  {isEn ? m.en : m.fr}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Condition sur le montant */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {isEn ? 'Amount condition' : 'Condition sur le montant'}
          </span>
          <div className="grid grid-cols-5 gap-1">
            {(
              [
                { id: 'any', fr: 'Aucun', en: 'Any' },
                { id: 'exact', fr: '= Exact', en: '= Exact' },
                { id: 'min', fr: '≥ Min', en: '≥ Min' },
                { id: 'max', fr: '≤ Max', en: '≤ Max' },
                { id: 'between', fr: 'Entre', en: 'Range' }
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={amountCondition === c.id}
                onClick={() => onAmountConditionChange(c.id)}
                className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                  amountCondition === c.id
                    ? 'bg-eparnio-blue text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {isEn ? c.en : c.fr}
              </button>
            ))}
          </div>

          {amountCondition !== 'any' ? (
            <div className="flex items-center gap-2 pt-0.5">
              {amountCondition === 'exact' ||
              amountCondition === 'min' ||
              amountCondition === 'between' ? (
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  value={amountMinInput}
                  onChange={(e) => onAmountMinChange(e.target.value)}
                  placeholder={amountCondition === 'exact' ? (isEn ? 'Amount (€)' : 'Montant (€)') : isEn ? 'Min (€)' : 'Min (€)'}
                  aria-label={isEn ? 'Minimum or exact amount' : 'Montant minimum ou exact'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              ) : null}
              {amountCondition === 'between' ? (
                <span className="text-xs font-semibold text-slate-400">–</span>
              ) : null}
              {amountCondition === 'max' || amountCondition === 'between' ? (
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  value={amountMaxInput}
                  onChange={(e) => onAmountMaxChange(e.target.value)}
                  placeholder={isEn ? 'Max (€)' : 'Max (€)'}
                  aria-label={isEn ? 'Maximum amount' : 'Montant maximum'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* BLOC 2 — ALORS FAIRE… */}
      <div className="space-y-2.5 rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
        <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {isEn ? '2. Then do (THEN)' : '2. Alors faire (ALORS)'}
        </p>

        {/* Sélecteur visuel d'enveloppe */}
        {availableEnvelopes.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {availableEnvelopes.map((env) => {
              const isSelected = targetEnvelopeName.toLowerCase() === env.name.toLowerCase();
              return (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => onTargetEnvelopeNameChange(isSelected ? '' : env.name)}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-violet-500 bg-violet-50 text-violet-800 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span aria-hidden="true">{env.icon ?? '✉️'}</span>
                  <span>{env.name}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <input
            type="text"
            value={targetEnvelopeName}
            onChange={(e) => onTargetEnvelopeNameChange(e.target.value)}
            placeholder={t('payeeRulesTargetEnvelopePlaceholder')}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        )}

        {/* Options avancées repliées par défaut */}
        <button
          type="button"
          onClick={onToggleAdvanced}
          className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <span>
            {isEn
              ? 'Advanced options (rename, tags, exclude)'
              : 'Options avancées (renommer, tags, exclure)'}
          </span>
          {showAdvanced ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {showAdvanced ? (
          <div className="space-y-2 border-t border-slate-100 pt-2 dark:border-slate-800">
            <input
              type="text"
              value={renameLabel}
              onChange={(e) => onRenameLabelChange(e.target.value)}
              placeholder={t('payeeRulesRenamePlaceholder')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => onTagsInputChange(e.target.value)}
              placeholder={t('payeeRulesTagsPlaceholder')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={autoExcludeFromImport}
                onChange={(e) => onAutoExcludeChange(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
              />
              <span>{t('payeeRulesAutoExcludeLabel')}</span>
            </label>
          </div>
        ) : null}
      </div>

      <Button fullWidth disabled={isBusy} onClick={onSave}>
        {editingRuleId
          ? isEn
            ? 'Save changes'
            : 'Enregistrer les modifications'
          : t('payeeRulesSaveButton')}
      </Button>
    </div>
  );
}
