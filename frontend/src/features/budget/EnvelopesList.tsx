import { Plus } from 'lucide-react';
import { useMemo } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { PastelEnvelopeCard } from '../../components/ui/PastelEnvelopeCard';
import { RingGauge } from '../../components/ui/RingGauge';
import { useTranslation } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { sortEnvelopesByOrder } from './SectionManageHeader';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export interface EnvelopeQuickPreset {
  name: string;
  icon: string;
  color: string;
}

const ENVELOPE_EMPTY_PRESETS: readonly EnvelopeQuickPreset[] = [
  { name: 'Courses', icon: '🛒', color: '#3B82F6' },
  { name: 'Sorties', icon: '🍽️', color: '#EC4899' },
  { name: 'Transports', icon: '🚗', color: '#6366F1' },
  { name: 'Loisirs', icon: '🎉', color: '#F59E0B' },
  { name: 'Santé', icon: '🩺', color: '#10B981' }
];

export interface EnvelopesListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddEnvelope: () => void;
  onAddEnvelopePreset?: (preset: EnvelopeQuickPreset) => void;
  onSelectEnvelope: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Enveloppes » (Dépenses variables) :
 * Jauge circulaire « Reste dans les enveloppes » + grille 2 colonnes de tuiles pastel Finzee.
 */
export function EnvelopesList({
  items,
  summary,
  onAddEnvelope,
  onAddEnvelopePreset,
  onSelectEnvelope,
  onCoverOverspend,
  zeroBasedActions
}: EnvelopesListProps) {
  const { t } = useTranslation('envelopes');
  const sortedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);
  const totalRollover = useMemo(
    () => sortedItems.reduce((acc, item) => acc + (item.rolloverAmount ?? 0), 0),
    [sortedItems]
  );
  const totalAvailable =
    Math.round((summary.plannedEnvelopes + totalRollover) * 100) / 100;
  const remainingInEnvelopes =
    Math.round((totalAvailable - summary.spentVariables) * 100) / 100;

  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-3 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-500">{t('allocatedLabel')}</span>
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(summary.plannedEnvelopes)}
            </span>
          </div>
          <div>
            <span className="text-slate-500">{t('spentLabel')}</span>
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(summary.spentVariables)}
            </span>
          </div>
        </div>

        <RingGauge
          value={remainingInEnvelopes}
          max={Math.max(summary.plannedEnvelopes, Math.abs(remainingInEnvelopes), 1)}
          label={t('remainingInEnvelopes')}
        />
      </Card>

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={t('title')} className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">{t('title')}</h2>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600">
              {sortedItems.length}
            </span>
          </div>
        </div>

        {sortedItems.length === 0 ? (
          <Card className="text-center">
            <EmptyStateIllustration variant="envelopes" className="mx-auto mb-2 h-24 w-28" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {t('emptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{t('emptySubtitle')}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {ENVELOPE_EMPTY_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() =>
                    onAddEnvelopePreset ? onAddEnvelopePreset(preset) : onAddEnvelope()
                  }
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:bg-violet-950/50"
                >
                  <span aria-hidden="true">{preset.icon}</span>
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-4">
              <Button type="button" variant="primary" onClick={onAddEnvelope}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('createFirstCta')}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {sortedItems.map((envelope) => (
              <PastelEnvelopeCard
                key={envelope.id}
                envelope={envelope}
                onSelect={onSelectEnvelope}
                onCoverOverspend={onCoverOverspend}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
