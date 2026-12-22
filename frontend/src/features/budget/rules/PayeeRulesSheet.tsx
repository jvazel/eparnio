import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';
import {
  createPayeeRule,
  deletePayeeRule,
  fetchPayeeRules,
  fetchPayeeRuleSuggestions,
  reorderPayeeRules,
  updatePayeeRule,
  type PayeeRuleSuggestion
} from '../../../services/payeeRule.service';
import {
  applyPayeeRules,
  type EnvelopeMatchCandidate,
  type PayeeAmountCondition,
  type PayeeMatchType,
  type PayeeRule,
  type PayeeRuleTransactionType
} from '../../../utils/applyPayeeRules';

export interface PayeeRulesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  availableEnvelopes?: EnvelopeMatchCandidate[];
}

import { PayeeRuleCard } from './PayeeRuleCard';
import { PayeeRuleFormSection } from './PayeeRuleFormSection';
import { PayeeRuleSuggestionsBanner } from './PayeeRuleSuggestionsBanner';
import { PayeeRuleTester } from './PayeeRuleTester';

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

  const suggestionsQuery = useQuery({
    queryKey: ['payee-rule-suggestions', budgetId],
    queryFn: () => fetchPayeeRuleSuggestions(budgetId!),
    enabled: isOpen && Boolean(budgetId),
    staleTime: 60_000
  });

  const rules = rulesQuery.data ?? [];
  const ruleSuggestions = suggestionsQuery.data ?? [];

  const handleAcceptSuggestion = async (suggestion: PayeeRuleSuggestion) => {
    if (!budgetId || isBusy) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await createPayeeRule(budgetId, {
        pattern: suggestion.pattern,
        matchType: 'contains',
        transactionType: 'expense',
        targetEnvelopeName: suggestion.targetEnvelopeName,
        isActive: true
      });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['payee-rules', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['payee-rule-suggestions', budgetId] })
      ]);
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('payeeRulesSaveError')));
    } finally {
      setIsBusy(false);
    }
  };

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

        {ruleSuggestions.length > 0 && !isFormOpen ? (
          <PayeeRuleSuggestionsBanner
            suggestions={ruleSuggestions}
            isEn={isEn}
            isBusy={isBusy}
            onAccept={(suggestion) => void handleAcceptSuggestion(suggestion)}
          />
        ) : null}

        {/* Formulaire en 2 blocs : Quand ? / Alors faire… */}
        {isFormOpen ? (
          <PayeeRuleFormSection
            isEn={Boolean(isEn)}
            t={(key) => t(key as Parameters<typeof t>[0])}
            isBusy={isBusy}
            editingRuleId={editingRuleId}
            availableEnvelopes={availableEnvelopes}
            pattern={pattern}
            matchType={matchType}
            transactionType={transactionType}
            amountCondition={amountCondition}
            amountMinInput={amountMinInput}
            amountMaxInput={amountMaxInput}
            targetEnvelopeName={targetEnvelopeName}
            renameLabel={renameLabel}
            tagsInput={tagsInput}
            autoExcludeFromImport={autoExcludeFromImport}
            showAdvanced={showAdvanced}
            onPatternChange={setPattern}
            onMatchTypeChange={setMatchType}
            onTransactionTypeChange={setTransactionType}
            onAmountConditionChange={setAmountCondition}
            onAmountMinChange={setAmountMinInput}
            onAmountMaxChange={setAmountMaxInput}
            onTargetEnvelopeNameChange={setTargetEnvelopeName}
            onRenameLabelChange={setRenameLabel}
            onTagsInputChange={setTagsInput}
            onAutoExcludeChange={setAutoExcludeFromImport}
            onToggleAdvanced={() => setShowAdvanced((prev) => !prev)}
            onCancel={() => {
              resetForm();
              setIsFormOpen(false);
            }}
            onSave={() => void handleSave()}
          />
        ) : (
          <Button fullWidth variant="violet" onClick={openCreateForm}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('payeeRulesNewRuleButton')}
          </Button>
        )}

        {/* Testeur en direct (Libellé + Montant) */}
        {rules.length > 0 ? (
          <PayeeRuleTester
            isEn={Boolean(isEn)}
            t={t}
            testLabel={testLabel}
            testAmountInput={testAmountInput}
            parsedTestAmount={parsedTestAmount}
            testResult={testResult}
            findEnvelopeIcon={findEnvelopeIcon}
            onTestLabelChange={setTestLabel}
            onTestAmountChange={setTestAmountInput}
          />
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
              return (
                <PayeeRuleCard
                  key={rule.id}
                  rule={rule}
                  isEn={isEn}
                  isMatchedInTester={testResult?.matchedRule.id === rule.id}
                  canReorder={!searchQuery.trim() && rules.length > 1}
                  isFirst={originalIndex <= 0}
                  isLast={originalIndex >= rules.length - 1}
                  isBusy={isBusy}
                  findEnvelopeIcon={findEnvelopeIcon}
                  onToggleActive={(r) => void handleToggleActive(r)}
                  onEdit={openEditForm}
                  onMoveUp={() => void handleMove(originalIndex, -1)}
                  onMoveDown={() => void handleMove(originalIndex, 1)}
                  onDelete={(id) => void handleDelete(id)}
                />
              );
            })}
          </ul>
        )}
      </div>
    </BottomSheet>
  );
}
