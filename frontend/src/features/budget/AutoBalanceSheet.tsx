import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { useTranslation } from '../../i18n';
import {
  applyAutoBalance,
  fetchAutoBalanceSuggestion,
  type AutoBalanceTarget,
} from '../../services/autoBalance.service';

interface AutoBalanceSheetProps {
  isOpen: boolean;
  onClose: () => void;
  periodId: string;
}

export function AutoBalanceSheet({
  isOpen,
  onClose,
  periodId,
}: AutoBalanceSheetProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);

  const { data: suggestion, isLoading } = useQuery({
    queryKey: ['auto-balance-suggestion', periodId],
    queryFn: () => fetchAutoBalanceSuggestion(periodId),
    enabled: isOpen && Boolean(periodId),
  });

  const applyMutation = useMutation({
    mutationFn: (target: AutoBalanceTarget) =>
      applyAutoBalance(periodId, target.envelopeId, target.suggestedDelta),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['auto-balance-suggestion', periodId] }),
      ]);
      onClose();
    },
  });

  const allTargets: AutoBalanceTarget[] = suggestion
    ? [
        ...(suggestion.recommended ? [suggestion.recommended] : []),
        ...suggestion.alternatives,
      ]
    : [];

  const activeTarget =
    allTargets.find((t) => t.envelopeId === selectedTargetId) ??
    suggestion?.recommended ??
    null;

  const canApply = !isLoading && Boolean(suggestion && !suggestion.isBalanced && activeTarget);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('autoBalanceTitle')}
      footer={
        canApply && activeTarget ? (
          <button
            type="button"
            disabled={applyMutation.isPending}
            onClick={() => applyMutation.mutate(activeTarget)}
            className="w-full py-3.5 rounded-2xl bg-eparnio-blue disabled:opacity-50 text-white font-semibold text-sm shadow-sm"
          >
            {applyMutation.isPending ? t('autoBalanceApplying') : t('autoBalanceConfirmButton')}
          </button>
        ) : undefined
      }
    >
      <div className="space-y-4">
        {isLoading ? (
          <p className="text-sm text-center text-slate-500 py-4">
            {t('autoBalanceCalculating')}
          </p>
        ) : !suggestion || suggestion.isBalanced || !activeTarget ? (
          <p className="text-sm text-center text-emerald-600 dark:text-emerald-400 py-4 font-semibold">
            {t('autoBalanceAlreadyBalanced')}
          </p>
        ) : (
          <>
            <div className="p-3.5 rounded-2xl bg-violet-50 dark:bg-violet-900/30 space-y-1">
              <p className="text-xs text-violet-700 dark:text-violet-300">
                {t('autoBalanceCurrentGap')}{' '}
                <strong className="tabular-nums">
                  {suggestion.remainingToAllocate.toFixed(2)} €
                </strong>
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {activeTarget.suggestedDelta > 0
                  ? t('autoBalanceAddDelta', {
                      amount: activeTarget.suggestedDelta.toFixed(2),
                      icon: activeTarget.icon,
                      name: activeTarget.name,
                    })
                  : t('autoBalanceReduceDelta', {
                      icon: activeTarget.icon,
                      name: activeTarget.name,
                      amount: Math.abs(activeTarget.suggestedDelta).toFixed(2),
                    })}
              </p>
            </div>

            {allTargets.length > 1 && (
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('autoBalanceChooseOtherTarget')}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {allTargets.map((target) => (
                    <button
                      key={target.envelopeId}
                      type="button"
                      onClick={() => setSelectedTargetId(target.envelopeId)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        target.envelopeId === activeTarget.envelopeId
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {target.icon} {target.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </BottomSheet>
  );
}
