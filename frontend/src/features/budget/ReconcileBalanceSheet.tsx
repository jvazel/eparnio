import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Landmark,
  Plus,
  Sparkles
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import { updateEnvelope } from '../../services/envelope.service';
import { updateCheckingAccountBalance } from '../../services/netWorth.service';
import { listTransactions } from '../../services/transaction.service';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import {
  computeReconciliationGap,
  findReconciliationMatches,
  loadReconciliationState,
  roundReconcileCurrency,
  saveReconciliationState,
  type ReconcileTransactionItem,
  type ReconcileUnpaidItem
} from '../../utils/reconcileBalance';

export interface ReconcileBalanceSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId?: string;
  periodId: string;
  estimatedBalance: number;
  envelopes: EnvelopeItem[];
  isPeriodClosed?: boolean;
  onToggleEnvelopePaid?: (envelope: EnvelopeItem) => Promise<void> | void;
  onQuickAddExpense?: (prefillAmount: number) => void;
  onReconciled?: (reconciledAt: string) => void;
}

function parseAmountInput(raw: string): number | null {
  const cleaned = raw.replace(/\s+/g, '').replace(',', '.').trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return null;
  return roundReconcileCurrency(num);
}

/**
 * Tiroir « Vérifier mon solde » (Rapprochement bancaire guidé — Étape 180).
 * Compare le solde réel affiché par la banque au solde estimé Eparnio,
 * détecte les pistes exactes (fixes/revenus non pointés, transactions récentes)
 * et permet de pointer en 1 tap ou de saisir une dépense oubliée pré-remplie.
 */
