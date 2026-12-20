import { Zap } from 'lucide-react';

export interface PayeeRuleTestMatch {
  resolvedEnvelopeName?: string | null;
  renameLabel?: string | null;
  autoExcludeFromImport?: boolean;
  matchedRule: {
    targetEnvelopeName?: string | null;
  };
}

interface PayeeRuleTesterProps {
  isEn: boolean;
  t: (key: string) => string;
  testLabel: string;
  testAmountInput: string;
  parsedTestAmount: number | undefined;
  testResult: PayeeRuleTestMatch | null;
  findEnvelopeIcon: (name?: string) => string;
  onTestLabelChange: (value: string) => void;
  onTestAmountChange: (value: string) => void;
}

/**
 * Testeur en direct (libellé + montant) pour prévisualiser la règle d'auto-catégorisation appliquée.
 */
export function PayeeRuleTester({
  isEn,
  t,
  testLabel,
  testAmountInput,
  parsedTestAmount,
  testResult,
  findEnvelopeIcon,
  onTestLabelChange,
  onTestAmountChange,
}: PayeeRuleTesterProps) {
  return (
    <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        <Zap className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
        {t('payeeRulesTesterTitle')}
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          value={testLabel}
          onChange={(e) => onTestLabelChange(e.target.value)}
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
          onChange={(e) => onTestAmountChange(e.target.value)}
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
  );
}
