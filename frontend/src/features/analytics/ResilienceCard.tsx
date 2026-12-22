import { useQuery } from '@tanstack/react-query';
import { ShieldCheck, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from '../../i18n';
import { fetchResilienceMetrics, type RunwayTier } from '../../services/analytics.service';
import { formatCurrency } from '../../utils/format';

export interface ResilienceCardProps {
  budgetId: string | null | undefined;
  periodId: string | null | undefined;
}

const TIER_STYLES: Record<RunwayTier, { badge: string; labelFr: string; labelEn: string }> = {
  critical: {
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    labelFr: 'Critique',
    labelEn: 'Critical'
  },
  fragile: {
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    labelFr: 'Fragile',
    labelEn: 'Fragile'
  },
  solid: {
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    labelFr: 'Correct',
    labelEn: 'Solid'
  },
  serene: {
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    labelFr: 'Serein',
    labelEn: 'Serene'
  }
};

/**
 * Carte compacte « Résilience (Runway) & Capacité d'achat ».
 */
export function ResilienceCard({ budgetId, periodId }: ResilienceCardProps) {
  const { language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const [amountInput, setAmountInput] = useState('');
  const [debouncedInput, setDebouncedInput] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedInput(amountInput), 250);
    return () => window.clearTimeout(timer);
  }, [amountInput]);

  const parsed = Number(debouncedInput.replace(',', '.').trim());
  const checkAmount = Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;

  const { data } = useQuery({
    queryKey: ['resilience-metrics', budgetId, periodId, checkAmount ?? null],
    queryFn: () => fetchResilienceMetrics(budgetId!, periodId!, checkAmount),
    enabled: Boolean(budgetId && periodId),
    staleTime: 60_000,
    placeholderData: (prev) => prev,
    retry: false
  });

  if (!data) return null;

  const { runway, safePurchase } = data;
  const tierMeta = TIER_STYLES[runway.tier];
  const pct = Math.min(100, Math.round((runway.runwayMonths / 6) * 100));

  const verdictStyle =
    safePurchase.verdict === 'ok'
      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300'
      : safePurchase.verdict === 'tight'
        ? 'border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300'
        : 'border-rose-200 bg-rose-50/70 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300';

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
      {/* Runway */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-eparnio-violet" />
            <span>{isEn ? 'Emergency runway' : 'Mois de survie (Runway)'}</span>
          </p>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tierMeta.badge}`}>
            {isEn ? tierMeta.labelEn : tierMeta.labelFr}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <span className="privacy-amount text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
            {runway.runwayMonths.toFixed(1)} {isEn ? 'months' : 'mois'}
          </span>
          {runway.nextTargetMonths !== null && runway.amountToNextTarget > 0 && (
            <span className="privacy-amount text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              {isEn
                ? `+${formatCurrency(runway.amountToNextTarget)} for ${runway.nextTargetMonths} mo`
                : `+${formatCurrency(runway.amountToNextTarget)} pour ${runway.nextTargetMonths} mois`}
            </span>
          )}
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-eparnio-violet transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Capacité d'achat */}
      <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-eparnio-blue" />
          <span>{isEn ? 'Can I afford this?' : 'Tester un achat avant fin de cycle'}</span>
        </label>
        <input
          type="text"
          inputMode="decimal"
          value={amountInput}
          onChange={(e) => setAmountInput(e.target.value)}
          placeholder={isEn ? 'Amount (€), e.g. 120' : 'Montant (€), ex. 120'}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs tabular-nums text-slate-900 placeholder:text-slate-400 focus:border-eparnio-blue focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        <div className={`rounded-xl border px-3 py-2 text-xs ${verdictStyle}`}>
          <p className="font-medium">{safePurchase.reason}</p>
        </div>
      </div>
    </div>
  );
}
