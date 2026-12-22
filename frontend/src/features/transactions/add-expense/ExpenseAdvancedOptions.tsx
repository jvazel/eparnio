import { ArrowUpRight, RotateCcw, Star, X } from 'lucide-react';
import { useId } from 'react';
import { TagInput } from '../../../components/ui/TagInput';
import { useTranslation } from '../../../i18n';
import type { EnvelopeItem, QuickTemplateItem } from '../../../types/budget.types';
import { formatCurrency } from '../../../utils/format';
import { QuickDateChips } from '../QuickDateChips';
import { SplitExpenseSection } from './SplitExpenseSection';

export interface ExpenseAdvancedOptionsProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  dateValue: string;
  onChangeDate: (value: string) => void;
  transactionType: 'expense' | 'income';
  onChangeTransactionType: (type: 'expense' | 'income') => void;
  isEditing: boolean;
  label: string;
  numericAmount: number;
  activeEnvelopeName: string;
  quickTemplates: QuickTemplateItem[];
  onApplyQuickTemplate: (template: QuickTemplateItem) => void;
  onDeleteQuickTemplate?: (templateId: string) => Promise<void>;
  onSaveQuickTemplate?: () => Promise<void>;
  savingTemplate: boolean;
  envelopes: EnvelopeItem[];
  canSplit: boolean;
  isSplitMode: boolean;
  splitParts: Array<{ envelopeId: string; amount: string }>;
  splitRemainingToAllocate: number;
  onToggleSplitMode: () => void;
  onChangeSplitParts: (
    updater: (
      prev: Array<{ envelopeId: string; amount: string }>
    ) => Array<{ envelopeId: string; amount: string }>
  ) => void;
  notes: string;
  onChangeNotes: (value: string) => void;
  tags: string[];
  onChangeTags: (tags: string[]) => void;
  isReimbursementExpected: boolean;
  onChangeReimbursementExpected: (checked: boolean) => void;
  reimbursementExpectedInput: string;
  onChangeReimbursementExpectedInput: (value: string) => void;
  reimbursementFrom: string;
  onChangeReimbursementFrom: (value: string) => void;
}

export function ExpenseAdvancedOptions({
  isOpen,
  onToggleOpen,
  dateValue,
  onChangeDate,
  transactionType,
  onChangeTransactionType,
  isEditing,
  label,
  numericAmount,
  quickTemplates,
  onApplyQuickTemplate,
  onDeleteQuickTemplate,
  onSaveQuickTemplate,
  savingTemplate,
  envelopes,
  canSplit,
  isSplitMode,
  splitParts,
  splitRemainingToAllocate,
  onToggleSplitMode,
  onChangeSplitParts,
  notes,
  onChangeNotes,
  tags,
  onChangeTags,
  isReimbursementExpected,
  onChangeReimbursementExpected,
  reimbursementExpectedInput,
  onChangeReimbursementExpectedInput,
  reimbursementFrom,
  onChangeReimbursementFrom
}: ExpenseAdvancedOptionsProps) {
  const { t } = useTranslation('transactionsDomain');
  const { t: tCommon } = useTranslation('common');
  const notesInputId = useId();
  const notesHintId = useId();
  const isRefund = transactionType === 'income';

  return (
    <div className="space-y-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggleOpen}
        className="flex min-h-9 w-full items-center justify-between text-left text-xs font-semibold text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
      >
        <span>
          {isOpen ? '▾' : '▸'} {tCommon('advancedOptions')}
        </span>
        <span className="text-[11px] font-normal text-slate-400">
          Date, split, favoris, notes…
        </span>
      </button>

      {isOpen && (
        <div className="space-y-3.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          <QuickDateChips value={dateValue} onChange={onChangeDate} />

          <fieldset className="rounded-2xl border border-slate-100 bg-slate-50/70 p-1.5 dark:border-slate-800 dark:bg-slate-800/50">
            <legend className="sr-only">{t('operationTypeLegend')}</legend>
            <div className="grid grid-cols-2 gap-1.5">
              <label
                className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                  !isRefund
                    ? 'bg-eparnio-blue text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <input
                  type="radio"
                  name="transactionType"
                  value="expense"
                  checked={!isRefund}
                  onChange={() => onChangeTransactionType('expense')}
                  className="sr-only"
                />
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('expenseOption')}</span>
              </label>

              <label
                className={`flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-colors focus-within:ring-2 focus-within:ring-violet-500 ${
                  isRefund
                    ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <input
                  type="radio"
                  name="transactionType"
                  value="income"
                  checked={isRefund}
                  onChange={() => onChangeTransactionType('income')}
                  className="sr-only"
                />
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('refundOption')}</span>
              </label>
            </div>
          </fieldset>

          {!isEditing && quickTemplates.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Favoris rapides
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-200/80 bg-amber-50/70 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
                  >
                    <button type="button" onClick={() => onApplyQuickTemplate(tpl)}>
                      ⭐ {tpl.label}
                      {tpl.defaultAmount ? ` · ${formatCurrency(tpl.defaultAmount)}` : ''}
                    </button>
                    {onDeleteQuickTemplate && (
                      <button
                        type="button"
                        aria-label={`Supprimer le favori ${tpl.label}`}
                        onClick={() => void onDeleteQuickTemplate(tpl.id)}
                        className="ml-0.5 rounded-full p-0.5 text-amber-700 hover:bg-amber-200/60 dark:text-amber-300"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isEditing && onSaveQuickTemplate && label.trim().length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={savingTemplate}
                onClick={() => void onSaveQuickTemplate()}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/40"
              >
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                {t('saveAsFavoriteButton')}
              </button>
            </div>
          )}

          {!isEditing && canSplit && (
            <SplitExpenseSection
              isSplitMode={isSplitMode}
              splitParts={splitParts}
              splitRemainingToAllocate={splitRemainingToAllocate}
              envelopes={envelopes}
              onToggleSplitMode={onToggleSplitMode}
              onChangeSplitParts={onChangeSplitParts}
            />
          )}

          <div>
            <label
              htmlFor={notesInputId}
              className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              {t('notesOptionalLabel')}
            </label>
            <textarea
              id={notesInputId}
              name="notes"
              rows={2}
              maxLength={300}
              value={notes}
              aria-describedby={notesHintId}
              onChange={(event) => onChangeNotes(event.target.value)}
              placeholder={t('notesPlaceholder')}
              className="mt-1 w-full resize-y bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
            <p
              id={notesHintId}
              className="mt-1 text-right text-[11px] font-medium tabular-nums text-slate-400 dark:text-slate-500"
            >
              {notes.length} / 300
            </p>
          </div>

          <TagInput tags={tags} onChange={onChangeTags} />

          {transactionType === 'expense' && (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-700/80 dark:bg-slate-800/50">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={isReimbursementExpected}
                  onChange={(event) => onChangeReimbursementExpected(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-eparnio-violet focus:ring-eparnio-violet"
                />
                <span>Remboursement attendu</span>
              </label>
              {isReimbursementExpected && (
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Montant attendu (€)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={reimbursementExpectedInput}
                      onChange={(event) => onChangeReimbursementExpectedInput(event.target.value)}
                      placeholder={numericAmount > 0 ? String(numericAmount) : '0,00'}
                      aria-label="Montant attendu"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-eparnio-violet focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      De qui ?
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={reimbursementFrom}
                      onChange={(event) => onChangeReimbursementFrom(event.target.value)}
                      placeholder="Mutuelle, Alex, Pro..."
                      aria-label="Attendu de"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-eparnio-violet focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
