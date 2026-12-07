import { useMemo, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Skeleton } from '../../components/ui/Skeleton';
import { getIntlLocale, translate, useTranslation } from '../../i18n';
import type { BudgetActivityItem } from '../../services/activity.service';

type ActivityFilterId = 'all' | 'transactions' | 'envelopes' | 'savings';

function matchesActivityFilter(item: BudgetActivityItem, filter: ActivityFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'transactions') {
    return (
      item.actionType === 'transaction_added' ||
      item.actionType === 'transaction_updated' ||
      item.actionType === 'transaction_deleted'
    );
  }
  if (filter === 'envelopes') {
    return (
      item.actionType === 'envelope_created' ||
      item.actionType === 'envelope_updated' ||
      item.actionType === 'envelope_paid_toggled' ||
      item.actionType === 'envelope_rebalanced'
    );
  }
  return item.actionType === 'goal_contributed';
}

export interface ActivityFeedSheetProps {
  isOpen: boolean;
  onClose: () => void;
  items: BudgetActivityItem[];
  isLoading?: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
}

type GroupKey =
  | 'activityGroupToday'
  | 'activityGroupYesterday'
  | 'activityGroupThisWeek'
  | 'activityGroupOlder';

export function formatRelativeTimeFr(isoDate: string, now = new Date()): string {
  const date = new Date(isoDate);
  const diffMs = Math.max(0, now.getTime() - date.getTime());
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return translate('savingsSharedDomain.activityTimeJustNow');
  if (diffMin < 60) {
    return translate('savingsSharedDomain.activityTimeMinutesAgo', { count: diffMin });
  }
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return translate('savingsSharedDomain.activityTimeHoursAgo', { count: diffHours });
  }
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return translate('savingsSharedDomain.activityGroupYesterday');
  if (diffDays < 7) {
    return translate('savingsSharedDomain.activityTimeDaysAgo', { count: diffDays });
  }
  return date.toLocaleDateString(getIntlLocale(), { day: 'numeric', month: 'short' });
}

function getGroupKey(isoDate: string, now = new Date()): GroupKey {
  const date = new Date(isoDate);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;
  const startOfWeek = startOfToday - 6 * 24 * 60 * 60 * 1000;
  const ts = date.getTime();

  if (ts >= startOfToday) return 'activityGroupToday';
  if (ts >= startOfYesterday) return 'activityGroupYesterday';
  if (ts >= startOfWeek) return 'activityGroupThisWeek';
  return 'activityGroupOlder';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

/**
 * Tiroir chronologique du fil d'activité récente en Budget Commun (modes clair & sombre).
 */
export function ActivityFeedSheet({
  isOpen,
  onClose,
  items,
  isLoading = false,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore
}: ActivityFeedSheetProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const [activeFilter, setActiveFilter] = useState<ActivityFilterId>('all');
  const [showOlderGroups, setShowOlderGroups] = useState(false);

  const filteredItems = useMemo(
    () => items.filter((item) => matchesActivityFilter(item, activeFilter)),
    [items, activeFilter]
  );

  const grouped = useMemo(() => {
    const map = new Map<GroupKey, BudgetActivityItem[]>();
    const order: GroupKey[] = [
      'activityGroupToday',
      'activityGroupYesterday',
      'activityGroupThisWeek',
      'activityGroupOlder'
    ];
    for (const item of filteredItems) {
      const key = getGroupKey(item.createdAt);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return order
      .map((key) => ({ key, label: t(key), items: map.get(key) ?? [] }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, t]);

  const shouldCollapseOlder = filteredItems.length > 10 && !showOlderGroups;
  const olderCollapsedCount = shouldCollapseOlder
    ? grouped
        .filter((g) => g.key === 'activityGroupThisWeek' || g.key === 'activityGroupOlder')
        .reduce((sum, g) => sum + g.items.length, 0)
    : 0;
  const visibleGroups = shouldCollapseOlder
    ? grouped.filter((g) => g.key === 'activityGroupToday' || g.key === 'activityGroupYesterday')
    : grouped;

  const filterChips: readonly { id: ActivityFilterId; label: string }[] = [
    { id: 'all', label: 'Tout' },
    { id: 'transactions', label: 'Dépenses' },
    { id: 'envelopes', label: 'Enveloppes' },
    { id: 'savings', label: 'Épargne' }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('activityFeedTitle')}>
      <div className="space-y-3 pb-2">
        {items.length > 0 && (
          <div
            role="group"
            aria-label={translate('common.a11y.filterActivityFeed')}
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filterChips.map((chip) => {
              const isSelected = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(chip.id)}
                  className={`min-h-9 shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}
        {isLoading ? (
          <div className="space-y-2.5 py-2" aria-label={t('activityLoadingAria')}>
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
              >
                <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-3/4" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : grouped.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-2xl">🔔</p>
            <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              {t('activityEmptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t('activityEmptySubtitle')}
            </p>
          </div>
        ) : (
          <div className="max-h-[65dvh] space-y-4 overflow-y-auto pr-1">
            {visibleGroups.map((group) => (
              <div key={group.key} className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.label}
                </p>
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                        {getInitials(item.actorName)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                          <span className="font-bold">{item.actorName}</span> · {item.summary}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                          {formatRelativeTimeFr(item.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {olderCollapsedCount > 0 && (
              <button
                type="button"
                onClick={() => setShowOlderGroups(true)}
                className="w-full rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100/70 dark:border-violet-900/60 dark:bg-violet-950/30 dark:text-violet-300"
              >
                Afficher {olderCollapsedCount} activités plus anciennes
              </button>
            )}

            {hasMore && onLoadMore && (
              <button
                type="button"
                disabled={isLoadingMore}
                onClick={onLoadMore}
                className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {isLoadingMore ? t('activityLoadingMore') : t('activityLoadMore')}
              </button>
            )}
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
