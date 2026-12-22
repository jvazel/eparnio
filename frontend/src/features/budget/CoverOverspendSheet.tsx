import { QueryClient, QueryClientContext, useQuery } from '@tanstack/react-query';
import { useContext, useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import { fetchEnvelopeRebalanceSuggestion } from '../../services/envelope.service';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';
import { computeRebalancePlan } from '../../utils/rebalanceSuggestions';

const FALLBACK_QUERY_CLIENT = new QueryClient();

export interface CoverOverspendSheetProps {
  isOpen: boolean;
  onClose: () => void;
  targetEnvelope: EnvelopeItem | null;
  allEnvelopes: EnvelopeItem[];
  onConfirmTransfer: (
    transfers: Array<{ sourceEnvelopeId: string; amount: number }>
  ) => Promise<void>;
  onCoverFromSavings?: (envelope: EnvelopeItem, deficit: number) => void;
  isSubmitting?: boolean;
}

/**
 * Tiroir Mobile-First « Combler un dépassement » (Roll with the Punches) :
 * suggère automatiquement les enveloppes excédentaires (priorité Imprévus/Tampon)
 * et permet d'équilibrer le déficit en 1 tap ou en choisissant manuellement une autre source.
 */
export function CoverOverspendSheet({
  isOpen,
  onClose,
  targetEnvelope,
  allEnvelopes,
  onConfirmTransfer,
  onCoverFromSavings,
  isSubmitting = false
}: CoverOverspendSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const { t: tCommon } = useTranslation('common');
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const queryClient = useContext(QueryClientContext);

  const serverSuggestionQuery = useQuery(
    {
      queryKey: ['envelope-rebalance-suggestion', targetEnvelope?.budgetPeriodId, targetEnvelope?.id],
      queryFn: () =>
        fetchEnvelopeRebalanceSuggestion(
          targetEnvelope!.budgetPeriodId,
          targetEnvelope!.id
        ),
      enabled:
        Boolean(queryClient) &&
        isOpen &&
        Boolean(targetEnvelope?.budgetPeriodId) &&
        Boolean(targetEnvelope?.id),
      staleTime: 30_000
    },
    queryClient ?? FALLBACK_QUERY_CLIENT
  );

  const plan = useMemo(() => {
    if (!targetEnvelope) return null;
    return computeRebalancePlan(targetEnvelope, allEnvelopes);
  }, [targetEnvelope, allEnvelopes]);

  const serverSteps = serverSuggestionQuery.data?.suggestions ?? null;
  const recommendedSteps = useMemo(() => {
    if (!plan) return [];
    if (serverSteps && serverSteps.length > 0) {
      return serverSteps
        .map((s) => {
          const env = allEnvelopes.find((e) => e.id === s.sourceEnvelopeId);
          if (!env) return null;
          return {
            envelope: env,
            amount: s.amount,
            remainingAfter: Math.max(0, s.remainingAvailable - s.amount),
            tier: s.tier,
            reason: s.reason
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
    }
    return plan.recommendedSteps.map((step) => ({
      ...step,
      tier: 'safe' as const,
      reason: undefined
    }));
  }, [serverSteps, allEnvelopes, plan]);

  if (!targetEnvelope || !plan) {
    return null;
  }

  const manualCandidate = selectedSourceId
    ? plan.candidates.find((c) => c.envelope.id === selectedSourceId) ?? null
    : null;

  const activeTransfers = manualCandidate
    ? [
        {
          sourceEnvelopeId: manualCandidate.envelope.id,
          amount: Math.min(manualCandidate.available, plan.deficit)
        }
      ]
    : recommendedSteps.map((step) => ({
        sourceEnvelopeId: step.envelope.id,
        amount: step.amount
      }));

  const activeTotal = activeTransfers.reduce((sum, item) => sum + item.amount, 0);
  const remainingAfter = Math.round((activeTotal - plan.deficit) * 100) / 100;

  const handleSubmit = async () => {
    if (activeTransfers.length === 0 || isSubmitting) return;
    setErrorMessage(null);
    try {
      triggerHaptic('light');
      await onConfirmTransfer(activeTransfers);
      setSelectedSourceId(null);
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : t('coverTransferError')
      );
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={() => {
        setSelectedSourceId(null);
        setErrorMessage(null);
        onClose();
      }}
      title={t('coverTitle')}
    >
      <div className="space-y-4 pb-2">
        {/* En-tête récapitulatif */}
        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-sm dark:bg-slate-800">
                {targetEnvelope.icon}
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {targetEnvelope.name}
                </p>
                <p className="text-xs text-rose-600 dark:text-rose-400">
                  {t('coverCurrentOverspend', { amount: formatCurrency(plan.deficit) })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('coverAfterTransfer')}
              </p>
              <p
                className={`text-sm font-bold tabular-nums ${
                  remainingAfter >= 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {formatCurrency(remainingAfter)}
              </p>
            </div>
          </div>
        </div>

        {plan.candidates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {t('coverNoSurplusEnvelopes')}
          </div>
        ) : (
          <>
            {/* Plan recommandé en 1 tap */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('coverAutoSuggestion')}
                </p>
                {selectedSourceId && (
                  <button
                    type="button"
                    onClick={() => setSelectedSourceId(null)}
                    className="text-xs font-semibold text-violet-600 dark:text-violet-400"
                  >
                    {t('coverResetSuggestion')}
                  </button>
                )}
              </div>

              <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                {(manualCandidate
                  ? [
                      {
                        envelope: manualCandidate.envelope,
                        amount: Math.min(manualCandidate.available, plan.deficit),
                        remainingAfter: Math.max(0, manualCandidate.available - plan.deficit),
                        tier: 'safe' as const,
                        reason: undefined
                      }
                    ]
                  : recommendedSteps
                ).map((step) => (
                  <div
                    key={step.envelope.id}
                    className="space-y-0.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                        <span>
                          {step.envelope.icon} {step.envelope.name}
                        </span>
                        {step.tier === 'watch' && (
                          <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
                            À surveiller
                          </span>
                        )}
                      </span>
                      <span className="tabular-nums text-slate-600 dark:text-slate-300">
                        -{formatCurrency(step.amount)}{' '}
                        <span className="text-slate-400">
                          {t('coverRemainingParen', { amount: formatCurrency(step.remainingAfter) })}
                        </span>
                      </span>
                    </div>
                    {step.reason && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {step.reason}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Sélection manuelle d'une autre source */}
            {plan.candidates.length > 1 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('coverChooseOtherSource')}
                </p>
                <div className="grid grid-cols-1 gap-2 max-h-44 overflow-y-auto pr-1">
                  {plan.candidates.map((candidate) => {
                    const isSelected = selectedSourceId === candidate.envelope.id;
                    return (
                      <button
                        key={candidate.envelope.id}
                        type="button"
                        onClick={() =>
                          setSelectedSourceId(isSelected ? null : candidate.envelope.id)
                        }
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40'
                            : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{candidate.envelope.icon}</span>
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                            {candidate.envelope.name}
                          </span>
                          {candidate.isBuffer && (
                            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                              {t('coverBufferBadge')}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                          {t('coverAvailableSuffix', { amount: formatCurrency(candidate.available) })}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {errorMessage && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
                {errorMessage}
              </p>
            )}

            {onCoverFromSavings && (
              <button
                type="button"
                onClick={() => onCoverFromSavings(targetEnvelope, plan.deficit)}
                className="w-full rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-2.5 text-center text-xs font-semibold text-eparnio-violet transition-colors hover:bg-violet-100 dark:border-violet-800/70 dark:bg-violet-950/40 dark:text-violet-300"
              >
                {tCommon('envelopeSavingsTransfer.coverFromSavingsCta')}
              </button>
            )}

            <button
              type="button"
              disabled={isSubmitting || activeTotal <= 0}
              onClick={handleSubmit}
              className="w-full rounded-2xl bg-eparnio-blue px-4 py-3.5 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting
                ? t('coverTransferring')
                : t('coverConfirmButton', { amount: formatCurrency(activeTotal) })}
            </button>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
