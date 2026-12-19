import { RefreshCw } from 'lucide-react';
import type { ReactNode } from 'react';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import { useTranslation } from '../../i18n';
import type { NavBadgesMap } from '../../utils/navBadges';
import { PillarInfoPopover } from '../ui/PillarInfoPopover';
import { BottomNav, type TabId } from './BottomNav';
import { PeriodSelector } from './PeriodSelector';
import {
  QuickAddButton,
  type QuickAddMenuAction,
  type QuickAddRadialAction
} from './QuickAddButton';
import { TopHeader } from './TopHeader';

export interface MobileShellProps {
  firstName: string;
  avatarEmoji?: string;
  activeBudgetName?: string;
  periodLabel: string;
  periodYear?: number;
  periodMonth?: number;
  isPeriodClosed?: boolean;
  isPeriodLoading?: boolean;
  activeTab: TabId;
  sectionTitle: string;
  sectionDescription: string;
  onTabChange: (tab: TabId) => void;
  onPreviousPeriod: () => void;
  onNextPeriod: () => void;
  onSelectPeriod?: (year: number, month: number) => void;
  onQuickAdd?: () => void;
  quickAddLabel?: string;
  fabMenuActions?: QuickAddMenuAction[];
  fabRadialActions?: QuickAddRadialAction[];
  onProfileClick?: () => void;
  onSearchClick?: () => void;
  isPrivacyMode?: boolean;
  onTogglePrivacyMode?: () => void;
  onActivityClick?: () => void;
  hasUnreadActivity?: boolean;
  onBudgetSwitcherClick?: () => void;
  navBadges?: NavBadgesMap;
  onRefresh?: () => Promise<void> | void;
  children: ReactNode;
}

/**
 * Gabarit Mobile-First centré (`max-w-md`) unifiant TopHeader, PeriodSelector, BottomNav et FAB (+).
 */
export function MobileShell({
  firstName,
  avatarEmoji,
  activeBudgetName,
  periodLabel,
  periodYear,
  periodMonth,
  isPeriodClosed = false,
  isPeriodLoading = false,
  activeTab,
  sectionTitle,
  sectionDescription,
  onTabChange,
  onPreviousPeriod,
  onNextPeriod,
  onSelectPeriod,
  onQuickAdd,
  quickAddLabel,
  fabMenuActions,
  fabRadialActions,
  onProfileClick,
  onSearchClick,
  isPrivacyMode,
  onTogglePrivacyMode,
  onActivityClick,
  hasUnreadActivity,
  onBudgetSwitcherClick,
  navBadges,
  onRefresh,
  children
}: MobileShellProps) {
  const { t } = useTranslation('common');
  const showFab = Boolean(onQuickAdd);
  const { pullDistance, isPulling, isRefreshing, isReadyToRefresh, handlers } = usePullToRefresh({
    onRefresh
  });

  return (
    <div
      {...handlers}
      className="relative mx-auto min-h-dvh w-full max-w-md overscroll-y-contain bg-eparnio-bg pb-28 shadow-xl dark:bg-slate-950"
    >
      {isPulling || isRefreshing ? (
        <div
          role="status"
          aria-live="polite"
          style={{ height: `${Math.round(pullDistance)}px` }}
          className="flex items-center justify-center overflow-hidden transition-[height] duration-150"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-eparnio-violet shadow-card dark:bg-slate-800 dark:text-violet-300">
            <RefreshCw
              className={`h-3.5 w-3.5 transition-transform ${isRefreshing ? 'animate-spin' : ''}`}
              style={
                !isRefreshing
                  ? { transform: `rotate(${Math.min(Math.round(pullDistance * 3), 240)}deg)` }
                  : undefined
              }
              aria-hidden="true"
            />
            <span>
              {isRefreshing
                ? t('pwa.refreshing')
                : isReadyToRefresh
                  ? t('pwa.releaseToRefresh')
                  : t('pwa.pullToRefresh')}
            </span>
          </div>
        </div>
      ) : null}
      <TopHeader
        firstName={firstName}
        avatarEmoji={avatarEmoji}
        activeBudgetName={activeBudgetName}
        onProfileClick={onProfileClick}
        onSearchClick={onSearchClick}
        isPrivacyMode={isPrivacyMode}
        onTogglePrivacyMode={onTogglePrivacyMode}
        onActivityClick={onActivityClick}
        hasUnreadActivity={hasUnreadActivity}
        onBudgetSwitcherClick={onBudgetSwitcherClick}
      />

      <div className="relative flex items-center justify-center">
        <PeriodSelector
          label={periodLabel}
          selectedYear={periodYear}
          selectedMonth={periodMonth}
          isClosed={isPeriodClosed}
          isLoading={isPeriodLoading}
          onPrevious={onPreviousPeriod}
          onNext={onNextPeriod}
          onSelectPeriod={onSelectPeriod}
        />

        {activeTab !== 'budget' ? (
          <div className="absolute right-2">
            <PillarInfoPopover title={sectionTitle} description={sectionDescription} compact />
          </div>
        ) : null}
      </div>

      <main key={activeTab} className="animate-eparnio-fade-in px-4 py-2">
        {children}
      </main>

      <BottomNav
        activeTab={activeTab}
        onChange={onTabChange}
        badges={navBadges}
        actionSlot={
          showFab ? (
            <QuickAddButton
              variant="docked"
              visible={showFab}
              onClick={() => onQuickAdd?.()}
              ariaLabel={quickAddLabel ?? `Ajouter dans ${sectionTitle}`}
              menuActions={fabMenuActions}
              radialActions={fabRadialActions}
            />
          ) : undefined
        }
      />
    </div>
  );
}
