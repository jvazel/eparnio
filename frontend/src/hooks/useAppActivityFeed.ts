import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { listBudgetActivity, type BudgetActivityItem } from '../services/activity.service';
import type { BudgetSpace } from '../types/budget.types';

interface UseAppActivityFeedOptions {
  canLoadApp: boolean;
  activeBudget: BudgetSpace | null;
  userId?: string;
}

export function useAppActivityFeed({
  canLoadApp,
  activeBudget,
  userId
}: UseAppActivityFeedOptions) {
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [extraActivityItems, setExtraActivityItems] = useState<BudgetActivityItem[]>([]);
  const [activityCursor, setActivityCursor] = useState<string | null>(null);
  const [activityHasMore, setActivityHasMore] = useState(false);
  const [isLoadingMoreActivity, setIsLoadingMoreActivity] = useState(false);
  const [activitySeenTick, setActivitySeenTick] = useState(0);

  const isSharedBudgetActive = Boolean(canLoadApp && activeBudget?.type === 'shared');

  const activityQuery = useQuery({
    queryKey: ['budget-activity', activeBudget?.id],
    queryFn: ({ signal }) => listBudgetActivity(activeBudget!.id, { limit: 25 }, signal),
    enabled: isSharedBudgetActive,
    staleTime: 30_000
  });

  const combinedActivityItems = useMemo(() => {
    const base = activityQuery.data?.items ?? [];
    if (extraActivityItems.length === 0) return base;
    const seen = new Set(base.map((item) => item.id));
    return [...base, ...extraActivityItems.filter((item) => !seen.has(item.id))];
  }, [activityQuery.data?.items, extraActivityItems]);

  const effectiveActivityHasMore =
    extraActivityItems.length > 0 ? activityHasMore : Boolean(activityQuery.data?.hasMore);
  const effectiveActivityCursor =
    extraActivityItems.length > 0 ? activityCursor : (activityQuery.data?.nextCursor ?? null);

  const hasUnreadActivity = useMemo(() => {
    void activitySeenTick;
    if (!isSharedBudgetActive || !activeBudget || !userId) return false;
    const seenKey = `eparnio_activity_seen_${activeBudget.id}`;
    const lastSeenRaw = localStorage.getItem(seenKey);
    const lastSeenTs = lastSeenRaw ? new Date(lastSeenRaw).getTime() : 0;
    return combinedActivityItems.some(
      (item) =>
        item.actorUserId !== userId && new Date(item.createdAt).getTime() > lastSeenTs
    );
  }, [isSharedBudgetActive, activeBudget, userId, combinedActivityItems, activitySeenTick]);

  const handleOpenActivity = () => {
    if (activeBudget) {
      localStorage.setItem(`eparnio_activity_seen_${activeBudget.id}`, new Date().toISOString());
      setActivitySeenTick((t) => t + 1);
    }
    setExtraActivityItems([]);
    setActivityCursor(null);
    setIsActivityOpen(true);
    void activityQuery.refetch();
  };

  const handleLoadMoreActivity = async () => {
    if (!activeBudget || !effectiveActivityCursor || isLoadingMoreActivity) return;
    setIsLoadingMoreActivity(true);
    try {
      const next = await listBudgetActivity(activeBudget.id, {
        limit: 25,
        before: effectiveActivityCursor
      });
      setExtraActivityItems((prev) => [...prev, ...next.items]);
      setActivityHasMore(next.hasMore);
      setActivityCursor(next.nextCursor);
    } finally {
      setIsLoadingMoreActivity(false);
    }
  };

  return {
    isActivityOpen,
    setIsActivityOpen,
    isSharedBudgetActive,
    activityQuery,
    combinedActivityItems,
    effectiveActivityHasMore,
    isLoadingMoreActivity,
    hasUnreadActivity,
    handleOpenActivity,
    handleLoadMoreActivity
  };
}
