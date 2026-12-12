import { CreditCard, Mail, PieChart, PiggyBank, Wallet, type LucideIcon } from 'lucide-react';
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
  { id: 'revenus', label: 'Revenus', icon: Wallet },
  { id: 'depenses', label: 'Dépenses', icon: CreditCard },
  { id: 'enveloppes', label: 'Enveloppes', icon: Mail },
  { id: 'epargne', label: 'Epargne', icon: PiggyBank },
  { id: 'budget', label: 'Budget', icon: PieChart }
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
    const isActive = activeTab === item.id;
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
            if (!isActive) {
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

  return (
    <nav
      aria-label={t('nav.mainAria')}
      className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-slate-100 bg-white pb-safe shadow-[0_-4px_20px_-2px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-slate-900"
    >
      {actionSlot ? (
        <>
          {/* Arche SVG sculptée englobant entièrement le bouton + */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 60"
            className="pointer-events-none absolute -top-[59px] left-1/2 z-10 h-[60px] w-[180px] -translate-x-1/2 drop-shadow-[0_-4px_6px_rgba(15,23,42,0.04)]"
          >
            <path
              d="M 0,60 C 32,60 44,48 52,30 C 59,12 72,1 90,1 C 108,1 121,12 128,30 C 136,48 148,60 180,60 Z"
              className="fill-white dark:fill-slate-900"
            />
            <path
              d="M 0,59.5 C 32,59.5 44,48 52,30 C 59,12 72,1 90,1 C 108,1 121,12 128,30 C 136,48 148,59.5 180,59.5"
              fill="none"
              strokeWidth="1.25"
              className="stroke-slate-100 dark:stroke-slate-800"
            />
          </svg>
          <div className="pointer-events-none absolute -top-[52px] left-1/2 z-30 -translate-x-1/2">
            {actionSlot}
          </div>
        </>
      ) : null}
      <ul className="relative z-20 grid grid-cols-5 px-1">{BOTTOM_NAV_ITEMS.map(renderTabItem)}</ul>
    </nav>
  );
}
