import { useMemo } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Skeleton } from '../../components/ui/Skeleton';
import { getIntlLocale, translate, useTranslation } from '../../i18n';
import type { BudgetActivityItem } from '../../services/activity.service';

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

  const grouped = useMemo(() => {
    const map = new Map<GroupKey, BudgetActivityItem[]>();
    const order: GroupKey[] = [
      'activityGroupToday',
      'activityGroupYesterday',
      'activityGroupThisWeek',
      'activityGroupOlder'
    ];
    for (const item of items) {
      const key = getGroupKey(item.createdAt);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return order
      .map((key) => ({ key, label: t(key), items: map.get(key) ?? [] }))
      .filter((group) => group.items.length > 0);
  }, [items, t]);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('activityFeedTitle')}>
      <div className="space-y-4 pb-2">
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
          <div className="max-h-[60vh] space-y-4 overflow-y-auto pr-1">
            {grouped.map((group) => (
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
