import { ArrowDown, ArrowUp, Pencil, Trash2 } from 'lucide-react';
import type { PayeeRule } from '../../../utils/applyPayeeRules';
import { formatCurrency } from '../../../utils/format';

export function formatAmountRuleBadge(rule: PayeeRule, isEn: boolean): string | null {
  const cond = rule.amountCondition ?? 'any';
  if (cond === 'any') return null;
  if (cond === 'exact' && rule.amountMin !== undefined) {
    return `= ${formatCurrency(rule.amountMin)}`;
  }
  if (cond === 'min' && rule.amountMin !== undefined) {
    return `≥ ${formatCurrency(rule.amountMin)}`;
  }
  if (cond === 'max' && rule.amountMax !== undefined) {
    return `≤ ${formatCurrency(rule.amountMax)}`;
  }
  if (cond === 'between' && rule.amountMin !== undefined && rule.amountMax !== undefined) {
    return isEn
      ? `${formatCurrency(rule.amountMin)} – ${formatCurrency(rule.amountMax)}`
      : `${formatCurrency(rule.amountMin)} à ${formatCurrency(rule.amountMax)}`;
  }
  return null;
}

export interface PayeeRuleCardProps {
  rule: PayeeRule;
  isEn: boolean;
  isMatchedInTester: boolean;
  canReorder: boolean;
  isFirst: boolean;
  isLast: boolean;
  isBusy: boolean;
  findEnvelopeIcon: (envelopeName: string) => string;
  onToggleActive: (rule: PayeeRule) => void;
  onEdit: (rule: PayeeRule) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: (ruleId: string) => void;
}

export function PayeeRuleCard({
  rule,
  isEn,
  isMatchedInTester,
  canReorder,
  isFirst,
  isLast,
  isBusy,
  findEnvelopeIcon,
  onToggleActive,
  onEdit,
  onMoveUp,
  onMoveDown,
  onDelete
}: PayeeRuleCardProps) {
  const amountBadge = formatAmountRuleBadge(rule, isEn);

  return (
    <li
      className={`rounded-2xl border p-3 transition-colors ${
        isMatchedInTester
          ? 'border-emerald-400 bg-emerald-50/60 dark:border-emerald-600 dark:bg-emerald-950/30'
          : rule.isActive
            ? 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900'
            : 'border-slate-200/60 bg-slate-50/60 opacity-60 dark:border-slate-800/60 dark:bg-slate-900/40'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1.5">
          {/* Ligne SI */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              {isEn ? 'IF' : 'SI'}
            </span>
            {rule.pattern ? (
              <span className="rounded-lg bg-violet-50 px-2 py-0.5 font-semibold text-violet-800 dark:bg-violet-950/50 dark:text-violet-200">
                « {rule.pattern} »
              </span>
            ) : null}
            {amountBadge ? (
              <span className="rounded-lg bg-blue-50 px-2 py-0.5 font-bold tabular-nums text-blue-700 dark:bg-blue-950/50 dark:text-blue-200">
                {amountBadge}
              </span>
            ) : null}
            {rule.transactionType !== 'all' ? (
              <span className="rounded-lg bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {rule.transactionType === 'income'
                  ? isEn
                    ? 'Income'
                    : 'Revenu'
                  : isEn
                    ? 'Expense'
                    : 'Dépense'}
              </span>
            ) : null}
          </div>

          {/* Ligne ALORS */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              {isEn ? 'THEN' : 'ALORS'}
            </span>
            {rule.targetEnvelopeName ? (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                <span aria-hidden="true">{findEnvelopeIcon(rule.targetEnvelopeName)}</span>
                {rule.targetEnvelopeName}
              </span>
            ) : null}
            {rule.renameLabel ? (
              <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                → {rule.renameLabel}
              </span>
            ) : null}
            {rule.addTags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
            {rule.autoExcludeFromImport ? (
              <span className="rounded-lg bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">
                {isEn ? 'Excluded' : 'Exclu import'}
              </span>
            ) : null}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            role="switch"
            aria-checked={rule.isActive}
            aria-label={isEn ? 'Toggle rule' : 'Activer ou désactiver la règle'}
            onClick={() => onToggleActive(rule)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              rule.isActive ? 'bg-eparnio-violet' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                rule.isActive ? 'translate-x-4.5' : 'translate-x-1'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onEdit(rule)}
            aria-label={isEn ? 'Edit rule' : 'Modifier la règle'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-violet-600 dark:hover:bg-slate-800"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {canReorder ? (
            <>
              <button
                type="button"
                disabled={isFirst || isBusy}
                onClick={onMoveUp}
                aria-label={isEn ? 'Move up' : 'Monter'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={isLast || isBusy}
                onClick={onMoveDown}
                aria-label={isEn ? 'Move down' : 'Descendre'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => onDelete(rule.id)}
            aria-label={isEn ? 'Delete rule' : 'Supprimer la règle'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
}
