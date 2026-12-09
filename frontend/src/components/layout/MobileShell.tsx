import type { ReactNode } from 'react';
import { PillarInfoPopover } from '../ui/PillarInfoPopover';
import { BottomNav, type TabId } from './BottomNav';
import { PeriodSelector } from './PeriodSelector';
import { QuickAddButton, type QuickAddMenuAction } from './QuickAddButton';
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
  onProfileClick?: () => void;
  onSearchClick?: () => void;
  isPrivacyMode?: boolean;
  onTogglePrivacyMode?: () => void;
  onActivityClick?: () => void;
  hasUnreadActivity?: boolean;
  onBudgetSwitcherClick?: () => void;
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
  onProfileClick,
  onSearchClick,
  isPrivacyMode,
  onTogglePrivacyMode,
  onActivityClick,
  hasUnreadActivity,
  onBudgetSwitcherClick,
  children
}: MobileShellProps) {
  const showFab = activeTab !== 'budget' && Boolean(onQuickAdd);

  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-md bg-eparnio-bg pb-28 shadow-xl dark:bg-slate-950">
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
        <div className="px-4 pb-1 pt-0.5">
          <PillarInfoPopover title={sectionTitle} description={sectionDescription} />
        </div>
      ) : null}

      <main key={activeTab} className="animate-eparnio-fade-in px-4 py-2">
        {children}
      </main>

      <QuickAddButton
        visible={showFab}
        onClick={() => onQuickAdd?.()}
        ariaLabel={quickAddLabel ?? `Ajouter dans ${sectionTitle}`}
        menuActions={fabMenuActions}
      />

      <BottomNav activeTab={activeTab} onChange={onTabChange} />
    </div>
  );
}
