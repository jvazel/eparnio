import { CreditCard, Mail, PieChart, PiggyBank, Wallet, type LucideIcon } from 'lucide-react';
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
}

/**
 * Barre de navigation inférieure fixe à 5 onglets (onglet actif en violet #7C3AED).
 */
export function BottomNav({ activeTab, onChange, badges }: BottomNavProps) {
  const { t } = useTranslation('common');

  return (
    <nav
      aria-label={t('nav.mainAria')}
      className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-slate-100 bg-white pb-safe shadow-[0_-4px_20px_-2px_rgba(15,23,42,0.05)] dark:border-slate-800 dark:bg-slate-900"
    >
      <ul className="grid grid-cols-5">
        {BOTTOM_NAV_ITEMS.map((item) => {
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
            <li key={item.id}>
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
                className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${
                  isActive
                    ? 'font-semibold text-eparnio-violet dark:text-violet-400'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <span
                  className={`relative inline-flex items-center justify-center rounded-full px-3 py-0.5 transition-colors ${
                    isActive ? 'bg-violet-50 dark:bg-violet-950/50' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
                  {badgeSeverity ? (
                    <span
                      aria-hidden="true"
                      data-testid={`nav-badge-${item.id}`}
                      data-severity={badgeSeverity}
                      className={`absolute right-2 top-0 h-2 w-2 rounded-full ring-2 ring-white dark:ring-slate-900 ${
                        badgeSeverity === 'danger' ? 'bg-rose-500' : 'bg-amber-500'
                      }`}
                    />
                  ) : null}
                </span>
                <span>{tabLabel}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
