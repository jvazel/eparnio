# Eparnio — Frontend Components

> Export généré automatiquement pour NotebookLM — **37 fichiers**.

## Table des matières

- `frontend/src/components/layout/BottomNav.tsx`
- `frontend/src/components/layout/BudgetSwitcher.tsx`
- `frontend/src/components/layout/MobileShell.tsx`
- `frontend/src/components/layout/PeriodSelector.tsx`
- `frontend/src/components/layout/QuickAddButton.tsx`
- `frontend/src/components/layout/ShareBudgetModal.tsx`
- `frontend/src/components/layout/TopHeader.tsx`
- `frontend/src/components/pwa/OfflineBanner.tsx`
- `frontend/src/components/pwa/OfflineQueueSheet.tsx`
- `frontend/src/components/pwa/PwaDiagnosticsSheet.tsx`
- `frontend/src/components/pwa/PwaInstallBanner.tsx`
- `frontend/src/components/ui/ActionToast.tsx`
- `frontend/src/components/ui/AnimatedAmount.tsx`
- `frontend/src/components/ui/Badge.tsx`
- `frontend/src/components/ui/BottomSheet.tsx`
- `frontend/src/components/ui/Button.tsx`
- `frontend/src/components/ui/Card.tsx`
- `frontend/src/components/ui/CheckableListCard.tsx`
- `frontend/src/components/ui/DonutChart.tsx`
- `frontend/src/components/ui/DropdownSelect.tsx`
- `frontend/src/components/ui/EmptyStateIllustration.tsx`
- `frontend/src/components/ui/ErrorBoundary.tsx`
- `frontend/src/components/ui/ListFilterBar.tsx`
- `frontend/src/components/ui/MicroCoachTip.tsx`
- `frontend/src/components/ui/MilestoneProgressBar.tsx`
- `frontend/src/components/ui/NumericKeypad.tsx`
- `frontend/src/components/ui/PastelEnvelopeCard.tsx`
- `frontend/src/components/ui/PillSelect.tsx`
- `frontend/src/components/ui/PillarInfoPopover.tsx`
- `frontend/src/components/ui/ProgressBar.tsx`
- `frontend/src/components/ui/RealtimeToast.tsx`
- `frontend/src/components/ui/RingGauge.tsx`
- `frontend/src/components/ui/SectionErrorBoundary.tsx`
- `frontend/src/components/ui/Skeleton.tsx`
- `frontend/src/components/ui/StoryDeck.tsx`
- `frontend/src/components/ui/TabSkeleton.tsx`
- `frontend/src/components/ui/TagInput.tsx`

---

## `frontend/src/components/layout/BottomNav.tsx`

```tsx
import { CreditCard, Mail, PieChart, PiggyBank, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import type { NavBadgesMap } from '../../utils/navBadges';

export type TabId = 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';

export interface BottomNavItem {
  id: TabId;
  label: string;
  icon: LucideIcon;
}

export const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { id: 'budget', label: 'Budget', icon: PieChart },
  { id: 'enveloppes', label: 'Enveloppes', icon: Mail },
  { id: 'depenses', label: 'Fixes', icon: CreditCard },
  { id: 'epargne', label: 'Epargne', icon: PiggyBank }
];

export interface BottomNavProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
  badges?: NavBadgesMap;
  actionSlot?: ReactNode;
}

/**
 * Barre de navigation inférieure fixe à 5 onglets (onglet actif en violet #7C3AED)
 * avec bouton d'action rapide stylisé optionnellement intégré.
 */
export function BottomNav({ activeTab, onChange, badges, actionSlot }: BottomNavProps) {
  const { t } = useTranslation('common');

  const renderTabItem = (item: BottomNavItem) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id || (activeTab === 'revenus' && item.id === 'budget');
    const badgeSeverity = badges?.[item.id];
    const tabLabel = t(`nav.${item.id}`);
    const ariaLabel = badgeSeverity
      ? t(
          badgeSeverity === 'danger' ? 'nav.badgeDangerAria' : 'nav.badgeWarningAria',
          { tab: tabLabel }
        )
      : undefined;

    return (
      <li key={item.id} className="min-w-0 flex-1">
        <button
          type="button"
          onClick={() => {
            if (activeTab !== item.id) {
              triggerHaptic('light');
              onChange(item.id);
              return;
            }
            if (typeof window !== 'undefined' && window.scrollY > 16) {
              triggerHaptic('light');
              const prefersReducedMotion =
                typeof window.matchMedia === 'function' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
              });
            }
          }}
          aria-current={isActive ? 'page' : undefined}
          aria-label={ariaLabel}
          className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-[10px] font-medium transition-all active:scale-95 ${
            isActive
              ? 'font-semibold text-eparnio-violet dark:text-violet-400'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <span
            className={`relative inline-flex items-center justify-center rounded-full px-2.5 py-0.5 transition-colors ${
              isActive ? 'bg-violet-50 dark:bg-violet-950/50' : ''
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
            {badgeSeverity ? (
              <span
                aria-hidden="true"
                data-testid={`nav-badge-${item.id}`}
                data-severity={badgeSeverity}
                className={`absolute right-1.5 top-0 h-2 w-2 rounded-full ring-2 ring-white dark:ring-slate-900 ${
                  badgeSeverity === 'danger' ? 'bg-rose-500' : 'bg-amber-500'
                }`}
              />
            ) : null}
          </span>
          <span className="truncate">{tabLabel}</span>
        </button>
      </li>
    );
  };

  const leftItems = BOTTOM_NAV_ITEMS.slice(0, 2);
  const rightItems = BOTTOM_NAV_ITEMS.slice(2);

  return (
    <nav
      aria-label={t('nav.mainAria')}
      className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-slate-100/90 bg-white/85 pb-safe shadow-[0_-4px_20px_-2px_rgba(15,23,42,0.06)] backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/85"
    >
      <ul className="relative z-20 grid grid-cols-5 items-center px-1">
        {leftItems.map(renderTabItem)}
        <li
          aria-hidden={!actionSlot || undefined}
          className="flex min-h-14 items-center justify-center py-1"
        >
          {actionSlot}
        </li>
        {rightItems.map(renderTabItem)}
      </ul>
    </nav>
  );
}

```

---

## `frontend/src/components/layout/BudgetSwitcher.tsx`

```tsx
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Plus,
  Share2,
  UserPlus,
  X
} from 'lucide-react';
import { type TouchEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import type { BudgetSpace } from '../../types/budget.types';
import { ShareBudgetModal, type ShareBudgetModalProps } from './ShareBudgetModal';

export { ShareBudgetModal, type ShareBudgetModalProps };

export interface BudgetSwitcherOverlayProps {
  isOpen: boolean;
  budgets: BudgetSpace[];
  activeBudgetId: string | null;
  onClose: () => void;
  onSelectBudget: (budgetId: string) => void;
  onOpenSettings: (budget: BudgetSpace) => void;
  onCreateNewBudget: () => void;
  onJoinBudget?: () => void;
  onGenerateInvite?: (budgetId: string) => Promise<string | null>;
}

/**
 * Overlay plein écran du sélecteur d'espace Budget (`BudgetSwitcherOverlay`),
 * avec cartes au dégradé violet-rose-turquoise empilées et swipables.
 */
export function BudgetSwitcherOverlay({
  isOpen,
  budgets,
  activeBudgetId,
  onClose,
  onSelectBudget,
  onOpenSettings,
  onCreateNewBudget,
  onJoinBudget,
  onGenerateInvite
}: BudgetSwitcherOverlayProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [shareTarget, setShareTarget] = useState<BudgetSpace | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setShareTarget(null);
      return;
    }
    const activeIndex = budgets.findIndex((budget) => budget.id === activeBudgetId);
    setFocusedIndex(activeIndex >= 0 ? activeIndex : 0);
  }, [isOpen, budgets, activeBudgetId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (shareTarget) {
          setShareTarget(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, shareTarget, onClose]);

  if (!isOpen) return null;

  const currentCard = budgets[focusedIndex] ?? budgets[0];
  const nextCard =
    budgets.length > 1 ? budgets[(focusedIndex + 1) % budgets.length] : undefined;

  const goPrevious = () => {
    if (budgets.length <= 1) return;
    setFocusedIndex((prev) => (prev - 1 + budgets.length) % budgets.length);
  };

  const goNext = () => {
    if (budgets.length <= 1) return;
    setFocusedIndex((prev) => (prev + 1) % budgets.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 40) {
      goPrevious();
    } else if (delta < -40) {
      goNext();
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('switcherDialogAria')}
      className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col justify-between bg-slate-900/65 p-4 backdrop-blur-[2px]"
    >
      <div className="flex items-center justify-end pt-2">
        <button
          type="button"
          onClick={onClose}
          aria-label={t('switcherCloseAria')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg transition-transform active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-3 px-4 text-center">
        <p className="text-sm font-semibold text-white/95 drop-shadow">
          {t('switcherSwipeHint')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onCreateNewBudget}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('switcherNewSpace')}
          </button>
          {onJoinBudget ? (
            <button
              type="button"
              onClick={onJoinBudget}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              {t('switcherJoinSpace')}
            </button>
          ) : null}
        </div>
      </div>

      <div
        className="animate-eparnio-overlay-in space-y-2 pb-4"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {budgets.length > 1 ? (
          <div className="flex items-center justify-between px-1 text-white/90">
            <button
              type="button"
              onClick={goPrevious}
              aria-label={t('switcherPrevAria')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs font-medium tabular-nums">
              {focusedIndex + 1} / {budgets.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label={t('switcherNextAria')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        ) : null}

        {currentCard ? (
          <div className="rounded-3xl bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 p-5 text-white shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-white/90">{t('switcherSpaceLabel')}</p>
                <p className="mt-1 text-xl font-bold">{currentCard.name}</p>
                <p className="mt-1 text-[11px] font-medium text-white/85">
                  {currentCard.type === 'shared'
                    ? t('switcherTypeShared')
                    : t('switcherTypePersonal')}{' '}
                  · {t('switcherCycleDay', { day: currentCard.budgetStartDay })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShareTarget(currentCard)}
                  aria-label={t('shareBudgetAria', { name: currentCard.name })}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm transition-transform active:scale-95"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSettings(currentCard);
                  }}
                  aria-label={t('switcherOptionsAria', { name: currentCard.name })}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm transition-transform active:scale-95"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              {currentCard.id === activeBudgetId ? (
                <span className="text-sm font-semibold text-white">
                  {t('switcherCurrentSpace')}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onSelectBudget(currentCard.id);
                    onClose();
                  }}
                  className="min-h-11 rounded-full bg-white/25 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/35"
                >
                  {t('switcherAccess')}
                </button>
              )}
            </div>
          </div>
        ) : null}

        {nextCard ? (
          <button
            type="button"
            onClick={() => {
              onSelectBudget(nextCard.id);
              onClose();
            }}
            className="flex min-h-12 w-full items-center justify-between rounded-3xl bg-white/20 px-5 py-3 text-left text-white/90 backdrop-blur-md transition-colors hover:bg-white/30"
          >
            <span className="text-sm font-semibold">{nextCard.name}</span>
            <span className="text-xs font-bold uppercase tracking-wide">
              {t('switcherAccess')}
            </span>
          </button>
        ) : null}
      </div>

      <ShareBudgetModal
        isOpen={Boolean(shareTarget)}
        budget={shareTarget}
        onGenerateInvite={onGenerateInvite}
        onClose={() => setShareTarget(null)}
      />
    </div>
  );
}

```

---

## `frontend/src/components/layout/MobileShell.tsx`

```tsx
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

```

---

## `frontend/src/components/layout/PeriodSelector.tsx`

```tsx
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Loader2, Lock } from 'lucide-react';
import { useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import { BottomSheet } from '../ui/BottomSheet';

const SHORT_MONTHS_FR = [
  'Janv.',
  'Févr.',
  'Mars',
  'Avr.',
  'Mai',
  'Juin',
  'Juil.',
  'Août',
  'Sept.',
  'Oct.',
  'Nov.',
  'Déc.'
] as const;

const SHORT_MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
] as const;

export interface PeriodSelectorProps {
  label: string;
  isClosed?: boolean;
  isLoading?: boolean;
  selectedYear?: number;
  selectedMonth?: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelectPeriod?: (year: number, month: number) => void;
}

/**
 * Sélecteur de cycle mensuel sous forme de pilule blanche `< Mois Année >`.
 */
