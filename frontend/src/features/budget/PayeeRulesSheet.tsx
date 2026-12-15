import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Pencil,
  Plus,
  Search,
  Trash2,
  Zap
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import {
  createPayeeRule,
  deletePayeeRule,
  fetchPayeeRules,
  reorderPayeeRules,
  updatePayeeRule
} from '../../services/payeeRule.service';
import {
  applyPayeeRules,
  type EnvelopeMatchCandidate,
  type PayeeAmountCondition,
  type PayeeMatchType,
  type PayeeRule,
  type PayeeRuleTransactionType
} from '../../utils/applyPayeeRules';
import { formatCurrency } from '../../utils/format';

export interface PayeeRulesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  availableEnvelopes?: EnvelopeMatchCandidate[];
}

function formatAmountRuleBadge(rule: PayeeRule, isEn: boolean): string | null {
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

/**
 * Hub Mobile-First de gestion des Règles d'Auto-Catégorisation (Payee Rules) :
 * cartes SI → ALORS, critères libellé + montant + type, édition en place,
 * options avancées repliées et testeur en direct (libellé + montant).
 */
export function PayeeRulesSheet({
  isOpen,
  onClose,
  budgetId,
  availableEnvelopes = []
}: PayeeRulesSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const queryClient = useQueryClient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Formulaire : Bloc 1 (Quand ?)
  const [pattern, setPattern] = useState('');
  const [matchType, setMatchType] = useState<PayeeMatchType>('contains');
  const [transactionType, setTransactionType] = useState<PayeeRuleTransactionType>('all');
  const [amountCondition, setAmountCondition] = useState<PayeeAmountCondition>('any');
  const [amountMinInput, setAmountMinInput] = useState('');
  const [amountMaxInput, setAmountMaxInput] = useState('');

  // Formulaire : Bloc 2 (Alors faire…)
  const [targetEnvelopeName, setTargetEnvelopeName] = useState('');
  const [renameLabel, setRenameLabel] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [autoExcludeFromImport, setAutoExcludeFromImport] = useState(false);

  // Recherche & Testeur en direct
  const [searchQuery, setSearchQuery] = useState('');
  const [testLabel, setTestLabel] = useState('');
  const [testAmountInput, setTestAmountInput] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const rulesQuery = useQuery({
    queryKey: ['payee-rules', budgetId],
    queryFn: () => fetchPayeeRules(budgetId!),
    enabled: isOpen && Boolean(budgetId)
  });

  const rules = rulesQuery.data ?? [];

  const filteredRules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rules;
    return rules.filter(
      (r) =>
        r.pattern.toLowerCase().includes(q) ||
        (r.targetEnvelopeName ?? '').toLowerCase().includes(q) ||
        (r.renameLabel ?? '').toLowerCase().includes(q) ||
        r.addTags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [rules, searchQuery]);

  const parsedTestAmount = useMemo(() => {
    const cleaned = testAmountInput.replace(',', '.').trim();
    if (!cleaned) return undefined;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : undefined;
  }, [testAmountInput]);

  const testResult = useMemo(() => {
    if (!testLabel.trim() && parsedTestAmount === undefined) return null;
    return applyPayeeRules(testLabel, 'expense', rules, availableEnvelopes, parsedTestAmount);
  }, [testLabel, parsedTestAmount, rules, availableEnvelopes]);

  const resetForm = () => {
    setEditingRuleId(null);
    setPattern('');
    setMatchType('contains');
    setTransactionType('all');
    setAmountCondition('any');
    setAmountMinInput('');
    setAmountMaxInput('');
    setTargetEnvelopeName('');
    setRenameLabel('');
    setTagsInput('');
    setAutoExcludeFromImport(false);
    setShowAdvanced(false);
    setErrorMessage(null);
  };

  const openCreateForm = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEditForm = (rule: PayeeRule) => {
    setEditingRuleId(rule.id);
    setPattern(rule.pattern ?? '');
    setMatchType(rule.matchType ?? 'contains');
    setTransactionType(rule.transactionType ?? 'all');
    setAmountCondition(rule.amountCondition ?? 'any');
    setAmountMinInput(rule.amountMin !== undefined ? String(rule.amountMin) : '');
    setAmountMaxInput(rule.amountMax !== undefined ? String(rule.amountMax) : '');
    setTargetEnvelopeName(rule.targetEnvelopeName ?? '');
    setRenameLabel(rule.renameLabel ?? '');
    setTagsInput((rule.addTags ?? []).join(', '));
    setAutoExcludeFromImport(Boolean(rule.autoExcludeFromImport));
    setShowAdvanced(
      Boolean(rule.renameLabel) || (rule.addTags?.length ?? 0) > 0 || Boolean(rule.autoExcludeFromImport)
    );
    setErrorMessage(null);
    setIsFormOpen(true);
  };

  const handleSave = async () => {
    if (!budgetId) return;

    const trimmedPattern = pattern.trim();
    if (!trimmedPattern && amountCondition === 'any') {
      setErrorMessage(
        isEn
          ? 'Enter a label pattern or choose an amount condition.'
          : 'Saisis un libellé ou choisis une condition sur le montant.'
      );
      return;
    }

    const parseNum = (raw: string): number | undefined => {
      const cleaned = raw.replace(',', '.').trim();
      if (!cleaned) return undefined;
      const n = Number(cleaned);
      return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : undefined;
    };

    const parsedMin = parseNum(amountMinInput);
    const parsedMax = parseNum(amountMaxInput);

    if ((amountCondition === 'exact' || amountCondition === 'min') && parsedMin === undefined) {
      setErrorMessage(
        isEn ? 'Please enter a valid amount.' : 'Veuillez saisir un montant valide.'
      );
      return;
    }
    if (amountCondition === 'max' && parsedMax === undefined) {
      setErrorMessage(
        isEn ? 'Please enter a valid maximum amount.' : 'Veuillez saisir un montant maximum valide.'
      );
      return;
    }
    if (
      amountCondition === 'between' &&
      (parsedMin === undefined || parsedMax === undefined || parsedMin > parsedMax)
    ) {
      setErrorMessage(
        isEn
          ? 'Please enter a valid min/max range (min ≤ max).'
          : 'Veuillez saisir une fourchette valide (min ≤ max).'
      );
      return;
    }

    const addTags = tagsInput
      .split(/[\s,;]+/)
      .map((tag) => tag.replace(/^#+/, '').trim())
      .filter(Boolean);

    if (
      !targetEnvelopeName.trim() &&
      !renameLabel.trim() &&
      addTags.length === 0 &&
      !autoExcludeFromImport
    ) {
      setErrorMessage(
        isEn
          ? 'Choose at least one action (envelope, rename, tag, or exclude).'
          : 'Choisis au moins une action (enveloppe, renommage, tag ou exclusion).'
      );
      return;
    }

    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (editingRuleId) {
        await updatePayeeRule(budgetId, editingRuleId, {
          pattern: trimmedPattern,
          matchType,
          transactionType,
          amountCondition,
          amountMin:
            amountCondition === 'exact' || amountCondition === 'min' || amountCondition === 'between'
              ? (parsedMin ?? null)
              : null,
          amountMax:
            amountCondition === 'max' || amountCondition === 'between'
              ? (parsedMax ?? null)
              : null,
          targetEnvelopeName: targetEnvelopeName.trim() || null,
          renameLabel: renameLabel.trim() || null,
          addTags,
          autoExcludeFromImport
        });
      } else {
        await createPayeeRule(budgetId, {
          pattern: trimmedPattern,
          matchType,
          transactionType,
          amountCondition,
          ...(amountCondition === 'exact' || amountCondition === 'min' || amountCondition === 'between'
            ? { amountMin: parsedMin }
            : {}),
          ...(amountCondition === 'max' || amountCondition === 'between'
            ? { amountMax: parsedMax }
            : {}),
          ...(targetEnvelopeName.trim() ? { targetEnvelopeName: targetEnvelopeName.trim() } : {}),
          ...(renameLabel.trim() ? { renameLabel: renameLabel.trim() } : {}),
          addTags,
          autoExcludeFromImport
        });
      }
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
      resetForm();
      setIsFormOpen(false);
    } catch (err) {
      setErrorMessage(
        getApiErrorMessage(
          err,
          editingRuleId ? t('payeeRulesUpdateError') : t('payeeRulesCreateError')
        )
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleToggleActive = async (rule: PayeeRule) => {
    if (!budgetId) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await updatePayeeRule(budgetId, rule.id, { isActive: !rule.isActive });
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesUpdateError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async (ruleId: string) => {
    if (!budgetId) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await deletePayeeRule(budgetId, ruleId);
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesDeleteError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    if (!budgetId) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= rules.length) return;
    const reordered = [...rules];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);

    setIsBusy(true);
    try {
      await reorderPayeeRules(
        budgetId,
        reordered.map((r) => r.id)
      );
      await queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesReorderError')));
    } finally {
      setIsBusy(false);
    }
  };

  const findEnvelopeIcon = (name?: string) => {
    if (!name) return '✉️';
    const match = availableEnvelopes.find(
      (e) => e.name.toLowerCase() === name.toLowerCase()
    );
    return match?.icon ?? '✉️';
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('payeeRulesTitle')}>
      <div className="space-y-4 pb-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('payeeRulesIntro')}</p>

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {errorMessage}
          </p>
        ) : null}

        {/* Formulaire en 2 blocs : Quand ? / Alors faire… */}
        {isFormOpen ? (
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
                onClick={() => {
                  resetForm();
                  setIsFormOpen(false);
                }}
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
                    onClick={() => setTransactionType(item.id)}
                    className={`rounded-xl py-1.5 text-xs font-semibold transition-colors ${
                      transactionType === item.id
                        ? 'bg-[#7C3AED] text-white shadow-xs'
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
                  onChange={(e) => setPattern(e.target.value)}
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
                        onClick={() => setMatchType(m.id)}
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
                      onClick={() => setAmountCondition(c.id)}
                      className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                        amountCondition === c.id
                          ? 'bg-[#1D7DFA] text-white shadow-xs'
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
                        onChange={(e) => setAmountMinInput(e.target.value)}
                        placeholder={
                          amountCondition === 'exact'
                            ? isEn
                              ? 'Amount (€)'
                              : 'Montant (€)'
                            : isEn
                              ? 'Min (€)'
                              : 'Min (€)'
                        }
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
                        onChange={(e) => setAmountMaxInput(e.target.value)}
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
                    const isSelected =
                      targetEnvelopeName.toLowerCase() === env.name.toLowerCase();
                    return (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() =>
                          setTargetEnvelopeName(isSelected ? '' : env.name)
                        }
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
                  onChange={(e) => setTargetEnvelopeName(e.target.value)}
                  placeholder={t('payeeRulesTargetEnvelopePlaceholder')}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              )}

              {/* Options avancées repliées par défaut */}
              <button
                type="button"
                onClick={() => setShowAdvanced((prev) => !prev)}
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
                    onChange={(e) => setRenameLabel(e.target.value)}
                    placeholder={t('payeeRulesRenamePlaceholder')}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder={t('payeeRulesTagsPlaceholder')}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={autoExcludeFromImport}
                      onChange={(e) => setAutoExcludeFromImport(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                    />
                    <span>{t('payeeRulesAutoExcludeLabel')}</span>
                  </label>
                </div>
              ) : null}
            </div>

            <Button fullWidth disabled={isBusy} onClick={() => void handleSave()}>
              {editingRuleId
                ? isEn
                  ? 'Save changes'
                  : 'Enregistrer les modifications'
                : t('payeeRulesSaveButton')}
            </Button>
          </div>
        ) : (
          <Button fullWidth variant="violet" onClick={openCreateForm}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('payeeRulesNewRuleButton')}
          </Button>
        )}

        {/* Testeur en direct (Libellé + Montant) */}
        {rules.length > 0 ? (
          <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <Zap className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              {t('payeeRulesTesterTitle')}
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={testLabel}
                onChange={(e) => setTestLabel(e.target.value)}
                aria-label={t('payeeRulesTesterTitle')}
                placeholder={t('payeeRulesTesterPlaceholder')}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                value={testAmountInput}
                onChange={(e) => setTestAmountInput(e.target.value)}
                placeholder={isEn ? '€' : 'Montant €'}
                aria-label={isEn ? 'Test amount' : 'Montant à tester'}
                className="w-24 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            {testLabel.trim() || parsedTestAmount !== undefined ? (
              testResult ? (
                <div className="rounded-xl bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                  ✓{' '}
                  {testResult.resolvedEnvelopeName
                    ? `${findEnvelopeIcon(testResult.resolvedEnvelopeName)} ${testResult.resolvedEnvelopeName}`
                    : testResult.matchedRule.targetEnvelopeName ??
                      testResult.renameLabel ??
                      (testResult.autoExcludeFromImport
                        ? isEn
                          ? 'Excluded from import'
                          : 'Exclu de l’import'
                        : isEn
                          ? 'Rule matched'
                          : 'Règle appliquée')}
                </div>
              ) : (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('payeeRulesTesterNoMatch')}
                </p>
              )
            ) : null}
          </div>
        ) : null}

        {/* Recherche rapide si >= 3 règles */}
        {rules.length >= 3 ? (
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search rules…' : 'Filtrer les règles…'}
              className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        ) : null}

        {/* Liste des règles en cartes SI → ALORS */}
        {rulesQuery.isLoading ? (
          <p className="py-4 text-center text-xs text-slate-400">{t('payeeRulesLoading')}</p>
        ) : filteredRules.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-200 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {t('payeeRulesEmpty')}
          </p>
        ) : (
          <ul className="space-y-2">
            {filteredRules.map((rule) => {
              const originalIndex = rules.findIndex((r) => r.id === rule.id);
              const isMatchedInTester = testResult?.matchedRule.id === rule.id;
              const amountBadge = formatAmountRuleBadge(rule, isEn);

              return (
                <li
                  key={rule.id}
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
                            <span aria-hidden="true">
                              {findEnvelopeIcon(rule.targetEnvelopeName)}
                            </span>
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
                        onClick={() => void handleToggleActive(rule)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          rule.isActive ? 'bg-[#7C3AED]' : 'bg-slate-300 dark:bg-slate-700'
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
                        onClick={() => openEditForm(rule)}
                        aria-label={isEn ? 'Edit rule' : 'Modifier la règle'}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-violet-600 dark:hover:bg-slate-800"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      {!searchQuery.trim() && rules.length > 1 ? (
                        <>
                          <button
                            type="button"
                            disabled={originalIndex <= 0 || isBusy}
                            onClick={() => void handleMove(originalIndex, -1)}
                            aria-label={isEn ? 'Move up' : 'Monter'}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={originalIndex >= rules.length - 1 || isBusy}
                            onClick={() => void handleMove(originalIndex, 1)}
                            aria-label={isEn ? 'Move down' : 'Descendre'}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                          >
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => void handleDelete(rule.id)}
                        aria-label={isEn ? 'Delete rule' : 'Supprimer la règle'}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </BottomSheet>
  );
}