export function ReconcileBalanceSheet({
  isOpen,
  onClose,
  budgetId,
  periodId,
  estimatedBalance,
  envelopes,
  isPeriodClosed = false,
  onToggleEnvelopePaid,
  onQuickAddExpense,
  onReconciled
}: ReconcileBalanceSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();

  const [actualInput, setActualInput] = useState('');
  const [openingInput, setOpeningInput] = useState('');
  const [showOpeningField, setShowOpeningField] = useState(false);
  const [lastReconciledAt, setLastReconciledAt] = useState<string | null>(null);
  const [busyIds, setBusyIds] = useState<Record<string, boolean>>({});
  const [isSavingBalance, setIsSavingBalance] = useState(false);
  const [saveBalanceError, setSaveBalanceError] = useState<string | null>(null);
  const celebratedRef = useRef(false);

  // Charger l'état mémorisé de la période à l'ouverture
  useEffect(() => {
    if (!isOpen || !periodId) return;
    const saved = loadReconciliationState(periodId);
    setOpeningInput(saved.openingBalance !== 0 ? String(saved.openingBalance).replace('.', ',') : '');
    setShowOpeningField(saved.openingBalance !== 0);
    setLastReconciledAt(saved.lastReconciledAt);
    celebratedRef.current = false;
  }, [isOpen, periodId]);

  const { data: periodTransactionsResponse } = useQuery({
    queryKey: ['transactions', 'reconcile', periodId],
    queryFn: () => listTransactions(periodId),
    enabled: isOpen && Boolean(periodId),
    staleTime: 30_000
  });
  const periodTransactions = periodTransactionsResponse?.transactions ?? [];

  const envelopeById = useMemo(() => {
    const map = new Map<string, EnvelopeItem>();
    for (const env of envelopes) {
      map.set(env.id, env);
    }
    return map;
  }, [envelopes]);

  const unpaidEnvelopes = useMemo(
    () =>
      envelopes.filter(
        (env) =>
          (env.pillar === 'income' || env.pillar === 'fixed_charge') &&
          !env.isPaid &&
          env.allocatedAmount > 0
      ),
    [envelopes]
  );

  const unpaidItems: ReconcileUnpaidItem[] = useMemo(
    () =>
      unpaidEnvelopes.map((env) => ({
        id: env.id,
        name: env.name,
        icon: env.icon,
        pillar: env.pillar as 'income' | 'fixed_charge',
        amount: env.allocatedAmount,
        date: env.date
      })),
    [unpaidEnvelopes]
  );

  const recentTransactions: ReconcileTransactionItem[] = useMemo(
    () =>
      periodTransactions.slice(0, 40).map((tx) => {
        const env = envelopeById.get(tx.envelopeId);
        return {
          id: tx.id,
          label: tx.label,
          amount: tx.amount,
          date: tx.date,
          envelopeName: env?.name,
          envelopeIcon: env?.icon,
          type: tx.type
        };
      }),
    [periodTransactions, envelopeById]
  );

  const actualBalance = parseAmountInput(actualInput);
  const openingBalance = parseAmountInput(openingInput) ?? 0;
  const expectedTotal = roundReconcileCurrency(openingBalance + estimatedBalance);
  const gap =
    actualBalance !== null
      ? computeReconciliationGap(actualBalance, estimatedBalance, openingBalance)
      : null;

  const matches = useMemo(
    () => (gap !== null ? findReconciliationMatches(gap, unpaidItems, recentTransactions) : []),
    [gap, unpaidItems, recentTransactions]
  );

  // Célébration douce + mémorisation quand l'écart atteint exactement 0,00 €
  useEffect(() => {
    if (!isOpen || gap !== 0 || actualBalance === null) {
      if (gap !== 0) celebratedRef.current = false;
      return;
    }
    if (celebratedRef.current) return;
    celebratedRef.current = true;
    triggerHaptic('success');
    const nowIso = new Date().toISOString();
    saveReconciliationState(periodId, { openingBalance, lastReconciledAt: nowIso });
    setLastReconciledAt(nowIso);
    onReconciled?.(nowIso);
  }, [isOpen, gap, actualBalance, periodId, openingBalance, onReconciled]);

  const handleOpeningChange = (nextRaw: string) => {
    setOpeningInput(nextRaw);
    const parsed = parseAmountInput(nextRaw) ?? 0;
    saveReconciliationState(periodId, { openingBalance: parsed });
  };

  const handleCheckOff = async (envelopeIds: string[]) => {
    if (isPeriodClosed) return;
    const targets = envelopeIds
      .map((id) => envelopeById.get(id))
      .filter((env): env is EnvelopeItem => Boolean(env && !env.isPaid));
    if (targets.length === 0) return;

    triggerHaptic('light');
    setBusyIds((prev) => {
      const next = { ...prev };
      for (const env of targets) next[env.id] = true;
      return next;
    });

    try {
      for (const env of targets) {
        if (onToggleEnvelopePaid) {
          await onToggleEnvelopePaid(env);
        } else {
          await updateEnvelope(periodId, env.id, { isPaid: true });
        }
      }
      if (!onToggleEnvelopePaid) {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ['period'] }),
          queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
          queryClient.invalidateQueries({ queryKey: ['analytics'] })
        ]);
      }
    } finally {
      setBusyIds((prev) => {
        const next = { ...prev };
        for (const env of targets) delete next[env.id];
        return next;
      });
    }
  };

  const handleSaveBankBalance = async () => {
    if (!budgetId || actualBalance === null || isSavingBalance || isPeriodClosed) return;
    setIsSavingBalance(true);
    setSaveBalanceError(null);
    try {
      await updateCheckingAccountBalance(budgetId, {
        balance: actualBalance,
        ...(periodId ? { periodId } : {})
      });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['net-worth'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
        queryClient.invalidateQueries({ queryKey: ['cashflow-forecast'] })
      ]);
      const nowIso = new Date().toISOString();
      saveReconciliationState(periodId, { openingBalance, lastReconciledAt: nowIso });
      setLastReconciledAt(nowIso);
      triggerHaptic('success');
      onReconciled?.(nowIso);
      onClose();
    } catch (err) {
      setSaveBalanceError(getApiErrorMessage(err, t('reconcileSaveBalanceError')));
    } finally {
      setIsSavingBalance(false);
    }
  };

  const formattedLastReconciled = lastReconciledAt
    ? new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'fr-FR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(lastReconciledAt))
    : null;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('reconcileGuidedTitle')}>
      <div className="space-y-4 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('reconcileSubtitle')}</p>

        {/* Rappel du solde estimé Eparnio */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-700/80 dark:bg-slate-800/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Landmark className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>{t('reconcileEstimatedLabel')}</span>
            </div>
            <span className="text-base font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(expectedTotal)}
            </span>
          </div>

          {formattedLastReconciled && (
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
              {t('reconcileLastVerified', { date: formattedLastReconciled })}
            </p>
          )}

          {/* Option repliable : Solde de départ du mois */}
          <button
            type="button"
            onClick={() => setShowOpeningField((v) => !v)}
            className="mt-2 inline-flex min-h-8 items-center gap-1 text-[11px] font-semibold text-violet-600 hover:underline dark:text-violet-400"
          >
            {showOpeningField ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{t('reconcileOpeningBalanceToggle')}</span>
          </button>

          {showOpeningField && (
            <div className="mt-2">
              <label
                htmlFor="reconcile-opening-balance"
                className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                {t('reconcileOpeningBalanceLabel')}
              </label>
              <input
                id="reconcile-opening-balance"
                type="text"
                inputMode="decimal"
                value={openingInput}
                onChange={(e) => handleOpeningChange(e.target.value)}
                placeholder="0,00"
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold tabular-nums text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}
        </div>

        {/* Saisie du solde réel affiché par la banque */}
        <div>
          <label
            htmlFor="reconcile-actual-balance"
            className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            {t('reconcileActualBalanceLabel')}
          </label>
          <div className="relative">
            <input
              id="reconcile-actual-balance"
              type="text"
              inputMode="decimal"
              value={actualInput}
              onChange={(e) => setActualInput(e.target.value)}
              placeholder={t('reconcileActualBalancePlaceholder')}
              className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-10 text-lg font-extrabold tabular-nums text-slate-900 shadow-sm focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base font-bold text-slate-400"
            >
              €
            </span>
          </div>
        </div>

        {/* Diagnostic en temps réel */}
        {gap !== null && (
          <div
            role="status"
            aria-live="polite"
            data-testid="reconcile-gap-banner"
            className={`rounded-2xl border p-3.5 ${
              gap === 0
                ? 'border-emerald-200 bg-emerald-50/90 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                : gap < 0
                  ? 'border-red-200 bg-red-50/90 text-red-900 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-100'
                  : 'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {gap === 0 ? (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    gap < 0
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold">
                    {gap === 0
                      ? t('reconcileAlignedTitle')
                      : gap < 0
                        ? t('reconcileGapNegativeTitle')
                        : t('reconcileGapPositiveTitle')}
                  </p>
                  <span className="shrink-0 text-sm font-extrabold tabular-nums">
                    {gap > 0 ? `+${formatCurrency(gap)}` : formatCurrency(gap)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] opacity-90">
                  {gap === 0
                    ? t('reconcileAlignedDesc')
                    : gap < 0
                      ? t('reconcileGapNegativeDesc', { amount: formatCurrency(Math.abs(gap)) })
                      : t('reconcileGapPositiveDesc', { amount: formatCurrency(Math.abs(gap)) })}
                </p>
              </div>
            </div>

            {/* Raccourci : saisir la dépense oubliée pré-remplie */}
            {gap < 0 && !isPeriodClosed && onQuickAddExpense && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onClose();
                  onQuickAddExpense(Math.abs(gap));
                }}
                className="mt-3 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-700 active:scale-[0.99]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t('reconcileAddMissingExpenseCta', { amount: formatCurrency(Math.abs(gap)) })}
                </span>
              </button>
            )}

            {/* Mise à jour directe du solde du compte courant */}
            {budgetId && !isPeriodClosed && actualBalance !== null && (
              <div className="mt-2.5 space-y-1.5">
                <button
                  type="button"
                  disabled={isSavingBalance}
                  onClick={() => void handleSaveBankBalance()}
                  className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-violet-600 dark:hover:text-violet-300"
                >
                  <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isSavingBalance
                      ? t('reconcileSavingBalance')
                      : t('reconcileSaveBalanceCta', { amount: formatCurrency(actualBalance) })}
                  </span>
                </button>
                {saveBalanceError && (
                  <p className="text-[11px] font-medium text-red-600 dark:text-red-400">
                    {saveBalanceError}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Pistes probables (correspondances exactes) */}
        {matches.length > 0 && (
          <section aria-label={t('reconcileMatchesTitle')} className="space-y-2">
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('reconcileMatchesTitle')}</span>
            </div>
            <div className="space-y-2">
              {matches.map((match, idx) => {
                const isCheckable =
                  match.kind === 'unpaid_fixed_charge' ||
                  match.kind === 'unpaid_income' ||
                  match.kind === 'unpaid_pair';
                const ids = match.items.map((item) => item.id);
                const isBusy = ids.some((id) => busyIds[id]);
                const title = match.items.map((item) => item.label).join(' + ');

                return (
                  <div
                    key={`${match.kind}-${ids.join('-')}-${idx}`}
                    data-testid="reconcile-match-card"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3 dark:border-violet-800/70 dark:bg-violet-950/30"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                        {match.items[0]?.icon ? `${match.items[0].icon} ` : ''}
                        {title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {match.kind === 'recent_transaction'
                          ? t('reconcileMatchRecentTxHint')
                          : t('reconcileMatchUnpaidHint')}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-xs font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(match.totalAmount)}
                      </span>
                      {isCheckable && !isPeriodClosed && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleCheckOff(ids)}
                          className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t('reconcileCheckOffCta')}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Liste des revenus et charges fixes non pointés */}
        <section aria-label={t('reconcileUnpaidTitle')} className="space-y-2">
          <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('reconcileUnpaidTitle')} ({unpaidEnvelopes.length})
          </h3>

          {unpaidEnvelopes.length === 0 ? (
            <p className="rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
              {t('reconcileNoUnpaidItems')}
            </p>
          ) : (
            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-0.5">
              {unpaidEnvelopes.map((env) => {
                const isBusy = Boolean(busyIds[env.id]);
                const isIncome = env.pillar === 'income';
                return (
                  <div
                    key={env.id}
                    className="flex items-center justify-between gap-2.5 rounded-2xl border border-slate-100 bg-white px-3 py-2 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm dark:bg-slate-800"
                        aria-hidden="true"
                      >
                        {env.icon || (isIncome ? '💵' : '📄')}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                          {env.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isIncome ? t('reconcilePillarIncome') : t('reconcilePillarFixed')}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`text-xs font-extrabold tabular-nums ${
                          isIncome
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {isIncome ? '+' : '-'}
                        {formatCurrency(env.allocatedAmount)}
                      </span>
                      {!isPeriodClosed && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleCheckOff([env.id])}
                          aria-label={t('reconcileCheckOffAria', { name: env.name })}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-400"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </BottomSheet>
  );
}