export function PeriodSelector({
  label,
  isClosed = false,
  isLoading = false,
  selectedYear,
  selectedMonth,
  onPrevious,
  onNext,
  onSelectPeriod
}: PeriodSelectorProps) {
  const { t, language } = useTranslation('common');
  const isEn = language === 'en';
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const activeYear = selectedYear ?? currentYear;
  const activeMonth = selectedMonth ?? currentMonth;
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(activeYear);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null);
  const lastDxRef = useRef(0);

  const SWIPE_THRESHOLD = 50;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, axis: null };
    lastDxRef.current = 0;
    setIsDragging(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (start.axis === null && Math.max(Math.abs(dx), Math.abs(dy)) > 8) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (start.axis === 'x') {
      lastDxRef.current = dx;
      setDragOffset(Math.max(-24, Math.min(24, dx * 0.35)));
    }
  };

  const handleTouchEnd = () => {
    const dx = lastDxRef.current;
    if (dx >= SWIPE_THRESHOLD) {
      triggerHaptic('light');
      onPrevious();
    } else if (dx <= -SWIPE_THRESHOLD) {
      triggerHaptic('light');
      onNext();
    }
    touchStartRef.current = null;
    lastDxRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <div className="px-4 py-2">
      <div
        aria-busy={isLoading}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{
          transform: dragOffset !== 0 ? `translateX(${dragOffset}px)` : undefined
        }}
        className={`flex items-center justify-between rounded-2xl border border-slate-100/80 bg-white px-3 py-1.5 shadow-card dark:border-slate-800 dark:bg-slate-900 ${
          isDragging ? '' : 'transition-transform duration-200 ease-out'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onPrevious();
          }}
          aria-label={t('period.previousMonth')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {onSelectPeriod ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setPickerYear(activeYear);
              setIsPickerOpen(true);
            }}
            aria-label={t('period.choosePeriodAria', { label })}
            aria-haspopup="dialog"
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-base font-bold text-slate-900 transition-colors hover:bg-slate-50 active:scale-95 dark:text-slate-50 dark:hover:bg-slate-800 ${
              isLoading ? 'opacity-60' : 'opacity-100'
            }`}
          >
            <span>{label}</span>
            {isLoading ? (
              <Loader2
                className="h-3.5 w-3.5 animate-spin text-violet-500"
                aria-label={t('period.loading')}
              />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span
            className={`inline-flex items-center gap-1.5 text-base font-bold text-slate-900 transition-opacity dark:text-slate-50 ${
              isLoading ? 'opacity-60' : 'opacity-100'
            }`}
          >
            {label}
            {isLoading && (
              <Loader2
                className="h-3.5 w-3.5 animate-spin text-violet-500"
                aria-label={t('period.loading')}
              />
            )}
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            onNext();
          }}
          aria-label={t('period.nextMonth')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {isClosed ? (
        <div className="mt-1.5 flex justify-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {t('period.closed')}
          </span>
        </div>
      ) : null}

      {onSelectPeriod ? (
        <BottomSheet
          isOpen={isPickerOpen}
          onClose={() => setIsPickerOpen(false)}
          title={t('period.choosePeriod')}
        >
          <div className="space-y-4 pb-2">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-1.5 shadow-inner dark:border-slate-700/80 dark:bg-slate-800/60">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPickerYear((y) => y - 1);
                }}
                aria-label={t('period.previousYear')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-slate-600 dark:bg-slate-700/90 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center leading-none">
                <span className="font-display text-lg font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
                  {pickerYear}
                </span>
                {pickerYear === currentYear ? (
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {isEn ? 'Current year' : 'Année en cours'}
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  setPickerYear((y) => y + 1);
                }}
                aria-label={t('period.nextYear')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-slate-600 dark:bg-slate-700/90 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {(isEn ? SHORT_MONTHS_EN : SHORT_MONTHS_FR).map((monthName, idx) => {
                const monthNumber = idx + 1;
                const isSelected = pickerYear === activeYear && monthNumber === activeMonth;
                const isCurrent = pickerYear === currentYear && monthNumber === currentMonth;

                return (
                  <button
                    key={monthNumber}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      triggerHaptic('light');
                      onSelectPeriod(pickerYear, monthNumber);
                      setIsPickerOpen(false);
                    }}
                    className={`relative inline-flex min-h-12 flex-col items-center justify-center rounded-2xl px-2 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                      isSelected
                        ? 'bg-gradient-to-tr from-eparnio-blue via-indigo-500 to-eparnio-violet text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-500/20'
                        : isCurrent
                          ? 'border border-violet-300 bg-violet-50/80 text-violet-700 shadow-sm hover:bg-violet-100/80 dark:border-violet-600/80 dark:bg-violet-950/40 dark:text-violet-300'
                          : 'border border-slate-200/70 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="tabular-nums">{monthName}</span>
                    {isCurrent && !isSelected ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-eparnio-violet dark:bg-violet-400"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {activeYear !== currentYear || activeMonth !== currentMonth ? (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onSelectPeriod(currentYear, currentMonth);
                  setIsPickerOpen(false);
                }}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-violet-200/90 bg-gradient-to-r from-violet-50 to-blue-50 px-4 py-2.5 text-sm font-semibold text-violet-700 shadow-sm transition-all hover:from-violet-100 hover:to-blue-100 active:scale-[0.99] dark:border-violet-800/80 dark:from-violet-950/50 dark:to-blue-950/40 dark:text-violet-200"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{t('period.backToCurrentMonth')}</span>
              </button>
            ) : null}
          </div>
        </BottomSheet>
      ) : null}
    </div>
  );
}

```

---

## `frontend/src/components/layout/QuickAddButton.tsx`

```tsx
import { ChevronRight, MailPlus, Plus, Receipt } from 'lucide-react';
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

const LONG_PRESS_DELAY_MS = 380;

/**
 * Coordonnées relatives (en px) des 3 satellites en arc de cercle au-dessus et à gauche du FAB
 * (positionné en bas à droite de l'écran mobile, optimisé pour le pouce droit).
 */
const RADIAL_OFFSETS_FLOATING: ReadonlyArray<{ x: number; y: number }> = [
  { x: -10, y: -96 }, // 12h (haut)
  { x: -74, y: -70 }, // 10h30 (diagonale)
  { x: -100, y: -6 }  // 9h (gauche)
];

/**
 * Coordonnées en éventail symétrique au-dessus du bouton `+` centré dans la BottomNav.
 */
const RADIAL_OFFSETS_DOCKED: ReadonlyArray<{ x: number; y: number }> = [
  { x: -74, y: -74 }, // 10h (gauche)
  { x: 0, y: -102 },  // 12h (haut centre)
  { x: 74, y: -74 }   // 2h (droite)
];

export interface QuickAddMenuAction {
  label: string;
  description?: string;
  icon?: ReactNode;
  onClick: () => void;
  primary?: boolean;
}

export interface QuickAddRadialAction {
  id: string;
  label: string;
  icon: ReactNode;
  accentClass?: string;
  onClick: () => void;
}

export interface QuickAddButtonProps {
  visible?: boolean;
  onClick: () => void;
  ariaLabel?: string;
  menuActions?: QuickAddMenuAction[];
  radialActions?: QuickAddRadialAction[];
  variant?: 'floating' | 'docked';
}

/**
 * Bouton flottant d'action rapide (+ bleu) centré dans la zone mobile au-dessus de la BottomNav.
 */
export function QuickAddButton({
  visible = true,
  onClick,
  ariaLabel,
  menuActions,
  radialActions,
  variant = 'floating'
}: QuickAddButtonProps) {
  const { t } = useTranslation('common');
  const resolvedAriaLabel = ariaLabel ?? t('quickAdd.defaultAria');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRadialOpen, setIsRadialOpen] = useState(false);
  const longPressTimerRef = useRef<number | null>(null);
  const didLongPressRef = useRef(false);

  const hasMenu = Boolean(menuActions && menuActions.length > 0);
  const hasRadial = Boolean(radialActions && radialActions.length > 0);

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isRadialOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsRadialOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRadialOpen]);

  useEffect(() => clearLongPressTimer, []);

  if (!visible) return null;

  const [isPressing, setIsPressing] = useState(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!hasRadial || isRadialOpen) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    didLongPressRef.current = false;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    setIsPressing(true);
    clearLongPressTimer();
    longPressTimerRef.current = window.setTimeout(() => {
      didLongPressRef.current = true;
      longPressTimerRef.current = null;
      pointerStartRef.current = null;
      setIsPressing(false);
      triggerHaptic('medium');
      setIsMenuOpen(false);
      setIsRadialOpen(true);
    }, LONG_PRESS_DELAY_MS);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!pointerStartRef.current || longPressTimerRef.current === null) return;
    const dx = event.clientX - pointerStartRef.current.x;
    const dy = event.clientY - pointerStartRef.current.y;
    if (Math.hypot(dx, dy) > 16) {
      clearLongPressTimer();
      pointerStartRef.current = null;
      setIsPressing(false);
    }
  };

  const handlePointerEnd = () => {
    clearLongPressTimer();
    pointerStartRef.current = null;
    setIsPressing(false);
  };

  const handleMainClick = () => {
    if (didLongPressRef.current) {
      didLongPressRef.current = false;
      return;
    }
    triggerHaptic('light');
    if (isRadialOpen) {
      setIsRadialOpen(false);
      return;
    }
    if (hasMenu) {
      setIsMenuOpen((prev) => !prev);
      return;
    }
    onClick();
  };

  const isAnyOpen = (hasMenu && isMenuOpen) || (hasRadial && isRadialOpen);
  const isDocked = variant === 'docked';

  const radialOffsets = isDocked ? RADIAL_OFFSETS_DOCKED : RADIAL_OFFSETS_FLOATING;

  const buttonAndRadial = (
    <div className="relative">
      {hasRadial && isRadialOpen && (
        <div
          role="menu"
          aria-label={t('quickAdd.menuAria')}
          className={`pointer-events-none absolute bottom-0 z-30 ${
            isDocked ? 'left-1/2 -translate-x-1/2' : 'right-0'
          }`}
        >
          {radialActions!.slice(0, 3).map((action, index) => {
            const offset = radialOffsets[index] ?? radialOffsets[0];
            return (
              <button
                key={action.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  triggerHaptic('medium');
                  setIsRadialOpen(false);
                  action.onClick();
                }}
                style={{
                  transform: isDocked
                    ? `translate(calc(-50% + ${offset.x}px), ${offset.y}px)`
                    : `translate(${offset.x}px, ${offset.y}px)`
                }}
                className={`animate-eparnio-fade-in pointer-events-auto absolute bottom-1 flex flex-col items-center gap-1 transition-transform duration-200 active:scale-95 ${
                  isDocked ? 'left-1/2' : 'right-1'
                }`}
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-lg ring-2 ring-white/90 dark:ring-slate-900 ${
                    action.accentClass ??
                    'bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {action.icon}
                </span>
                <span className="whitespace-nowrap rounded-full bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm dark:bg-slate-100/95 dark:text-slate-900">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={handleMainClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onContextMenu={(event) => {
          if (hasRadial) event.preventDefault();
        }}
        aria-label={resolvedAriaLabel}
        aria-expanded={hasMenu || hasRadial ? isAnyOpen : undefined}
        className={`${
          isDocked
            ? 'pointer-events-auto relative z-30 inline-flex h-12 w-12 touch-none select-none items-center justify-center rounded-full bg-gradient-to-tr from-eparnio-blue via-indigo-500 to-eparnio-violet text-white shadow-[0_6px_16px_-2px_rgba(29,125,250,0.45)] transition-transform duration-200 hover:brightness-110 active:scale-95'
            : 'pointer-events-auto inline-flex h-14 w-14 touch-none select-none items-center justify-center rounded-full bg-eparnio-blue text-white shadow-lg transition-transform duration-200 hover:bg-blue-600 active:scale-95'
        } ${isPressing && hasRadial ? 'scale-110 ring-4 ring-violet-400/40' : ''}`}
      >
        <Plus
          className={`${isDocked ? 'h-6 w-6' : 'h-7 w-7'} transition-transform duration-200 ${
            isAnyOpen ? 'rotate-45' : ''
          }`}
          strokeWidth={2.5}
        />
      </button>
    </div>
  );

  if (isDocked) {
    return (
      <>
        {isAnyOpen && (
          <div
            aria-hidden="true"
            onClick={() => {
              setIsMenuOpen(false);
              setIsRadialOpen(false);
            }}
            className="fixed inset-0 z-20 bg-slate-950/25 backdrop-blur-[2px] transition-opacity"
          />
        )}
        {buttonAndRadial}
      </>
    );
  }

  return (
    <>
      {isAnyOpen && (
        <div
          aria-hidden="true"
          onClick={() => {
            setIsMenuOpen(false);
            setIsRadialOpen(false);
          }}
          className="fixed inset-0 z-20 bg-slate-950/25 backdrop-blur-[2px] transition-opacity"
        />
      )}

      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-30 mx-auto flex max-w-md flex-col items-end gap-2.5 px-4 pb-safe">
        {hasMenu && isMenuOpen && (
          <div
            role="menu"
            aria-label={t('quickAdd.menuAria')}
            className="animate-eparnio-sheet-up pointer-events-auto flex w-64 flex-col gap-1.5 rounded-3xl border border-slate-200/80 bg-white/95 p-2 shadow-2xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/95"
          >
            {menuActions!.map((action) => {
              const defaultIcon = action.primary ? (
                <Receipt className="h-4 w-4" aria-hidden="true" />
              ) : (
                <MailPlus className="h-4 w-4" aria-hidden="true" />
              );
              const defaultDescription = action.primary
                ? t('quickAdd.primaryDesc')
                : t('quickAdd.secondaryDesc');

              return (
                <button
                  key={action.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    triggerHaptic('medium');
                    setIsMenuOpen(false);
                    action.onClick();
                  }}
                  className="group flex min-h-12 items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors hover:bg-slate-100/90 active:scale-[0.98] dark:hover:bg-slate-800/90"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      action.primary
                        ? 'bg-blue-100 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300'
                        : 'bg-violet-100 text-violet-600 dark:bg-violet-950/70 dark:text-violet-300'
                    }`}
                  >
                    {action.icon ?? defaultIcon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                      {action.label}
                    </span>
                    <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {action.description ?? defaultDescription}
                    </span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 dark:text-slate-600"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}

        {buttonAndRadial}
      </div>
    </>
  );
}

```

---

## `frontend/src/components/layout/ShareBudgetModal.tsx`

```tsx
import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from '../../i18n';
import type { BudgetSpace } from '../../types/budget.types';

const QrCodeModal = lazy(() =>
  import('../../features/shared-budget/QrCodeModal').then((m) => ({
    default: m.QrCodeModal
  }))
);

export interface ShareBudgetModalProps {
  isOpen: boolean;
  budget: BudgetSpace | null;
  onGenerateInvite?: (budgetId: string) => Promise<string | null>;
  onClose: () => void;
}

/**
 * Modale centrale de partage d'un espace Eparnio (calibrée sur la capture Finzee).
 */
export function ShareBudgetModal({
  isOpen,
  budget,
  onGenerateInvite,
  onClose
}: ShareBudgetModalProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [activeCode, setActiveCode] = useState<string>('');
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!isOpen || !budget) {
      setIsQrOpen(false);
      return;
    }

    setFeedback(null);
    setActiveCode(budget.inviteCode ?? budget.id);

    if (!budget.inviteCode && onGenerateInvite) {
      setIsGenerating(true);
      void onGenerateInvite(budget.id)
        .then((generated) => {
          if (generated) {
            setActiveCode(generated);
          }
        })
        .catch(() => {
          // Conserve le repli local sans bloquer la modale
        })
        .finally(() => {
          setIsGenerating(false);
        });
    }
  }, [isOpen, budget, onGenerateInvite]);

  if (!isOpen || !budget) return null;

  const resolvedCode = activeCode || budget.inviteCode || budget.id;
  const inviteUrl = `${window.location.origin}/?invite=${resolvedCode}`;

  const handleCopyInviteUrl = async () => {
    try {
      await navigator.clipboard?.writeText(inviteUrl);
      setFeedback(t('shareUrlCopiedFeedback'));
    } catch {
      setFeedback(t('shareUrlReadyFeedback', { url: inviteUrl }));
    }
  };

  const handleSendSms = () => {
    const smsText = encodeURIComponent(
      t('shareSmsBody', { name: budget.name, url: inviteUrl })
    );
    setFeedback(t('shareSmsFeedback', { name: budget.name }));
    if (
      typeof window !== 'undefined' &&
      !/jsdom/i.test(window.navigator.userAgent ?? '')
    ) {
      window.location.href = `sms:?&body=${smsText}`;
    }
  };

  const handleShowQrCode = () => {
    setFeedback(t('shareQrFeedback', { code: resolvedCode }));
    setIsQrOpen(true);
  };

  const handleRegenerateInvite = async () => {
    if (!onGenerateInvite) return;
    setIsGenerating(true);
    try {
      const nextCode = await onGenerateInvite(budget.id);
      if (nextCode) {
        setActiveCode(nextCode);
        setFeedback(t('shareRegeneratedFeedback', { code: nextCode }));
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('shareBudgetAria', { name: budget.name })}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/45 px-6"
      >
        <div className="animate-eparnio-overlay-in w-full max-w-xs overflow-hidden rounded-2xl bg-white/95 text-center shadow-2xl backdrop-blur-md">
          <div className="px-5 pb-4 pt-5">
            <h2 className="text-base font-bold text-slate-900">
              {t('shareModalTitle')}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              {t('shareModalSubtitle')}
            </p>
            <p className="mt-2 inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
              {t('shareModalExpiry')}
            </p>
            {feedback ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-2.5 rounded-xl bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700"
              >
                {feedback}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col divide-y divide-slate-200 border-t border-slate-200">
            <button
              type="button"
              onClick={handleSendSms}
              className="min-h-12 w-full px-4 text-sm font-medium text-indigo-700 hover:bg-slate-50"
            >
              {t('shareBySms')}
            </button>
            <button
              type="button"
              onClick={handleShowQrCode}
              className="min-h-12 w-full px-4 text-sm font-medium text-indigo-700 hover:bg-slate-50"
            >
              {t('shareScanQr')}
            </button>
            <button
              type="button"
              onClick={handleCopyInviteUrl}
              className="min-h-12 w-full px-4 text-sm font-medium text-indigo-700 hover:bg-slate-50"
            >
              {t('shareCopyUrl')}
            </button>
            {onGenerateInvite ? (
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => void handleRegenerateInvite()}
                className="min-h-12 w-full px-4 text-sm font-medium text-violet-700 hover:bg-slate-50 disabled:opacity-60"
              >
                {isGenerating ? t('shareRegenerating') : t('shareRegenerate24h')}
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="min-h-12 w-full px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              {t('cancel')}
            </button>
          </div>
        </div>
      </div>

      {isQrOpen && (
        <Suspense fallback={null}>
          <QrCodeModal
            isOpen={isQrOpen}
            budgetName={budget.name}
            inviteCode={resolvedCode}
            inviteUrl={inviteUrl}
            isGenerating={isGenerating}
            onRegenerate={onGenerateInvite ? handleRegenerateInvite : undefined}
            onClose={() => setIsQrOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}

```

---

## `frontend/src/components/layout/TopHeader.tsx`

```tsx
import { Bell, EyeOff, Layers, Search } from 'lucide-react';
import { useTranslation } from '../../i18n';

export interface TopHeaderProps {
  firstName: string;
  avatarEmoji?: string;
  activeBudgetName?: string;
  onProfileClick?: () => void;
  onSearchClick?: () => void;
  isPrivacyMode?: boolean;
  onTogglePrivacyMode?: () => void;
  onActivityClick?: () => void;
  hasUnreadActivity?: boolean;
  onBudgetSwitcherClick?: () => void;
}

/**
 * En-tête commun Mobile-First : avatar violet + « Bonjour Prénom » à gauche, bouton Budget à droite.
 */
export function TopHeader({
  firstName,
  avatarEmoji = '🧑',
  activeBudgetName,
  onProfileClick,
  onSearchClick,
  isPrivacyMode = false,
  onTogglePrivacyMode,
  onActivityClick,
  hasUnreadActivity = false,
  onBudgetSwitcherClick
}: TopHeaderProps) {
  const { t } = useTranslation('common');

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-2 bg-eparnio-bg/85 px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md dark:bg-slate-950/85">
      <div className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 pr-1 sm:gap-3">
        <button
          type="button"
          onClick={onProfileClick}
          aria-label={t('header.profileAria', { name: firstName })}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-eparnio-avatar text-xl shadow-sm transition-opacity hover:opacity-90"
        >
          <span aria-hidden="true">{avatarEmoji}</span>
        </button>
        <div className="flex min-w-0 flex-col items-start">
          <span
            onClick={onProfileClick}
            className="max-w-full cursor-pointer truncate text-left text-sm font-medium text-slate-900 transition-opacity hover:opacity-80 dark:text-slate-100 sm:text-base"
          >
            {t('greeting', { name: firstName })}
          </span>
          {activeBudgetName ? (
            <button
              type="button"
              onClick={onBudgetSwitcherClick}
              className="max-w-full truncate text-left text-[11px] font-medium text-slate-500 transition-colors hover:text-eparnio-violet dark:text-slate-400 dark:hover:text-violet-300"
            >
              {activeBudgetName}
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {onSearchClick ? (
          <button
            type="button"
            onClick={onSearchClick}
            aria-label={t('header.searchAria')}
            title={`${t('header.searchAria')} (⌘K)`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Search className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>
        ) : null}

        {onTogglePrivacyMode && isPrivacyMode ? (
          <button
            type="button"
            onClick={onTogglePrivacyMode}
            aria-pressed={true}
            aria-label={t('header.showAmountsAria')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet-300 bg-violet-50 text-violet-700 shadow-card transition-transform active:scale-95 dark:border-violet-500/60 dark:bg-violet-950/60 dark:text-violet-300"
          >
            <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        ) : null}

        {onActivityClick ? (
          <button
            type="button"
            onClick={onActivityClick}
            aria-label={t('header.activityAria')}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
            {hasUnreadActivity && (
              <span
                aria-label={t('header.unreadActivityAria')}
                className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-800 sm:right-2.5 sm:top-2.5"
              />
            )}
          </button>
        ) : null}

        <button
          type="button"
          onClick={onBudgetSwitcherClick}
          aria-label={t('header.switchBudgetAria')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <Layers className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

```

---

## `frontend/src/components/pwa/OfflineBanner.tsx`

```tsx
import { AlertTriangle, ChevronRight, RefreshCw, WifiOff } from 'lucide-react';
import { useState } from 'react';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import { useTranslation } from '../../i18n';
import { OfflineQueueSheet } from './OfflineQueueSheet';

/**
 * Bandeau discret affiché hors-ligne ou lorsque des actions locales attendent une synchronisation
 * ou présentent un conflit. Cliquable pour ouvrir le tiroir détaillé `OfflineQueueSheet`.
 */
export function OfflineBanner() {
  const { t } = useTranslation('common');
  const {
    isOnline,
    actions,
    pendingCount,
    conflictCount,
    totalCount,
    isSyncing,
    syncQueue,
    retryAction,
    discardAction
  } = useOfflineSync();
  const [isQueueOpen, setIsQueueOpen] = useState(false);

  if (isOnline && totalCount === 0) {
    return null;
  }

  const hasConflicts = conflictCount > 0;
  const label = hasConflicts
    ? t('pwa.conflictsCount', { count: conflictCount })
    : !isOnline
      ? pendingCount > 0
        ? t('pwa.offlinePending', { count: pendingCount })
        : t('pwa.offline')
      : t('pwa.pendingSync', { count: pendingCount });

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className={`mx-4 mb-3 flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 text-xs font-medium shadow-sm ${
          hasConflicts
            ? 'border-rose-200 bg-rose-50/90 text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-100'
            : 'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-100'
        }`}
      >
        {totalCount > 0 ? (
          <button
            type="button"
            onClick={() => setIsQueueOpen(true)}
            aria-label={t('pwa.openQueueAria')}
            className="flex min-w-0 flex-1 items-center gap-2 text-left"
          >
            {hasConflicts ? (
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                aria-hidden="true"
              />
            ) : (
              <WifiOff
                className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
            )}
            <span className="truncate">{label}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          </button>
        ) : (
          <div className="flex min-w-0 items-center gap-2">
            <WifiOff
              className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <span className="truncate">{label}</span>
          </div>
        )}

        {isOnline && pendingCount > 0 ? (
          <button
            type="button"
            disabled={isSyncing}
            onClick={() => {
              void syncQueue();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
          >
            <RefreshCw className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{isSyncing ? t('pwa.syncing') : t('pwa.syncNow')}</span>
          </button>
        ) : null}
      </div>

      <OfflineQueueSheet
        isOpen={isQueueOpen}
        onClose={() => setIsQueueOpen(false)}
        actions={actions}
        isOnline={isOnline}
        isSyncing={isSyncing}
        onSyncAll={syncQueue}
        onRetryAction={retryAction}
        onDiscardAction={discardAction}
      />
    </>
  );
}

```

---

## `frontend/src/components/pwa/OfflineQueueSheet.tsx`

```tsx
import { AlertTriangle, Clock, RefreshCw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import type { OfflineAction } from '../../utils/offlineQueue';
import { BottomSheet } from '../ui/BottomSheet';

export interface OfflineQueueSheetProps {
  isOpen: boolean;
  onClose: () => void;
  actions: OfflineAction[];
  isOnline: boolean;
  isSyncing: boolean;
  onSyncAll: () => Promise<void> | void;
  onRetryAction: (id: string) => Promise<void> | void;
  onDiscardAction: (id: string) => void;
}

function resolveActionErrorReason(
  action: OfflineAction,
  t: (key: string, params?: Record<string, string | number>) => string
): string {
  if (action.lastError) {
    return action.lastError;
  }
  if (action.httpStatus === 423) {
    return t('pwa.queueErrorClosedPeriod');
  }
  if (action.httpStatus === 404) {
    return t('pwa.queueErrorNotFound');
  }
  if (action.httpStatus === 409) {
    return t('pwa.queueErrorConflict');
  }
  return t('pwa.queueErrorGeneric');
}

function formatActionTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

/**
 * Tiroir de gestion de la file d'attente hors-ligne :
 * affiche les actions en attente et les conflits/erreurs avec actions Réessayer / Supprimer.
 */
export function OfflineQueueSheet({
  isOpen,
  onClose,
  actions,
  isOnline,
  isSyncing,
  onSyncAll,
  onRetryAction,
  onDiscardAction
}: OfflineQueueSheetProps) {
  const { t, language } = useTranslation('common');
  const isEn = language?.startsWith('en');
  const [confirmingDiscardId, setConfirmingDiscardId] = useState<string | null>(null);

  const handleDiscardClick = (id: string) => {
    if (confirmingDiscardId === id) {
      setConfirmingDiscardId(null);
      onDiscardAction(id);
    } else {
      setConfirmingDiscardId(id);
    }
  };

  const conflictActions = actions.filter(
    (action) => action.status === 'conflict' || action.status === 'failed'
  );
  const pendingActions = actions.filter((action) => action.status === 'pending');

  const footer =
    isOnline && pendingActions.length > 0 ? (
      <button
        type="button"
        disabled={isSyncing}
        onClick={() => {
          void onSyncAll();
        }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-eparnio-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
        <span>{isSyncing ? t('pwa.syncing') : t('pwa.syncNow')}</span>
      </button>
    ) : undefined;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('pwa.queueTitle')} footer={footer}>
      {actions.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('pwa.queueEmpty')}
        </p>
      ) : (
        <div className="space-y-4">
          {conflictActions.length > 0 ? (
            <section className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('pwa.queueConflictSection', { count: conflictActions.length })}</span>
              </h3>
              <ul className="space-y-2">
                {conflictActions.map((action) => (
                  <li
                    key={action.id}
                    className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {action.label ?? t('pwa.queueDefaultLabel')}
                        </p>
                        <p className="mt-0.5 text-xs text-rose-700 dark:text-rose-300">
                          {resolveActionErrorReason(action, t)}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-900/60 dark:text-rose-200">
                        {action.status === 'conflict'
                          ? t('pwa.queueStatusConflict')
                          : t('pwa.queueStatusFailed')}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={!isOnline || isSyncing}
                        onClick={() => {
                          setConfirmingDiscardId(null);
                          void onRetryAction(action.id);
                        }}
                        className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('pwa.queueRetry')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDiscardClick(action.id)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {confirmingDiscardId === action.id
                            ? isEn
                              ? 'Confirm?'
                              : 'Confirmer ?'
                            : t('pwa.queueDiscard')}
                        </span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {pendingActions.length > 0 ? (
            <section className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('pwa.queuePendingSection', { count: pendingActions.length })}</span>
              </h3>
              <ul className="space-y-2">
                {pendingActions.map((action) => (
                  <li
                    key={action.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {action.label ?? t('pwa.queueDefaultLabel')}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {formatActionTime(action.createdAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDiscardClick(action.id)}
                      aria-label={
                        confirmingDiscardId === action.id
                          ? isEn
                            ? 'Confirm discard'
                            : 'Confirmer la suppression'
                          : t('pwa.queueDiscard')
                      }
                      className={
                        confirmingDiscardId === action.id
                          ? 'inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700'
                          : 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800 dark:hover:text-rose-400'
                      }
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      {confirmingDiscardId === action.id ? (
                        <span>{isEn ? 'Confirm?' : 'Confirmer ?'}</span>
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      )}
    </BottomSheet>
  );
}

```

---

## `frontend/src/components/pwa/PwaDiagnosticsSheet.tsx`

```tsx
import { useQueryClient } from '@tanstack/react-query';
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  Database,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import {
  applyWaitingServiceWorker,
  buildAnonymizedDiagnosticReport,
  checkForServiceWorkerUpdate,
  collectPwaDiagnostics,
  formatBytes,
  refreshAppCacheSafely,
  type PwaDiagnosticsSnapshot,
  type ServiceWorkerStatus
} from '../../utils/pwaDiagnostics';
import { BottomSheet } from '../ui/BottomSheet';
import { Button } from '../ui/Button';

export interface PwaDiagnosticsSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

function getSwBadge(status: ServiceWorkerStatus): { label: string; className: string } {
  switch (status) {
    case 'active':
      return {
        label: 'Actif',
        className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
      };
    case 'waiting':
      return {
        label: 'Mise à jour prête',
        className: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
      };
    case 'installing':
      return {
        label: 'Installation…',
        className: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
      };
    case 'none':
      return {
        label: 'Inactif',
        className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
      };
    default:
      return {
        label: 'Non supporté',
        className: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
      };
  }
}

function formatSyncDate(iso: string | null): string {
  if (!iso) return 'Aucune synchro récente enregistrée';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '—';
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(parsed);
}

/**
 * Tiroir « Diagnostics & Stockage » (PWA Offline-First) :
 * affiche l'espace utilisé par IndexedDB/Cache, l'état du Service Worker,
 * la date de dernière synchro et permet de rafraîchir le cache applicatif sans perte de données.
 */
export function PwaDiagnosticsSheet({ isOpen, onClose }: PwaDiagnosticsSheetProps) {
  const queryClient = useQueryClient();
  const { isOnline, pendingCount, conflictCount } = useOfflineSync();

  const [snapshot, setSnapshot] = useState<PwaDiagnosticsSnapshot | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [isRefreshingCache, setIsRefreshingCache] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const loadDiagnostics = useCallback(async () => {
    setIsLoading(true);
    try {
      const next = await collectPwaDiagnostics({
        isOnline,
        pendingCount,
        conflictCount
      });
      setSnapshot(next);
    } finally {
      setIsLoading(false);
    }
  }, [isOnline, pendingCount, conflictCount]);

  useEffect(() => {
    if (!isOpen) return;
    setFeedbackMessage(null);
    setCopiedReport(false);
    void loadDiagnostics();
  }, [isOpen, loadDiagnostics]);

  const handleCheckUpdate = async () => {
    setIsCheckingUpdate(true);
    setFeedbackMessage(null);
    try {
      const result = await checkForServiceWorkerUpdate();
      await loadDiagnostics();
      if (result === 'update_available') {
        setFeedbackMessage('Une nouvelle version est prête à être appliquée.');
      } else if (result === 'up_to_date') {
        setFeedbackMessage('L’application est déjà à jour.');
      } else {
        setFeedbackMessage('Service Worker non disponible dans cet environnement.');
      }
    } finally {
      setIsCheckingUpdate(false);
    }
  };

  const handleApplyUpdate = async () => {
    const applied = await applyWaitingServiceWorker();
    if (applied && typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const handleRefreshCache = async () => {
    setIsRefreshingCache(true);
    setFeedbackMessage(null);
    try {
      const deletedCount = await refreshAppCacheSafely(() => queryClient.invalidateQueries());
      await loadDiagnostics();
      setFeedbackMessage(
        deletedCount > 0
          ? `Cache applicatif rafraîchi (${deletedCount} cache${deletedCount > 1 ? 's' : ''} vidé${deletedCount > 1 ? 's' : ''}). Vos données sont intactes.`
          : 'Cache applicatif rafraîchi. Vos données et votre file hors-ligne sont intactes.'
      );
    } finally {
      setIsRefreshingCache(false);
    }
  };

  const handleCopyReport = async () => {
    if (!snapshot || typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      return;
    }
    const report = buildAnonymizedDiagnosticReport(snapshot);
    try {
      await navigator.clipboard.writeText(report);
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 2000);
    } catch {
      setFeedbackMessage('Impossible de copier le rapport dans le presse-papiers.');
    }
  };

  const swBadge = getSwBadge(snapshot?.serviceWorker.status ?? 'unsupported');

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Diagnostics & Stockage">
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          État du mode hors-ligne, du Service Worker et du stockage local de votre navigateur.
        </p>

        {/* 1. Stockage local */}
        <section className="space-y-2.5 rounded-2xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-eparnio-violet" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Stockage local
              </h3>
            </div>
            {snapshot?.storage.persisted !== null && snapshot?.storage.persisted !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <ShieldCheck className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                {snapshot.storage.persisted ? 'Stockage persistant' : 'Stockage standard'}
              </span>
            )}
          </div>

          {isLoading && !snapshot ? (
            <p className="text-xs text-slate-400">Analyse du stockage…</p>
          ) : snapshot?.storage.supported ? (
            <div className="space-y-2">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Espace utilisé</span>
                <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {formatBytes(snapshot.storage.usageBytes)} /{' '}
                  {formatBytes(snapshot.storage.quotaBytes)}
                  {snapshot.storage.percentUsed !== null
                    ? ` (${snapshot.storage.percentUsed} %)`
                    : ''}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-eparnio-violet transition-all"
                  style={{ width: `${Math.min(100, Math.max(2, snapshot.storage.percentUsed ?? 0))}%` }}
                />
              </div>
              {(snapshot.storage.indexedDbBytes !== null ||
                snapshot.storage.cacheBytes !== null) && (
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                  <div className="rounded-xl bg-slate-50 px-2.5 py-1.5 dark:bg-slate-800/70">
                    <span className="block text-slate-500 dark:text-slate-400">IndexedDB</span>
                    <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {formatBytes(snapshot.storage.indexedDbBytes)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-2.5 py-1.5 dark:bg-slate-800/70">
                    <span className="block text-slate-500 dark:text-slate-400">Cache PWA</span>
                    <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {formatBytes(snapshot.storage.cacheBytes)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              L’estimation du stockage n’est pas exposée par ce navigateur.
            </p>
          )}
        </section>

        {/* 2. Service Worker & Mode PWA */}
        <section className="space-y-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Service Worker & PWA
              </h3>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${swBadge.className}`}>
              {swBadge.label}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Mode d’affichage</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {snapshot?.displayMode === 'standalone' ? 'Application installée (PWA)' : 'Navigateur web'}
            </span>
          </div>

          {snapshot?.serviceWorker.status === 'waiting' && (
            <div className="pt-1">
              <Button type="button" variant="primary" fullWidth onClick={() => void handleApplyUpdate()}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Appliquer la mise à jour maintenant
              </Button>
            </div>
          )}
        </section>

        {/* 3. Synchronisation hors-ligne */}
        <section className="space-y-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Cloud className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <CloudOff className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              )}
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Synchronisation hors-ligne
              </h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                isOnline
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
              }`}
            >
              {isOnline ? 'En ligne' : 'Hors-ligne'}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Dernière synchro</span>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {formatSyncDate(snapshot?.lastSyncedAt ?? null)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">File d’attente locale</span>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {pendingCount} en attente{conflictCount > 0 ? ` · ${conflictCount} conflit(s)` : ''}
            </span>
          </div>
        </section>

        {feedbackMessage && (
          <p
            role="status"
            className="rounded-2xl bg-violet-50 px-3.5 py-2.5 text-xs font-semibold text-violet-800 dark:bg-violet-950/50 dark:text-violet-200"
          >
            {feedbackMessage}
          </p>
        )}

        {/* 4. Actions de maintenance sûres */}
        <div className="space-y-2 pt-1">
          <Button
            type="button"
            variant="secondary"
            fullWidth
            disabled={isCheckingUpdate}
            onClick={() => void handleCheckUpdate()}
          >
            <RefreshCw
              className={`h-4 w-4 ${isCheckingUpdate ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {isCheckingUpdate ? 'Vérification…' : 'Vérifier les mises à jour'}
          </Button>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            disabled={isRefreshingCache}
            onClick={() => void handleRefreshCache()}
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            {isRefreshingCache
              ? 'Rafraîchissement du cache…'
              : 'Rafraîchir le cache applicatif (sans perte)'}
          </Button>

          <Button
            type="button"
            variant="ghost"
            fullWidth
            disabled={!snapshot}
            onClick={() => void handleCopyReport()}
          >
            {copiedReport ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Rapport technique copié
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copier le rapport technique (anonymisé)
              </>
            )}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}

```

---

## `frontend/src/components/pwa/PwaInstallBanner.tsx`

```tsx
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePwaInstall } from '../../hooks/usePwaInstall';
import { useTranslation } from '../../i18n';

/**
 * Bandeau discret d'installation PWA sur mobile (Android / Chrome via prompt natif,
 * iOS Safari via guide « Partager → Sur l'écran d'accueil »).
 */
export function PwaInstallBanner() {
  const { t } = useTranslation('common');
  const { canInstall, isIosSafari, isStandalone, isDismissed, promptInstall, dismiss } =
    usePwaInstall();

  if (isStandalone || isDismissed || (!canInstall && !isIosSafari)) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t('pwa.installAria')}
      className="mx-4 mb-3 flex items-center justify-between gap-3 rounded-2xl border border-violet-200 bg-violet-50/90 px-3.5 py-2.5 shadow-sm dark:border-violet-800/60 dark:bg-violet-950/50"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white"
          aria-hidden="true"
        >
          <Smartphone className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-50">
            {t('pwa.installTitle')}
          </p>
          {canInstall ? (
            <p className="truncate text-[11px] text-slate-600 dark:text-slate-300">
              {t('pwa.installSubtitle')}
            </p>
          ) : (
            <p className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-300">
              <span>{t('pwa.iosPrefix')}</span>
              <Share className="inline h-3 w-3 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{t('pwa.iosSuffix')}</span>
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {canInstall && (
          <button
            type="button"
            onClick={() => {
              void promptInstall();
            }}
            className="inline-flex min-h-9 items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700 active:scale-95"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('pwa.installCta')}</span>
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          aria-label={t('pwa.dismissInstallAria')}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-violet-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-violet-900/60 dark:hover:text-slate-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/ActionToast.tsx`

```tsx
import { useEffect, useState } from 'react';

export interface ActionToastProps {
  message: string | null;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
  onDismiss?: () => void;
}

/**
 * Toast d'information et d'action (ex. « Annuler » pendant 5 secondes) positionné
 * au-dessus de la BottomNav, accessible (`role="status"`, `aria-live="polite"`) et
 * compatible modes clair & sombre.
 */
export function ActionToast({
  message,
  actionLabel,
  onAction,
  durationMs = 5000,
  onDismiss
}: ActionToastProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!message || !onAction) {
      setProgress(100);
      return;
    }

    setProgress(100);
    const frame = window.requestAnimationFrame(() => {
      setProgress(0);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [message, onAction, durationMs]);

  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/95 text-white shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-800/95"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="text-xs font-semibold leading-snug">{message}</span>
        <div className="flex shrink-0 items-center gap-2">
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-sky-300 transition hover:bg-white/25 active:scale-95"
            >
              {actionLabel}
            </button>
          )}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Fermer la notification"
              className="rounded-lg p-1 text-slate-400 transition hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {onAction && (
        <div className="h-1 w-full bg-white/10">
          <div
            className="h-full bg-sky-400 transition-[width] ease-linear"
            style={{
              width: `${progress}%`,
              transitionDuration: `${durationMs}ms`
            }}
          />
        </div>
      )}
    </div>
  );
}

```

---

## `frontend/src/components/ui/AnimatedAmount.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { formatCurrency } from '../../utils/format';

export interface AnimatedAmountProps {
  value: number;
  durationMs?: number;
  formatter?: (val: number) => string;
  className?: string;
  sensitive?: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Affiche un montant monétaire avec interpolation douce lors des changements de valeur.
 * Respecte `tabular-nums`, le mode discret (`data-sensitive-amount`) et `prefers-reduced-motion`.
 */
export function AnimatedAmount({
  value,
  durationMs = 280,
  formatter = formatCurrency,
  className = '',
  sensitive = true
}: AnimatedAmountProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValueRef = useRef(value);

  useEffect(() => {
    const startValue = previousValueRef.current;
    const endValue = value;

    if (
      Math.abs(endValue - startValue) < 0.005 ||
      prefersReducedMotion() ||
      durationMs <= 0 ||
      import.meta.env.MODE === 'test'
    ) {
      previousValueRef.current = endValue;
      setDisplayValue(endValue);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * eased;

      if (progress < 1) {
        setDisplayValue(current);
        frameId = window.requestAnimationFrame(tick);
      } else {
        previousValueRef.current = endValue;
        setDisplayValue(endValue);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      previousValueRef.current = endValue;
    };
  }, [value, durationMs]);

  return (
    <span
      data-sensitive-amount={sensitive ? 'true' : undefined}
      className={`tabular-nums ${className}`.trim()}
    >
      {formatter(displayValue)}
    </span>
  );
}

```

---

## `frontend/src/components/ui/Badge.tsx`

```tsx
import type { HTMLAttributes, ReactNode } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: 'neutral' | 'violet' | 'blue' | 'emerald' | 'amber' | 'red';
}

const TONE_CLASSES: Record<NonNullable<BadgeProps['tone']>, string> = {
  neutral: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  violet: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  red: 'bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-300'
};

/**
 * Pastille informative compacte avec support des couleurs sémantiques Eparnio.
 */
export function Badge({ children, className = '', tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${TONE_CLASSES[tone]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

```

---

## `frontend/src/components/ui/BottomSheet.tsx`

```tsx
import { X } from 'lucide-react';
import { type ReactNode, type TouchEvent, useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

const SWIPE_DISMISS_THRESHOLD_PX = 80;

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  headerActions?: ReactNode;
  errorMessage?: string | null;
  size?: 'default' | 'full';
}

/**
 * Tiroir modal tactile glissant depuis le bas reposant sur `<dialog closedby="any">`
 * avec repli automatique pour les navigateurs ne supportant pas encore `closedBy`.
 */
export function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
  footer,
  headerActions,
  errorMessage,
  size = 'default'
}: BottomSheetProps) {
  const { t } = useTranslation('common');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpenRef = useRef(isOpen);
  const onCloseRef = useRef(onClose);
  const isProgrammaticCloseRef = useRef(false);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [shouldRenderChildren, setShouldRenderChildren] = useState(isOpen);
  const [viewportMaxHeight, setViewportMaxHeight] = useState<number | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined' || !window.visualViewport) {
      setViewportMaxHeight(null);
      return;
    }

    const vv = window.visualViewport;
    const syncViewport = () => {
      const keyboardOpen = window.innerHeight - vv.height > 80;
      setViewportMaxHeight(keyboardOpen ? Math.max(260, Math.round(vv.height * 0.94)) : null);
    };

    syncViewport();
    vv.addEventListener('resize', syncViewport);
    return () => {
      vv.removeEventListener('resize', syncViewport);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShouldRenderChildren(true);
      return;
    }
    const timer = window.setTimeout(() => setShouldRenderChildren(false), 320);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  isOpenRef.current = isOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setIsClosing(false);
      if (!dialog.open) {
        setDragOffsetY(0);
        setIsDragging(false);
        dragStartYRef.current = null;
        previousActiveElementRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        isProgrammaticCloseRef.current = false;
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
      return;
    }

    if (dialog.open) {
      setIsClosing(true);
      const timer = window.setTimeout(() => {
        isProgrammaticCloseRef.current = true;
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
        setIsClosing(false);
        previousActiveElementRef.current?.focus();
        previousActiveElementRef.current = null;
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpenRef.current) {
        event.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const wasProgrammatic = isProgrammaticCloseRef.current;
      isProgrammaticCloseRef.current = false;
      // Ignore les événements 'close' natifs (souvent asynchrones) provoqués par un changement de prop isOpen=false.
      if (wasProgrammatic || !isOpenRef.current) {
        return;
      }
      onCloseRef.current();
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      if (isOpenRef.current) {
        onCloseRef.current();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    let handleFallbackClick: ((event: MouseEvent) => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleFallbackClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;

        if (isDialogContent) return;
        if (typeof dialog.close === 'function') {
          isProgrammaticCloseRef.current = false;
          dialog.close();
        } else if (isOpenRef.current) {
          onCloseRef.current();
        }
      };
      dialog.addEventListener('click', handleFallbackClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      if (handleFallbackClick) {
        dialog.removeEventListener('click', handleFallbackClick);
      }
    };
  }, []);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    dragStartYRef.current = touch.clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    const touch = event.touches[0];
    if (!touch) return;
    const deltaY = touch.clientY - dragStartYRef.current;
    setDragOffsetY(deltaY > 0 ? deltaY : 0);
  };

  const handleTouchEnd = () => {
    if (dragStartYRef.current === null) return;
    const shouldDismiss = dragOffsetY >= SWIPE_DISMISS_THRESHOLD_PX;
    dragStartYRef.current = null;
    setIsDragging(false);
    setDragOffsetY(0);
    if (shouldDismiss && isOpenRef.current) {
      onCloseRef.current();
    }
  };

  const isFull = size === 'full';
  const dialogStyle =
    dragOffsetY > 0 || viewportMaxHeight !== null
      ? {
          ...(dragOffsetY > 0 ? { transform: `translateY(${dragOffsetY}px)` } : {}),
          ...(viewportMaxHeight !== null ? { maxHeight: `${viewportMaxHeight}px` } : {})
        }
      : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-sheet-size={size}
      data-closing={isClosing ? 'true' : undefined}
      className={`eparnio-sheet ${isFull ? 'eparnio-sheet-full' : ''} ${isDragging ? 'eparnio-sheet-dragging' : ''} ${isClosing ? 'eparnio-sheet-closing' : ''}`}
      style={dialogStyle}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div
        className={`flex min-h-0 flex-col ${isFull ? 'h-full max-h-[94dvh]' : 'max-h-[90dvh]'}`}
        style={viewportMaxHeight !== null ? { maxHeight: `${viewportMaxHeight}px` } : undefined}
      >
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="shrink-0 touch-none select-none px-5 pt-5 pb-2"
        >
          <div
            className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700"
            aria-hidden="true"
          />
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 id={titleId} className="text-lg font-bold text-slate-900 dark:text-slate-50">
              {title}
            </h2>
            <div className="flex shrink-0 items-center gap-1.5">
              {headerActions}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('light');
                  onClose();
                }}
                aria-label={t('closeSheet')}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          {errorMessage && shouldRenderChildren ? (
            <p
              role="alert"
              data-testid="bottom-sheet-error"
              className="mt-2 rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-950/50 dark:text-red-300"
            >
              {errorMessage}
            </p>
          ) : null}
        </div>
        <div
          className={`flex-1 overflow-y-auto overscroll-contain px-5 ${
            footer ? 'pb-4' : 'pb-[calc(1.5rem+env(safe-area-inset-bottom))]'
          }`}
        >
          {shouldRenderChildren ? children : null}
        </div>
        {footer && shouldRenderChildren ? (
          <div
            data-testid="bottom-sheet-footer"
            className="shrink-0 border-t border-slate-100 bg-white/95 px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
          >
            {footer}
          </div>
        ) : null}
      </div>
    </dialog>
  );
}

```

---

## `frontend/src/components/ui/Button.tsx`

```tsx
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { type HapticPattern, triggerHaptic } from '../../utils/haptics';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'violet' | 'ghost' | 'danger';
  fullWidth?: boolean;
  haptic?: HapticPattern | false;
}

const DEFAULT_HAPTIC_BY_VARIANT: Record<NonNullable<ButtonProps['variant']>, HapticPattern> = {
  primary: 'medium',
  violet: 'medium',
  secondary: 'light',
  ghost: 'light',
  danger: 'warning'
};

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-eparnio-blue text-white hover:bg-blue-600 active:bg-blue-700 shadow-sm',
  secondary:
    'bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
  violet: 'bg-eparnio-violet text-white hover:bg-violet-700 active:bg-violet-800 shadow-sm',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
  danger:
    'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/60 dark:text-red-400 dark:hover:bg-red-900/60'
};

/**
 * Bouton tactile Mobile-First garantissant une zone de tap minimale de 44px
 * avec retour haptique sémantique intégré.
 */
export function Button({
  children,
  className = '',
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  haptic,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!disabled && haptic !== false) {
      triggerHaptic(haptic ?? DEFAULT_HAPTIC_BY_VARIANT[variant]);
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

```

---

## `frontend/src/components/ui/Card.tsx`

```tsx
import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-5'
};

/**
 * Carte blanche standard d'Eparnio aux coins arrondis et ombre douce.
 */
export function Card({
  children,
  className = '',
  padding = 'md',
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-100/80 bg-white shadow-card dark:border-slate-800/80 dark:bg-slate-900/95 ${PADDING_CLASSES[padding]} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

```

---

## `frontend/src/components/ui/CheckableListCard.tsx`

```tsx
import { ArrowDown, ArrowUp, Check, GripVertical, RefreshCw, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import type { HTMLAttributes, TouchEvent } from 'react';
import { useGestureHint } from '../../hooks/useGestureHint';
import { triggerHaptic } from '../../utils/haptics';
import {
  getRecurrenceBadges,
  getRecurrenceFrequencyLabel
} from '../../features/budget/recurrence';
import type { EnvelopeItem } from '../../types/budget.types';
import { translate } from '../../i18n';
import { formatCurrency, formatFullDate } from '../../utils/format';

export interface CheckableListCardProps {
  item: EnvelopeItem;
  isManageMode?: boolean;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  onEdit: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onMoveUp?: (item: EnvelopeItem) => void;
  onMoveDown?: (item: EnvelopeItem) => void;
  onDelete?: (item: EnvelopeItem) => void;
  dragHandleProps?: HTMLAttributes<HTMLButtonElement>;
  itemRef?: (node: HTMLElement | null) => void;
  isDragging?: boolean;
  isDropTarget?: boolean;
  dragOffsetY?: number;
}

/**
 * Carte horizontale d'historique (Revenus & Dépenses fixes) avec anneau emoji,
 * indicateur récurrent 🔄, tap pour éditer et pastille de pointage `✓` verte/grise.
 */
export function CheckableListCard({
  item,
  isManageMode = false,
  canMoveUp = false,
  canMoveDown = false,
  onEdit,
  onTogglePaid,
  onMoveUp,
  onMoveDown,
  onDelete,
  dragHandleProps,
  itemRef,
  isDragging = false,
  isDropTarget = false,
  dragOffsetY = 0
}: CheckableListCardProps) {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const shouldPeekSwipe = useGestureHint('swipe_checkable_right', !canMoveUp && !isManageMode);
  const isPeeking = shouldPeekSwipe && swipeOffset === 0;
  const touchStartRef = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null);
  const didSwipeRef = useRef(false);

  const SWIPE_THRESHOLD = 64;
  const MAX_SWIPE = 96;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (isManageMode || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, axis: null };
    didSwipeRef.current = false;
    setIsSwiping(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || isManageMode || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (start.axis === null && Math.max(Math.abs(dx), Math.abs(dy)) > 8) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (start.axis === 'x' && dx > 0) {
      setSwipeOffset(Math.min(MAX_SWIPE, dx));
    }
  };

  const handleTouchEnd = () => {
    if (swipeOffset >= SWIPE_THRESHOLD && !isManageMode) {
      didSwipeRef.current = true;
      triggerHaptic('medium');
      onTogglePaid(item);
    }
    touchStartRef.current = null;
    setIsSwiping(false);
    setSwipeOffset(0);
  };

  const paidActionLabel = item.isPaid
    ? translate('common.checkable.markPending', { name: item.name })
    : item.pillar === 'income'
      ? translate('common.checkable.markReceived', { name: item.name })
      : translate('common.checkable.markPaid', { name: item.name });

  const recurrenceBadges = getRecurrenceBadges(item);
  const recurrenceTitle = item.isRecurring
    ? translate('common.checkable.recurrenceTitle', {
        frequency: getRecurrenceFrequencyLabel(item.recurrenceFrequency)
      })
    : undefined;

  return (
    <div
      ref={itemRef}
      style={isDragging ? { transform: `translate3d(0, ${dragOffsetY}px, 0)` } : undefined}
      className={`relative overflow-hidden rounded-2xl transition-shadow ${
        isDragging
          ? 'z-20 scale-[1.02] shadow-lg ring-2 ring-[#7C3AED]'
          : isDropTarget
            ? 'ring-2 ring-dashed ring-[#7C3AED]/70'
            : ''
      }`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Fond révélé lors du swipe horizontal vers la droite */}
      {(swipeOffset > 0 || isPeeking) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center pl-5 text-white transition-colors ${
            item.isPaid ? 'bg-amber-500' : 'bg-emerald-500'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/80 transition-transform ${
              swipeOffset >= SWIPE_THRESHOLD ? 'scale-110 bg-white/20' : 'scale-95'
            }`}
          >
            <Check className="h-4 w-4 stroke-[2.5]" />
          </span>
        </div>
      )}

      <div
        style={{
          transform: swipeOffset > 0 ? `translateX(${swipeOffset}px)` : undefined
        }}
        className={`relative rounded-2xl border border-slate-100/80 bg-white px-3.5 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900 ${
          isSwiping ? '' : 'transition-transform duration-200 ease-out'
        } ${isPeeking ? 'animate-eparnio-peek-right' : ''}`}
      >
        <div className={`flex items-center gap-3 ${isManageMode ? '' : 'pr-9'}`}>
          {isManageMode && dragHandleProps ? (
            <button
              type="button"
              {...dragHandleProps}
              aria-label={translate('common.reorder.dragHandleAria', { name: item.name })}
              title={translate('common.reorder.dragHandleTitle')}
              className="inline-flex h-10 w-7 shrink-0 cursor-grab items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <GripVertical className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              if (didSwipeRef.current) {
                didSwipeRef.current = false;
                return;
              }
              onEdit(item);
            }}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
            aria-label={`Modifier ${item.name}`}
          >
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] bg-white text-xl dark:bg-slate-800"
            style={{ borderColor: item.color }}
            aria-hidden="true"
          >
            {item.icon}
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
              {item.name}
            </p>
            <p className="mt-0.5 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-800 dark:text-slate-100">
                {formatCurrency(item.allocatedAmount)}
              </span>{' '}
              - {formatFullDate(item.date)}
            </p>
            {recurrenceBadges.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {recurrenceBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>
        </button>

        {isManageMode ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onMoveUp?.(item)}
              disabled={!canMoveUp}
              aria-label={`Monter ${item.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 disabled:opacity-30 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onMoveDown?.(item)}
              disabled={!canMoveDown}
              aria-label={`Descendre ${item.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 disabled:opacity-30 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(item)}
              aria-label={`Supprimer ${item.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/60 dark:text-red-300 dark:hover:bg-red-900/60"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ) : item.isRecurring ? (
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 dark:bg-slate-800 dark:text-slate-300"
            title={recurrenceTitle}
            aria-label={translate('common.a11y.recurringItem')}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      {!isManageMode && (
        <button
          type="button"
          onClick={() => {
            triggerHaptic('medium');
            onTogglePaid(item);
          }}
          aria-pressed={item.isPaid}
          aria-label={paidActionLabel}
          className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center"
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-colors ${
              item.isPaid
                ? 'border-[#22C55E] bg-[#22C55E] text-white'
                : 'border-slate-300 bg-white text-slate-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-500'
            }`}
          >
            <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          </span>
        </button>
      )}
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/DonutChart.tsx`

```tsx
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { formatCurrency } from '../../utils/format';
import { Card } from './Card';

export interface DonutSegmentItem {
  id: string;
  label: string;
  amount: number;
  color: string;
}

export interface DonutSummaryCardProps {
  title?: string;
  total: number;
  items: DonutSegmentItem[];
  allowModeToggle?: boolean;
  emptyMessage?: string;
}

/**
 * Carte de synthèse avec Donut SVG multicolore, légende à puces colorées
 * et bascule optionnelle € | % (calibrée sur les captures Finzee Revenus & Epargne).
 */
export function DonutSummaryCard({
  title,
  total,
  items,
  allowModeToggle = true,
  emptyMessage
}: DonutSummaryCardProps) {
  const { t: tCommon } = useTranslation('common');
  const [displayMode, setDisplayMode] = useState<'eur' | 'pct'>('eur');
  const resolvedTitle = title ?? tCommon('donut.defaultTitle');
  const resolvedEmptyMessage = emptyMessage ?? tCommon('donut.emptyDefault');

  const size = 112;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const positiveItems = items.filter((item) => item.amount > 0);
  const segmentsTotal = positiveItems.reduce((acc, item) => acc + item.amount, 0);

  let cumulativeOffset = 0;

  return (
    <Card>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{resolvedTitle}</p>
          <p className="mt-0.5 text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(total)}
          </p>
        </div>

        {allowModeToggle ? (
          <div
            role="group"
            aria-label={tCommon('donut.modeAria')}
            className="inline-flex rounded-full bg-slate-100 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              aria-pressed={displayMode === 'eur'}
              onClick={() => setDisplayMode('eur')}
              className={`min-h-8 min-w-10 rounded-full px-3 text-xs font-bold transition-colors ${
                displayMode === 'eur'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              €
            </button>
            <button
              type="button"
              aria-pressed={displayMode === 'pct'}
              onClick={() => setDisplayMode('pct')}
              className={`min-h-8 min-w-10 rounded-full px-3 text-xs font-bold transition-colors ${
                displayMode === 'pct'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              %
            </button>
          </div>
        ) : null}
      </div>

      <div className="flex items-center gap-4">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={tCommon('donut.chartAria', { title: resolvedTitle, total: formatCurrency(total) })}
          className="shrink-0 -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth={strokeWidth}
          />
          {segmentsTotal > 0
            ? positiveItems.map((item) => {
                const ratio = item.amount / segmentsTotal;
                const dashLength = ratio * circumference;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += dashLength;

                return (
                  <circle
                    key={item.id}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={item.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${dashLength} ${circumference}`}
                    strokeDashoffset={dashOffset}
                  />
                );
              })
            : null}
        </svg>

        {items.length > 0 ? (
          <ul className="min-w-0 flex-1 space-y-2">
            {items.map((item) => {
              const percentage = segmentsTotal > 0 ? (item.amount / segmentsTotal) * 100 : 0;
              return (
                <li key={item.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex min-w-0 items-center gap-1.5 text-slate-700">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span
                    data-sensitive-amount="true"
                    className="shrink-0 font-bold tabular-nums text-slate-900"
                  >
                    {displayMode === 'eur'
                      ? formatCurrency(item.amount)
                      : `${percentage.toFixed(1)} %`}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="flex-1 text-xs leading-relaxed text-slate-500">{resolvedEmptyMessage}</p>
        )}
      </div>
    </Card>
  );
}

```

---

## `frontend/src/components/ui/DropdownSelect.tsx`

```tsx
import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { PillSelectOption } from './PillSelect';

interface DropdownSelectProps {
  label?: string;
  options: PillSelectOption[];
  value: string;
  onChange: (value: string) => void;
  emptyOptionLabel?: string;
}

export function DropdownSelect({
  label,
  options,
  value,
  onChange,
  emptyOptionLabel = 'Aucun',
}: DropdownSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <div className="relative space-y-1.5">
      {label && (
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {label}
        </p>
      )}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100 flex items-center justify-between gap-2"
      >
        <span className="flex items-center gap-1.5 truncate">
          {selected ? (
            <>
              {selected.icon && <span>{selected.icon}</span>}
              <span>{selected.label}</span>
              {selected.sublabel && (
                <span className="text-slate-400 tabular-nums">({selected.sublabel})</span>
              )}
            </>
          ) : (
            <span className="text-slate-400">{emptyOptionLabel}</span>
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 z-30 mt-1 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
          <button
            type="button"
            onClick={() => {
              onChange('');
              setIsOpen(false);
            }}
            className="w-full px-3 py-2.5 text-left text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50"
          >
            <span>{emptyOptionLabel}</span>
            {value === '' && <Check className="w-3.5 h-3.5 text-violet-600" />}
          </button>
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className="w-full px-3 py-2.5 text-left text-xs font-medium text-slate-800 dark:text-slate-100 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50"
            >
              <span className="flex items-center gap-1.5 truncate">
                {opt.icon && <span>{opt.icon}</span>}
                <span>{opt.label}</span>
                {opt.sublabel && (
                  <span className="text-slate-400 tabular-nums">({opt.sublabel})</span>
                )}
              </span>
              {opt.value === value && <Check className="w-3.5 h-3.5 text-violet-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

```

---

## `frontend/src/components/ui/EmptyStateIllustration.tsx`

```tsx
export type EmptyStateVariant =
  | 'revenues'
  | 'fixed_charges'
  | 'envelopes'
  | 'savings'
  | 'trends';

export interface EmptyStateIllustrationProps {
  variant: EmptyStateVariant;
  className?: string;
}

/**
 * Illustrations SVG pastel inline légères (zéro dépendance externe)
 * pour rendre les états vides d'Eparnio chaleureux en modes clair et sombre.
 */
export function EmptyStateIllustration({
  variant,
  className = 'mx-auto h-24 w-28'
}: EmptyStateIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      data-testid={`empty-illustration-${variant}`}
      className={className}
    >
      {/* Halo pastel d'arrière-plan commun */}
      <ellipse
        cx="60"
        cy="54"
        rx="46"
        ry="34"
        className="fill-violet-100/70 dark:fill-violet-950/50"
      />

      {variant === 'revenues' && (
        <>
          {/* Portefeuille pastel */}
          <rect
            x="24"
            y="34"
            width="64"
            height="42"
            rx="12"
            className="fill-violet-200 stroke-violet-500 dark:fill-violet-900/70 dark:stroke-violet-400"
            strokeWidth="2.5"
          />
          <rect
            x="66"
            y="47"
            width="26"
            height="16"
            rx="8"
            className="fill-white stroke-violet-500 dark:fill-slate-800 dark:stroke-violet-400"
            strokeWidth="2.5"
          />
          <circle cx="75" cy="55" r="3" className="fill-violet-500 dark:fill-violet-300" />
          {/* Pièces flottantes */}
          <circle
            cx="48"
            cy="22"
            r="9"
            className="fill-amber-200 stroke-amber-500 dark:fill-amber-900/70 dark:stroke-amber-400"
            strokeWidth="2"
          />
          <circle
            cx="68"
            cy="18"
            r="6.5"
            className="fill-emerald-200 stroke-emerald-500 dark:fill-emerald-900/70 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          {/* Étincelle */}
          <path
            d="M96 22L98 26L102 28L98 30L96 34L94 30L90 28L94 26L96 22Z"
            className="fill-violet-400 dark:fill-violet-300"
          />
        </>
      )}

      {variant === 'fixed_charges' && (
        <>
          {/* Calendrier / facture apaisé */}
          <rect
            x="28"
            y="22"
            width="58"
            height="56"
            rx="12"
            className="fill-white stroke-blue-400 dark:fill-slate-800 dark:stroke-blue-400"
            strokeWidth="2.5"
          />
          <path
            d="M28 36H86"
            className="stroke-blue-300 dark:stroke-blue-500/60"
            strokeWidth="2.5"
          />
          <rect x="40" y="16" width="6" height="12" rx="3" className="fill-blue-400" />
          <rect x="68" y="16" width="6" height="12" rx="3" className="fill-blue-400" />
          <rect
            x="38"
            y="45"
            width="28"
            height="5"
            rx="2.5"
            className="fill-slate-200 dark:fill-slate-600"
          />
          <rect
            x="38"
            y="56"
            width="20"
            height="5"
            rx="2.5"
            className="fill-slate-200 dark:fill-slate-600"
          />
          {/* Pastille coche verte */}
          <circle
            cx="84"
            cy="68"
            r="13"
            className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-900/80 dark:stroke-emerald-400"
            strokeWidth="2.5"
          />
          <path
            d="M78.5 68L82.2 71.7L89.5 64.3"
            className="stroke-emerald-600 dark:stroke-emerald-300"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {variant === 'envelopes' && (
        <>
          {/* Enveloppe arrière gauche (menthe) */}
          <rect
            x="18"
            y="36"
            width="48"
            height="34"
            rx="9"
            transform="rotate(-8 18 36)"
            className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/80 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          {/* Enveloppe arrière droite (pêche/rose) */}
          <rect
            x="54"
            y="30"
            width="48"
            height="34"
            rx="9"
            transform="rotate(8 54 30)"
            className="fill-rose-100 stroke-rose-400 dark:fill-rose-950/80 dark:stroke-rose-400"
            strokeWidth="2"
          />
          {/* Enveloppe principale avant (bleu glacier) */}
          <rect
            x="30"
            y="38"
            width="60"
            height="40"
            rx="10"
            className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/90 dark:stroke-sky-400"
            strokeWidth="2.5"
          />
          <path
            d="M32 42L60 61L88 42"
            className="stroke-sky-500 dark:stroke-sky-400"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Étincelle */}
          <path
            d="M60 14L62 19L67 21L62 23L60 28L58 23L53 21L58 19L60 14Z"
            className="fill-amber-400 dark:fill-amber-300"
          />
        </>
      )}

      {variant === 'savings' && (
        <>
          {/* Bocal d'épargne */}
          <rect
            x="38"
            y="36"
            width="44"
            height="44"
            rx="14"
            className="fill-emerald-100/90 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400"
            strokeWidth="2.5"
          />
          <rect
            x="44"
            y="29"
            width="32"
            height="8"
            rx="4"
            className="fill-emerald-200 stroke-emerald-500 dark:fill-emerald-900 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          {/* Plante qui pousse */}
          <path
            d="M60 66V44"
            className="stroke-emerald-600 dark:stroke-emerald-300"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M60 54C52 54 48 48 48 44C54 44 60 48 60 54Z"
            className="fill-emerald-400 dark:fill-emerald-500"
          />
          <path
            d="M60 48C68 48 72 42 72 38C66 38 60 42 60 48Z"
            className="fill-teal-400 dark:fill-teal-400"
          />
          {/* Pièce qui tombe */}
          <circle
            cx="60"
            cy="18"
            r="6"
            className="fill-amber-200 stroke-amber-500 dark:fill-amber-900/80 dark:stroke-amber-400"
            strokeWidth="2"
          />
        </>
      )}

      {variant === 'trends' && (
        <>
          {/* Carte graphique */}
          <rect
            x="22"
            y="24"
            width="76"
            height="54"
            rx="12"
            className="fill-white stroke-violet-300 dark:fill-slate-800 dark:stroke-violet-500/70"
            strokeWidth="2.5"
          />
          {/* Courbe douce */}
          <path
            d="M32 62L48 50L62 55L84 36"
            className="stroke-violet-500 dark:stroke-violet-400"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="50" r="3.5" className="fill-sky-400" />
          <circle cx="62" cy="55" r="3.5" className="fill-emerald-400" />
          <circle cx="84" cy="36" r="4.5" className="fill-violet-500 dark:fill-violet-300" />
          {/* Étincelle */}
          <path
            d="M94 14L96 18L100 20L96 22L94 26L92 22L88 20L92 18L94 14Z"
            className="fill-amber-400 dark:fill-amber-300"
          />
        </>
      )}
    </svg>
  );
}

```

---

## `frontend/src/components/ui/ErrorBoundary.tsx`

```tsx
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { translate } from '../../i18n';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Barrière d'erreur React globale (modes clair & sombre) évitant tout écran blanc
 * en cas d'exception inattendue et proposant un rechargement sécurisé sans exposer de stacktrace.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info.componentStack);
    }
  }

  private handleReload = (): void => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
      return;
    }
    window.location.reload();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="flex min-h-[60vh] flex-col items-center justify-center bg-eparnio-bg px-6 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100"
      >
        <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-2xl dark:bg-rose-950/50">
            ⚠️
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {this.props.fallbackTitle ?? translate('common.errorBoundary.title')}
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {translate('common.errorBoundary.description')}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-5 w-full rounded-2xl bg-eparnio-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
          >
            {translate('common.errorBoundary.reload')}
          </button>
        </div>
      </div>
    );
  }
}

```

---

## `frontend/src/components/ui/ListFilterBar.tsx`

```tsx
import { Search, X } from 'lucide-react';

export interface FilterOption {
  value: string;
  label: string;
}

export interface ListFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  sortOptions: FilterOption[];
  sortBy: string;
  onSortChange: (value: string) => void;
  filterPills?: FilterOption[];
  filterValue?: string;
  onFilterChange?: (value: string) => void;
  isFilterActive: boolean;
  resultCount: number;
  resultTotalFormatted: string;
  onReset: () => void;
}

/**
 * Barre de recherche, tri et filtres rapides Mobile-First réutilisable
 * pour les listes de dépenses fixes et variables.
 */
export function ListFilterBar({
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Rechercher…',
  sortOptions,
  sortBy,
  onSortChange,
  filterPills,
  filterValue,
  onFilterChange,
  isFilterActive,
  resultCount,
  resultTotalFormatted,
  onReset
}: ListFilterBarProps) {
  return (
    <div className="space-y-2">
      {/* Recherche */}
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-slate-800 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Effacer la recherche"
            className="absolute right-2.5 rounded-full p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Pills de filtre (statut ou membre) */}
      {filterPills && filterPills.length > 0 && onFilterChange ? (
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {filterPills.map((pill) => {
            const active = filterValue === pill.value;
            return (
              <button
                key={pill.value}
                type="button"
                onClick={() => onFilterChange(pill.value)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Pills de tri */}
      <div className="flex gap-1.5 overflow-x-auto px-0.5 py-1 no-scrollbar">
        {sortOptions.map((option) => {
          const active = sortBy === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSortChange(option.value)}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                active
                  ? 'border-violet-300 bg-violet-100 text-[#7C3AED] dark:border-violet-700 dark:bg-violet-950/70 dark:text-violet-200'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Sous-total dynamique quand un filtre est actif */}
      {isFilterActive ? (
        <div className="flex items-center justify-between rounded-xl bg-violet-50 px-3 py-1.5 text-xs text-violet-800 dark:bg-violet-950/40 dark:text-violet-200">
          <span className="font-medium">
            {resultCount} {resultCount > 1 ? 'éléments' : 'élément'} · Total :{' '}
            <strong className="tabular-nums">{resultTotalFormatted}</strong>
          </span>
          <button
            type="button"
            onClick={onReset}
            className="font-semibold underline underline-offset-2 hover:text-violet-600"
          >
            Réinitialiser
          </button>
        </div>
      ) : null}
    </div>
  );
}

```

---

## `frontend/src/components/ui/MicroCoachTip.tsx`

```tsx
import { Lightbulb, X } from 'lucide-react';
import { useTranslation } from '../../i18n';

export interface MicroCoachTipProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss: () => void;
  className?: string;
  testId?: string;
}

/**
 * Pilule/carte discrète de micro-coach contextuel « Just-in-Time ».
 * Non bloquante, accessible (bouton fermer >= 44x44px), compatible thèmes clair/sombre.
 */
export function MicroCoachTip({
  message,
  actionLabel,
  onAction,
  onDismiss,
  className = '',
  testId = 'micro-coach-tip'
}: MicroCoachTipProps) {
  const { t } = useTranslation('microCoach');

  const handleActionClick = () => {
    onDismiss();
    onAction?.();
  };

  return (
    <aside
      role="status"
      aria-live="polite"
      data-testid={testId}
      className={`flex items-center gap-2.5 rounded-2xl border border-violet-200/80 bg-violet-50/90 px-3 py-2 text-xs text-slate-700 shadow-sm transition-opacity duration-200 motion-reduce:transition-none dark:border-violet-800/60 dark:bg-violet-950/50 dark:text-slate-200 ${className}`.trim()}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-eparnio-violet dark:bg-violet-900/70 dark:text-violet-300"
        aria-hidden="true"
      >
        <Lightbulb className="h-4 w-4" />
      </span>

      <div className="min-w-0 flex-1 leading-snug">
        <p className="font-medium">{message}</p>
        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={handleActionClick}
            className="mt-1 inline-flex items-center font-semibold text-eparnio-violet underline decoration-violet-300 underline-offset-2 hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label={t('dismissAria')}
        className="-mr-1.5 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-violet-100/80 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-violet-900/50 dark:hover:text-slate-200"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}

```

---

## `frontend/src/components/ui/MilestoneProgressBar.tsx`

```tsx
export interface MilestoneProgressBarProps {
  value: number;
  max: number;
  color?: string;
  label?: string;
  className?: string;
  segments?: readonly number[];
}

const DEFAULT_SEGMENTS = [25, 50, 75, 100] as const;

export interface NextMilestoneInfo {
  percent: number;
  remainingAmount: number;
}

/**
 * Calcule le prochain palier à franchir (25 / 50 / 75 / 100 %) et le montant restant.
 * Retourne null si l'objectif est invalide (max <= 0) ou déjà atteint (>= 100 %).
 */
export function getNextMilestone(
  value: number,
  max: number,
  segments: readonly number[] = DEFAULT_SEGMENTS
): NextMilestoneInfo | null {
  if (max <= 0 || value >= max) {
    return null;
  }

  const safeValue = Math.max(0, value);
  const currentPercent = (safeValue / max) * 100;

  for (const milestone of segments) {
    if (currentPercent < milestone) {
      const targetAtMilestone = (max * milestone) / 100;
      const remainingAmount = Math.max(0, Math.round((targetAtMilestone - safeValue) * 100) / 100);
      if (remainingAmount > 0) {
        return { percent: milestone, remainingAmount };
      }
    }
  }

  return null;
}

/**
 * Barre de progression segmentée en 4 paliers (25 %, 50 %, 75 %, 100 %)
 * pour matérialiser l'avancement d'un sinking fund / objectif d'épargne étape par étape.
 */
export function MilestoneProgressBar({
  value,
  max,
  color = '#7C3AED',
  label,
  className = '',
  segments = DEFAULT_SEGMENTS
}: MilestoneProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={`flex h-2 w-full items-center gap-1.5 ${className}`.trim()}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {segments.map((endPercent, index) => {
        const startPercent = index === 0 ? 0 : segments[index - 1];
        const span = Math.max(1, endPercent - startPercent);
        const segmentFill = Math.min(100, Math.max(0, ((percentage - startPercent) / span) * 100));
        const isReached = percentage >= endPercent;

        return (
          <div
            key={endPercent}
            data-testid={`milestone-segment-${endPercent}`}
            data-reached={isReached ? 'true' : 'false'}
            className="h-full flex-1 overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-slate-700"
          >
            <div
              className="h-full rounded-full transition-[width,background-color] duration-500 ease-out motion-reduce:transition-none"
              style={{
                width: `${segmentFill}%`,
                backgroundColor: color
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

```

---

## `frontend/src/components/ui/NumericKeypad.tsx`

```tsx
import { Delete } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

export interface NumericKeypadProps {
  value: string;
  onChange: (nextValue: string) => void;
}

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', 'backspace'] as const;
const OPERATOR_KEYS = ['+', '−', '×', '÷', '='] as const;

/**
 * Évalue une expression arithmétique simple (+, -, *, /) sans `eval`,
 * avec priorité opératoire, arrondi à 2 décimales et gestion de la division par zéro.
 */
export function evaluateArithmeticExpression(raw: string): number | null {
  const normalized = raw
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/');

  if (!normalized) return null;

  const tokens = normalized.match(/\d+(?:\.\d+)?|[+\-*/]/g);
  if (!tokens || tokens.join('') !== normalized) {
    return null;
  }

  const values: number[] = [];
  const ops: string[] = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (i % 2 === 0) {
      const num = Number.parseFloat(token);
      if (!Number.isFinite(num)) return null;
      values.push(num);
    } else {
      if (!['+', '-', '*', '/'].includes(token)) return null;
      ops.push(token);
    }
  }

  if (values.length !== ops.length + 1) {
    return null;
  }

  // Passe 1 : multiplications et divisions
  const pass1Values: number[] = [values[0]];
  const pass1Ops: string[] = [];

  for (let i = 0; i < ops.length; i += 1) {
    const op = ops[i];
    const nextVal = values[i + 1];
    if (op === '*' || op === '/') {
      const prev = pass1Values.pop()!;
      if (op === '/' && nextVal === 0) {
        return null;
      }
      pass1Values.push(op === '*' ? prev * nextVal : prev / nextVal);
    } else {
      pass1Ops.push(op);
      pass1Values.push(nextVal);
    }
  }

  // Passe 2 : additions et soustractions
  let result = pass1Values[0];
  for (let i = 0; i < pass1Ops.length; i += 1) {
    result = pass1Ops[i] === '+' ? result + pass1Values[i + 1] : result - pass1Values[i + 1];
  }

  if (!Number.isFinite(result)) return null;
  const clamped = Math.max(0, result);
  return Math.round((clamped + Number.EPSILON) * 100) / 100;
}

/**
 * Applique une touche du pavé numérique tactile (`0-9`, `,`, `backspace`)
 * avec contrainte à 2 décimales et 7 chiffres entiers maximum.
 */
export function applyKeypadInput(current: string, key: string): string {
  if (key === 'backspace') {
    return current.slice(0, -1);
  }

  const normalizedKey = key === '.' ? ',' : key;

  if (normalizedKey === ',') {
    if (current.includes(',')) return current;
    return current === '' ? '0,' : `${current},`;
  }

  if (!/^\d$/.test(normalizedKey)) {
    return current;
  }

  if (current === '0') {
    return normalizedKey;
  }

  const [, decimals] = current.split(',');
  if (decimals !== undefined && decimals.length >= 2) {
    return current;
  }

  const [integerPart = ''] = current.split(',');
  if (decimals === undefined && integerPart.length >= 7) {
    return current;
  }

  return `${current}${normalizedKey}`;
}

/**
 * Convertit une saisie textuelle (`"1 234,50"` ou `"1234.5"`) en nombre positif.
 */
export function parseAmountString(value: string): number {
  const normalized = value.replace(/\s+/g, '').replace(',', '.');
  if (!normalized || normalized === '.') return 0;
  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.round((parsed + Number.EPSILON) * 100) / 100;
}

/**
 * Convertit un nombre en chaîne adaptée au pavé numérique (ex. `19.99` -> `"19,99"`).
 */
export function formatAmountToKeypadString(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '';
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2).replace('.', ',');
}

/**
 * Nettoie une saisie clavier libre en montant décimal à virgule (2 décimales max, 7 entiers).
 */
export function sanitizeTypedAmount(raw: string): string {
  const cleaned = raw.replace(/\./g, ',').replace(/[^\d,]/g, '');
  const firstComma = cleaned.indexOf(',');
  if (firstComma === -1) {
    return cleaned.slice(0, 7);
  }
  const intPart = cleaned.slice(0, firstComma).slice(0, 7) || '0';
  const decPart = cleaned.slice(firstComma + 1).replace(/,/g, '').slice(0, 2);
  return `${intPart},${decPart}`;
}

/**
 * Pavé numérique ergonomique Mobile-First conçu pour une saisie rapide au pouce.
 */
export function NumericKeypad({ value, onChange }: NumericKeypadProps) {
  const { t } = useTranslation('common');
  const [expression, setExpression] = useState('');

  const handleOperator = (op: (typeof OPERATOR_KEYS)[number]) => {
    triggerHaptic('light');
    if (op === '=') {
      if (!expression) return;
      const fullExpr = `${expression}${value || '0'}`;
      const evaluated = evaluateArithmeticExpression(fullExpr);
      setExpression('');
      if (evaluated !== null) {
        onChange(formatAmountToKeypadString(evaluated) || '0');
      }
      return;
    }

    const currentPart = value || '0';
    setExpression((prev) => `${prev}${currentPart} ${op} `);
    onChange('');
  };

  return (
    <div
      role="group"
      aria-label={t('keypad.groupAria')}
      className="space-y-2 rounded-2xl bg-slate-100/90 p-2 dark:bg-slate-800/70"
    >
      {expression && (
        <p
          aria-live="polite"
          className="px-2 text-right text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400"
        >
          {expression}
          {value}
        </p>
      )}

      <div className="grid grid-cols-5 gap-1.5">
        {OPERATOR_KEYS.map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => handleOperator(op)}
            aria-label={t('keypad.operatorAria', { op })}
            className={`flex min-h-9 items-center justify-center rounded-xl text-sm font-bold transition-transform active:scale-95 ${
              op === '='
                ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                : 'bg-white/80 text-slate-700 shadow-sm hover:bg-white dark:bg-slate-700/80 dark:text-slate-100'
            }`}
          >
            {op}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {KEYPAD_KEYS.map((key) => {
          const isBackspace = key === 'backspace';
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                triggerHaptic('light');
                onChange(applyKeypadInput(value, key));
              }}
              aria-label={isBackspace ? t('keypad.backspaceAria') : t('keypad.digitAria', { key })}
              className="flex min-h-11 items-center justify-center rounded-xl bg-white text-base font-bold tabular-nums text-slate-900 shadow-sm transition-transform active:scale-95 active:bg-slate-50 dark:bg-slate-800 dark:text-slate-50 dark:active:bg-slate-700"
            >
              {isBackspace ? (
                <Delete className="h-5 w-5 text-slate-600 dark:text-slate-300" aria-hidden="true" />
              ) : (
                key
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/PastelEnvelopeCard.tsx`

```tsx
import { type CSSProperties, type TouchEvent, useRef } from 'react';
import { EPARNIO_COLORS } from '../../styles/designTokens';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

const LONG_PRESS_DELAY_MS = 450;

export interface PastelTheme {
  background: string;
  darkBackground: string;
  darkBorder: string;
  ring: string;
}

const PASTEL_THEME_MAP: Record<string, PastelTheme> = {
  '#16A34A': {
    background: '#CBEAD6',
    darkBackground: '#132A22',
    darkBorder: 'rgba(52, 211, 153, 0.22)',
    ring: '#16A34A'
  },
  '#34D399': {
    background: '#CBEAD6',
    darkBackground: '#132A22',
    darkBorder: 'rgba(52, 211, 153, 0.22)',
    ring: '#15803D'
  },
  '#6EE7B7': {
    background: '#CBEAD6',
    darkBackground: '#132A22',
    darkBorder: 'rgba(52, 211, 153, 0.22)',
    ring: '#16A34A'
  },
  '#38BDF8': {
    background: '#D6F0F3',
    darkBackground: '#0F2733',
    darkBorder: 'rgba(56, 189, 248, 0.24)',
    ring: '#0EA5E9'
  },
  '#075985': {
    background: '#D6F0F3',
    darkBackground: '#0F2733',
    darkBorder: 'rgba(56, 189, 248, 0.24)',
    ring: '#0284C7'
  },
  '#F472B6': {
    background: '#F8D4E6',
    darkBackground: '#2F1927',
    darkBorder: 'rgba(244, 114, 182, 0.24)',
    ring: '#EC4899'
  },
  '#F87171': {
    background: '#F8D4E6',
    darkBackground: '#2F1927',
    darkBorder: 'rgba(244, 114, 182, 0.24)',
    ring: '#EC4899'
  },
  '#FCE96A': {
    background: '#FEF0C7',
    darkBackground: '#2E2412',
    darkBorder: 'rgba(245, 158, 11, 0.25)',
    ring: '#F59E0B'
  },
  '#FB923C': {
    background: '#FEF0C7',
    darkBackground: '#2E2412',
    darkBorder: 'rgba(245, 158, 11, 0.25)',
    ring: '#F59E0B'
  },
  '#4F46E5': {
    background: '#EDE9FE',
    darkBackground: '#221B3A',
    darkBorder: 'rgba(139, 92, 246, 0.26)',
    ring: '#7C3AED'
  },
  '#E879F9': {
    background: '#EDE9FE',
    darkBackground: '#221B3A',
    darkBorder: 'rgba(139, 92, 246, 0.26)',
    ring: '#7C3AED'
  }
};

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return {
    h,
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * Associe une couleur d'enveloppe à son thème pastel Finzee (Menthe, Glacier, Rose, Vanille, Lavande),
 * avec variante nocturne apaisée pour le mode sombre.
 * Pour les couleurs hexadécimales personnalisées hors palette, normalise la saturation et la
 * luminosité en HSL afin de garantir un contraste lisible en modes clair et sombre.
 */
export function resolvePastelTheme(color: string): PastelTheme {
  const normalized = color.trim().toUpperCase();
  if (PASTEL_THEME_MAP[normalized]) {
    return PASTEL_THEME_MAP[normalized];
  }
  if (/^#[0-9A-F]{6}$/.test(normalized)) {
    const { h, s } = hexToHsl(normalized);
    const isNeutral = s < 8;
    const bgS = isNeutral ? 10 : Math.min(55, Math.max(35, s));
    const darkS = isNeutral ? 10 : Math.min(45, Math.max(30, s));
    const ringS = isNeutral ? 12 : Math.min(75, Math.max(55, s));
    return {
      background: `hsl(${h}, ${bgS}%, 90%)`,
      darkBackground: `hsl(${h}, ${darkS}%, 15%)`,
      darkBorder: `hsla(${h}, ${Math.min(60, Math.max(20, ringS))}%, 60%, 0.25)`,
      ring: `hsl(${h}, ${ringS}%, 45%)`
    };
  }
  return {
    background: '#D6F0F3',
    darkBackground: '#0F2733',
    darkBorder: 'rgba(56, 189, 248, 0.24)',
    ring: '#0EA5E9'
  };
}

export interface PastelEnvelopeCardProps {
  envelope: EnvelopeItem;
  onSelect: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
}

/**
 * Tuile pastel 2 colonnes d'une enveloppe variable (calibrée sur Finzee)
 * avec mini anneau de progression SVG autour de l'emoji et lignes Montant / Restant.
 */
export function PastelEnvelopeCard({
  envelope,
  onSelect,
  onQuickAddExpense,
  onCoverOverspend
}: PastelEnvelopeCardProps) {
  const { t } = useTranslation('envelopes');
  const longPressTimerRef = useRef<number | null>(null);
  const longPressTriggeredRef = useRef(false);
  const touchStartPosRef = useRef<{ x: number; y: number } | null>(null);

  const clearLongPress = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    touchStartPosRef.current = null;
  };

  const handleTouchStart = (event: TouchEvent<HTMLButtonElement>) => {
    if (!onQuickAddExpense || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touch) return;
    longPressTriggeredRef.current = false;
    touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      longPressTimerRef.current = null;
      triggerHaptic('medium');
      onQuickAddExpense(envelope);
    }, LONG_PRESS_DELAY_MS);
  };

  const handleTouchMove = (event: TouchEvent<HTMLButtonElement>) => {
    const start = touchStartPosRef.current;
    const touch = event.touches[0];
    if (!start || !touch) return;
    if (Math.hypot(touch.clientX - start.x, touch.clientY - start.y) > 10) {
      clearLongPress();
    }
  };

  const handleCardClick = () => {
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false;
      return;
    }
    onSelect(envelope);
  };
  const theme = resolvePastelTheme(envelope.color);
  const rollover = envelope.rolloverAmount ?? 0;
  const available = Math.round((envelope.allocatedAmount + rollover) * 100) / 100;
  const remaining = Math.round((available - envelope.spentOrPaidAmount) * 100) / 100;

  const usageRatio =
    available > 0
      ? envelope.spentOrPaidAmount / available
      : envelope.spentOrPaidAmount > 0
        ? 1
        : 0;

  const clampedProgress = Math.min(1, Math.max(0, usageRatio));
  const isOverBudget = remaining < 0;
  const isWarning = !isOverBudget && usageRatio >= 0.7;
  const isAlert = isOverBudget || usageRatio >= 0.95;

  const ringStrokeColor = isAlert
    ? EPARNIO_COLORS.danger
    : isWarning
      ? EPARNIO_COLORS.warning
      : theme.ring;

  const ringSize = 44;
  const strokeWidth = 4;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedProgress);

  return (
    <div
      style={
        {
          '--eparnio-pastel-bg': theme.background,
          '--eparnio-pastel-dark-bg': theme.darkBackground,
          '--eparnio-pastel-dark-border': theme.darkBorder
        } as CSSProperties
      }
      className="relative flex min-h-11 w-full flex-col justify-between gap-2.5 rounded-2xl border border-transparent [background-color:var(--eparnio-pastel-bg)] p-3.5 text-left shadow-card transition-transform dark:[background-color:var(--eparnio-pastel-dark-bg)] dark:[border-color:var(--eparnio-pastel-dark-border)]"
    >
      <button
        type="button"
        onClick={handleCardClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={clearLongPress}
        onTouchCancel={clearLongPress}
        aria-label={t('openEnvelopeAria', { name: envelope.name })}
        className="flex w-full flex-col justify-between gap-3 text-left active:scale-[0.98]"
      >
      <div className="flex items-center gap-2.5">
        <div
          className="relative flex shrink-0 items-center justify-center"
          style={{ width: ringSize, height: ringSize }}
          aria-hidden="true"
        >
          <svg
            width={ringSize}
            height={ringSize}
            viewBox={`0 0 ${ringSize} ${ringSize}`}
            className="-rotate-90"
          >
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.75)"
              className="dark:opacity-25"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke={ringStrokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg shadow-sm dark:bg-slate-900/90">
            {envelope.icon}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-sm font-bold leading-tight text-slate-900 dark:text-slate-100">
            {envelope.name}
          </p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1">
            <span
              className={`inline-block rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                isOverBudget
                  ? 'bg-red-500/15 text-red-700 dark:bg-red-500/25 dark:text-red-300'
                  : usageRatio >= 0.85
                    ? 'bg-amber-500/20 text-amber-800 dark:bg-amber-500/25 dark:text-amber-300'
                    : 'bg-white/65 text-slate-700 dark:bg-slate-900/45 dark:text-slate-200'
              }`}
            >
              {Math.round(usageRatio * 100)} %
            </span>
            {isOverBudget ? (
              <span className="inline-block rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-500/25 dark:text-red-300">
                {t('overBudgetBadge')}
              </span>
            ) : available > 0 && Math.round(usageRatio * 100) >= 100 ? (
              <span className="inline-block rounded-full bg-slate-500/20 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-500/30 dark:text-slate-200">
                {t('emptyBadge')}
              </span>
            ) : usageRatio >= 0.95 && available > 0 ? (
              <span className="inline-block rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-500/25 dark:text-amber-300">
                {t('almostEmptyBadge')}
              </span>
            ) : null}
          </div>
          {rollover !== 0 ? (
            <span
              className={`mt-0.5 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                rollover > 0
                  ? 'bg-emerald-500/15 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-300'
                  : 'bg-red-500/15 text-red-700 dark:bg-red-500/25 dark:text-red-300'
              }`}
            >
              {t('rolloverAmount', {
                sign: rollover > 0 ? '+' : '',
                amount: formatCurrency(rollover)
              })}
            </span>
          ) : null}
        </div>
      </div>

      <div className="space-y-1 text-xs">
        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-eparnio-info" aria-hidden="true" />
          <span className="truncate">{t('amount')} :</span>
          <span className="ml-auto font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {formatCurrency(envelope.allocatedAmount)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-eparnio-danger" aria-hidden="true" />
          <span className="truncate">{t('remaining')} :</span>
          <span
            className={`ml-auto font-bold tabular-nums ${
              isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            {formatCurrency(remaining)}
          </span>
        </div>
      </div>
      </button>

      {isOverBudget && onCoverOverspend && (
        <button
          type="button"
          onClick={() => onCoverOverspend(envelope)}
          className="w-full rounded-xl bg-rose-600 px-2.5 py-1.5 text-center text-[11px] font-bold text-white shadow-xs transition active:scale-95"
        >
          {t('coverOverspendCta')}
        </button>
      )}
    </div>
  );
}

```

---

## `frontend/src/components/ui/PillSelect.tsx`

```tsx
export interface PillSelectOption {
  value: string;
  label: string;
  icon?: string;
  sublabel?: string;
}

interface PillSelectProps {
  label?: string;
  options: PillSelectOption[];
  value: string;
  onChange: (value: string) => void;
  emptyOptionLabel?: string;
}

export function PillSelect({
  label,
  options,
  value,
  onChange,
  emptyOptionLabel,
}: PillSelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {label}
        </p>
      )}
      <div className="flex flex-wrap gap-1.5">
        {emptyOptionLabel !== undefined && (
          <button
            type="button"
            onClick={() => onChange('')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              value === ''
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {emptyOptionLabel}
          </button>
        )}
        {options.map((opt) => {
          const isActive = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1 ${
                isActive
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {opt.icon && <span>{opt.icon}</span>}
              <span>{opt.label}</span>
              {opt.sublabel && (
                <span
                  className={`text-[10px] tabular-nums ${
                    isActive ? 'text-violet-100' : 'text-slate-400 dark:text-slate-400'
                  }`}
                >
                  ({opt.sublabel})
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/PillarInfoPopover.tsx`

```tsx
import { Info } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export interface PillarInfoPopoverProps {
  title: string;
  description: string;
  compact?: boolean;
}

/**
 * Titre de vue centré avec icône `ⓘ` ouvrant une bulle d'aide pédagogique via l'API Popover native.
 * En mode `compact`, affiche uniquement le bouton `ⓘ` (44×44 px) pour économiser de la hauteur sur mobile.
 */
export function PillarInfoPopover({ title, description, compact = false }: PillarInfoPopoverProps) {
  const popoverId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const [fallbackOpen, setFallbackOpen] = useState(false);

  const supportsNativePopover =
    typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;

  const handleInfoClick = () => {
    if (!supportsNativePopover) {
      setFallbackOpen((prev) => !prev);
      return;
    }

    const popoverEl = popoverRef.current as (HTMLDivElement & { togglePopover?: () => void }) | null;
    if (popoverEl && typeof popoverEl.togglePopover === 'function') {
      popoverEl.togglePopover();
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex items-center justify-center gap-1">
        <button
          type="button"
          onClick={handleInfoClick}
          aria-label={`Informations sur ${title}`}
          aria-expanded={!supportsNativePopover ? fallbackOpen : undefined}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-900 transition-colors hover:bg-slate-200/60 dark:text-slate-100 dark:hover:bg-slate-800/80"
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-white dark:bg-violet-500 dark:text-white">
            <Info className="h-3 w-3" strokeWidth={2.5} />
          </span>
        </button>
        {!compact ? (
          <h1 className="-ml-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            {title}
          </h1>
        ) : null}
      </div>

      <div
        ref={popoverRef}
        id={popoverId}
        role="region"
        aria-label={`Aide ${title}`}
        {...({ popover: 'auto' } as Record<string, string>)}
        className={`mt-1 max-w-xs rounded-2xl border border-slate-200 bg-white p-3.5 text-center text-xs leading-relaxed text-slate-600 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 ${
          supportsNativePopover ? '' : fallbackOpen ? 'block' : 'hidden'
        }`.trim()}
      >
        {description}
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/ProgressBar.tsx`

```tsx
export interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  label?: string;
  className?: string;
}

/**
 * Barre de progression linéaire fine pour les objectifs d'épargne et jauges horizontales.
 */
export function ProgressBar({
  value,
  max,
  color = '#7C3AED',
  label,
  className = ''
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={`h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-slate-700 ${className}`.trim()}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-[width,background-color] duration-500 ease-out"
        style={{
          width: `${percentage}%`,
          backgroundColor: color
        }}
      />
    </div>
  );
}

```

---

## `frontend/src/components/ui/RealtimeToast.tsx`

```tsx
import { Radio, X } from 'lucide-react';
import { useEffect } from 'react';

export interface RealtimeToastProps {
  message: string | null;
  onDismiss: () => void;
  durationMs?: number;
}

/**
 * Toast discret affiché lorsqu'un autre membre effectue une action en direct
 * sur le budget actif (modes clair et sombre).
 */
export function RealtimeToast({
  message,
  onDismiss,
  durationMs = 3500
}: RealtimeToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, durationMs);
    return () => clearTimeout(timer);
  }, [message, onDismiss, durationMs]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-violet-200 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:border-violet-800/70 dark:bg-slate-900/95"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
        <Radio className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
        {message}
      </p>
      <button
        type="button"
        aria-label="Fermer la notification en direct"
        onClick={onDismiss}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

```

---

## `frontend/src/components/ui/RingGauge.tsx`

```tsx
import { EPARNIO_COLORS } from '../../styles/designTokens';
import { formatCurrency } from '../../utils/format';
import { AnimatedAmount } from './AnimatedAmount';

export interface RingGaugeProps {
  value: number;
  max: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  accentColor?: string;
}

/**
 * Jauge circulaire SVG à bords arrondis affichant le montant disponible au centre.
 */
export function RingGauge({
  value,
  max,
  label,
  size = 176,
  strokeWidth = 15,
  accentColor
}: RingGaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const dashOffset = circumference * (1 - ratio);
  const resolvedColor =
    accentColor ?? (value < 0 ? EPARNIO_COLORS.danger : EPARNIO_COLORS.info);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</p>
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`${label} : ${formatCurrency(value)}`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={EPARNIO_COLORS.track}
            strokeWidth={strokeWidth}
            className="dark:stroke-slate-700"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={resolvedColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset,stroke] duration-500 ease-out"
          />
        </svg>
        <AnimatedAmount
          value={value}
          className={`absolute px-3 text-center text-xl font-bold transition-colors duration-300 ${
            value < 0
              ? accentColor === EPARNIO_COLORS.success
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-eparnio-danger'
              : 'text-slate-900 dark:text-slate-50'
          }`}
        />
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/SectionErrorBoundary.tsx`

```tsx
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { translate } from '../../i18n';

export interface SectionErrorBoundaryProps {
  children: ReactNode;
  variant?: 'tab' | 'widget';
  sectionLabel?: string;
  resetKey?: string | number;
  onRetry?: () => void;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  retryCount: number;
}

/**
 * Barrière d'erreur granulaire par onglet ou widget analytique (Recharts, calendrier, patrimoine).
 * Isole les erreurs ponctuelles sans bloquer la navigation ni la saisie d'une dépense,
 * et propose un bouton « Réessayer » pour remonter uniquement le bloc concerné.
 */
export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  public state: SectionErrorBoundaryState = { hasError: false, retryCount: 0 };

  public static getDerivedStateFromError(): Partial<SectionErrorBoundaryState> {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      const scope = this.props.sectionLabel ?? this.props.variant ?? 'section';
      console.error(`[SectionErrorBoundary:${scope}]`, error, info.componentStack);
    }
  }

  public componentDidUpdate(prevProps: SectionErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = (): void => {
    this.setState((prev) => ({ hasError: false, retryCount: prev.retryCount + 1 }));
    this.props.onRetry?.();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isTab = this.props.variant === 'tab';
    const title = this.props.sectionLabel
      ? translate('common.errorBoundary.sectionTitleNamed', { section: this.props.sectionLabel })
      : isTab
        ? translate('common.errorBoundary.tabTitle')
        : translate('common.errorBoundary.widgetTitle');

    return (
      <div
        role="alert"
        className={`rounded-3xl border border-rose-200/80 bg-white shadow-card dark:border-rose-900/50 dark:bg-slate-900 ${
          isTab ? 'my-4 px-5 py-8 text-center' : 'p-4'
        }`}
      >
        <div
          className={
            isTab ? 'mx-auto flex max-w-xs flex-col items-center gap-3' : 'flex items-start gap-3'
          }
        >
          <span
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 ${
              isTab ? 'h-12 w-12' : 'h-10 w-10'
            }`}
          >
            <AlertTriangle className={isTab ? 'h-6 w-6' : 'h-5 w-5'} />
          </span>

          <div className={isTab ? 'space-y-1.5' : 'min-w-0 flex-1 space-y-1'}>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {translate('common.errorBoundary.sectionDescription')}
            </p>
            <div className={isTab ? 'pt-2' : 'pt-1.5'}>
              <button
                type="button"
                onClick={this.handleRetry}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-eparnio-blue px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{translate('common.errorBoundary.retry')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

```

---

## `frontend/src/components/ui/Skeleton.tsx`

```tsx
export interface SkeletonProps {
  className?: string;
}

/**
 * Placeholder animé léger (modes clair & sombre) remplaçant les textes « Chargement… ».
 */
export function Skeleton({ className = 'h-4 w-full' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800 ${className}`}
    />
  );
}

```

---

## `frontend/src/components/ui/StoryDeck.tsx`

```tsx
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, type TouchEvent, useRef } from 'react';

export type StoryTone = 'emerald' | 'sky' | 'amber' | 'violet';

export interface StorySlide {
  id: string;
  tone: StoryTone;
  eyebrow?: string;
  title: string;
  content: ReactNode;
}

export interface StoryDeckProps {
  slides: readonly StorySlide[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  finalAction?: ReactNode;
  prevLabel?: string;
  nextLabel?: string;
}

const TONE_STYLES: Record<StoryTone, string> = {
  emerald:
    'border-emerald-200/80 bg-gradient-to-b from-emerald-50/90 via-white to-white dark:border-emerald-900/60 dark:from-emerald-950/50 dark:via-slate-900 dark:to-slate-900',
  sky: 'border-sky-200/80 bg-gradient-to-b from-sky-50/90 via-white to-white dark:border-sky-900/60 dark:from-sky-950/50 dark:via-slate-900 dark:to-slate-900',
  amber:
    'border-amber-200/80 bg-gradient-to-b from-amber-50/90 via-white to-white dark:border-amber-900/60 dark:from-amber-950/50 dark:via-slate-900 dark:to-slate-900',
  violet:
    'border-violet-200/80 bg-gradient-to-b from-violet-50/90 via-white to-white dark:border-violet-900/60 dark:from-violet-950/50 dark:via-slate-900 dark:to-slate-900'
};

const SWIPE_THRESHOLD_PX = 40;

/**
 * Conteneur de cartes swipables au format « Stories » (barre de progression segmentée,
 * swipe horizontal, clavier et boutons Précédent / Suivant).
 */
export function StoryDeck({
  slides,
  activeIndex,
  onChangeIndex,
  finalAction,
  prevLabel = 'Précédent',
  nextLabel = 'Suivant'
}: StoryDeckProps) {
  const touchStartXRef = useRef<number | null>(null);
  const clampedIndex = Math.max(0, Math.min(activeIndex, slides.length - 1));
  const currentSlide = slides[clampedIndex];

  if (!currentSlide) return null;

  const isFirst = clampedIndex === 0;
  const isLast = clampedIndex === slides.length - 1;

  const goPrev = () => {
    if (!isFirst) onChangeIndex(clampedIndex - 1);
  };

  const goNext = () => {
    if (!isLast) onChangeIndex(clampedIndex + 1);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartXRef.current;
      if (deltaX <= -SWIPE_THRESHOLD_PX) {
        goNext();
      } else if (deltaX >= SWIPE_THRESHOLD_PX) {
        goPrev();
      }
    }
    touchStartXRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <div
      data-testid="story-deck"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="space-y-4 focus:outline-none"
    >
      {/* Barre de progression segmentée */}
      <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={clampedIndex + 1} aria-valuemin={1} aria-valuemax={slides.length}>
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`${index + 1} / ${slides.length} — ${slide.title}`}
            onClick={() => onChangeIndex(index)}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
          >
            <span
              className={`block h-full rounded-full transition-all duration-200 ${
                index <= clampedIndex
                  ? 'w-full bg-violet-600 dark:bg-violet-400'
                  : 'w-0 bg-transparent'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Carte Story active */}
      <div
        key={currentSlide.id}
        data-testid={`story-slide-${currentSlide.id}`}
        className={`animate-eparnio-fade-in min-h-[260px] rounded-3xl border p-5 shadow-sm ${TONE_STYLES[currentSlide.tone]}`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          {currentSlide.eyebrow ? (
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {currentSlide.eyebrow}
            </span>
          ) : (
            <span />
          )}
          <span className="text-[11px] font-semibold tabular-nums text-slate-400 dark:text-slate-500">
            {clampedIndex + 1} / {slides.length}
          </span>
        </div>

        <h3 className="mb-4 text-lg font-extrabold text-slate-900 dark:text-slate-50">
          {currentSlide.title}
        </h3>

        <div>{currentSlide.content}</div>
      </div>

      {/* Barre de navigation inférieure */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          className="inline-flex min-h-11 items-center gap-1 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>{prevLabel}</span>
        </button>

        {isLast && finalAction ? (
          <div className="flex-1">{finalAction}</div>
        ) : (
          <button
            type="button"
            onClick={goNext}
            disabled={isLast}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-2xl bg-[#1D7DFA] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 disabled:opacity-40"
          >
            <span>{nextLabel}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/TabSkeleton.tsx`

```tsx
/**
 * Skeleton léger affiché pendant le chargement à la demande d'un onglet ou d'une sous-vue.
 */
export function TabSkeleton() {
  return (
    <div
      className="space-y-4 py-1 animate-pulse"
      role="status"
      aria-live="polite"
      aria-label="Chargement..."
    >
      <div className="h-44 w-full rounded-3xl bg-white/80 p-5 shadow-card dark:bg-slate-900/80">
        <div className="h-3.5 w-28 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 flex items-center justify-center">
          <div className="h-24 w-24 rounded-full bg-slate-200/80 dark:bg-slate-800" />
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="h-3.5 w-36 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-16 w-full rounded-2xl bg-white/80 shadow-card dark:bg-slate-900/80" />
        <div className="h-16 w-full rounded-2xl bg-white/80 shadow-card dark:bg-slate-900/80" />
      </div>
    </div>
  );
}

```

---

## `frontend/src/components/ui/TagInput.tsx`

```tsx
import { Hash, Plus, X } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';

export interface TagInputProps {
  tags: string[];
  onChange: (nextTags: string[]) => void;
  suggestions?: string[];
  maxTags?: number;
}

function normalizeTag(raw: string): string {
  return raw.replace(/^#+/, '').trim().toLowerCase().replace(/\s+/g, '-');
}

export function TagInput({
  tags,
  onChange,
  suggestions = [],
  maxTags = 5
}: TagInputProps) {
  const [draft, setDraft] = useState('');

  const addTag = (raw: string) => {
    const clean = normalizeTag(raw);
    if (!clean || tags.includes(clean) || tags.length >= maxTags) {
      setDraft('');
      return;
    }
    onChange([...tags, clean]);
    setDraft('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addTag(draft);
    }
  };

  const availableSuggestions = suggestions
    .filter((s) => !tags.includes(s))
    .slice(0, 6);

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-3.5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Tags (optionnel)
        </span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">
          {tags.length}/{maxTags}
        </span>
      </div>

      {tags.length > 0 && (
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
            >
              #{tag}
              <button
                type="button"
                onClick={() => onChange(tags.filter((t) => t !== tag))}
                aria-label={`Retirer le tag ${tag}`}
                className="rounded-full p-0.5 hover:bg-violet-200/60 dark:hover:bg-violet-900/60"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {tags.length < maxTags && (
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Hash
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="vacances-ete, remboursable..."
              aria-label="Ajouter un tag"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-7 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <button
            type="button"
            onClick={() => addTag(draft)}
            disabled={!normalizeTag(draft)}
            aria-label="Valider le tag"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      )}

      {availableSuggestions.length > 0 && tags.length < maxTags && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {availableSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addTag(suggestion)}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              + #{suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

```
