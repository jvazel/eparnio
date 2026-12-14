import { useMemo } from 'react';
import { Card } from '../../../components/ui/Card';
import { CheckableListCard } from '../../../components/ui/CheckableListCard';
import type { EnvelopeItem } from '../../../types/budget.types';
import { formatCurrency, formatFullDate, toDateInputValue } from '../../../utils/format';

export interface FixedChargesScheduleViewProps {
  sortedItems: EnvelopeItem[];
  searchQuery: string;
  paidCount: number;
  includePaidInSchedule: boolean;
  onToggleIncludePaid: () => void;
  onShowPaid: () => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
}

export function FixedChargesScheduleView({
  sortedItems,
  searchQuery,
  paidCount,
  includePaidInSchedule,
  onToggleIncludePaid,
  onShowPaid,
  onEditFixedCharge,
  onTogglePaid
}: FixedChargesScheduleViewProps) {
  const scheduleGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const candidates = sortedItems
      .filter((item) => {
        if (!includePaidInSchedule && item.isPaid) return false;
        if (query && !item.name.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => {
        const diff = new Date(a.date).getTime() - new Date(b.date).getTime();
        return diff !== 0 ? diff : a.order - b.order;
      });

    const grouped = new Map<string, { dateKey: string; items: EnvelopeItem[]; subtotal: number }>();
    for (const item of candidates) {
      const dateKey = toDateInputValue(item.date);
      const existing = grouped.get(dateKey);
      if (existing) {
        existing.items.push(item);
        existing.subtotal = Math.round((existing.subtotal + item.allocatedAmount) * 100) / 100;
      } else {
        grouped.set(dateKey, {
          dateKey,
          items: [item],
          subtotal: Math.round(item.allocatedAmount * 100) / 100
        });
      }
    }

    return Array.from(grouped.values());
  }, [includePaidInSchedule, searchQuery, sortedItems]);

  const scheduleTotal = useMemo(
    () =>
      Math.round(
        scheduleGroups.reduce((acc, group) => acc + group.subtotal, 0) * 100
      ) / 100,
    [scheduleGroups]
  );

  const scheduleItemsCount = useMemo(
    () => scheduleGroups.reduce((acc, group) => acc + group.items.length, 0),
    [scheduleGroups]
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {includePaidInSchedule ? 'Toutes les échéances' : 'Prélèvements à venir'} ({scheduleItemsCount})
          </p>
          <p className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(scheduleTotal)}
          </p>
        </div>
        {paidCount > 0 && (
          <button
            type="button"
            aria-pressed={includePaidInSchedule}
            onClick={onToggleIncludePaid}
            className={`inline-flex min-h-11 items-center rounded-xl border px-3 text-xs font-semibold transition-colors ${
              includePaidInSchedule
                ? 'border-violet-600 bg-violet-50 text-violet-700 dark:border-violet-500 dark:bg-violet-950/60 dark:text-violet-300'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            Inclure payées ({paidCount})
          </button>
        )}
      </div>

      {scheduleGroups.length === 0 ? (
        <Card className="space-y-2.5 text-center">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Aucun prélèvement à venir sur ce cycle.
          </p>
          {paidCount > 0 && !includePaidInSchedule ? (
            <button
              type="button"
              onClick={onShowPaid}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-50 px-4 text-xs font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/60"
            >
              Afficher les charges déjà payées ({paidCount})
            </button>
          ) : null}
        </Card>
      ) : (
        <div className="space-y-4">
          {scheduleGroups.map((group) => (
            <div key={group.dateKey} className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-violet-600 dark:bg-violet-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {formatFullDate(`${group.dateKey}T12:00:00.000Z`)}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    ({group.items.length}{' '}
                    {group.items.length > 1 ? 'prélèvements' : 'prélèvement'})
                  </span>
                </div>
                <span className="text-xs font-bold tabular-nums text-slate-800 dark:text-slate-100">
                  {formatCurrency(group.subtotal)}
                </span>
              </div>

              <div className="space-y-2 border-l-2 border-violet-200 pl-3 dark:border-violet-800/70">
                {group.items.map((item) => (
                  <CheckableListCard
                    key={item.id}
                    item={item}
                    isManageMode={false}
                    onEdit={onEditFixedCharge}
                    onTogglePaid={onTogglePaid}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
