import { Bell, CreditCard, Eye, EyeOff, Search } from 'lucide-react';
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
    <header className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
      <button
        type="button"
        onClick={onProfileClick}
        aria-label={t('header.profileAria', { name: firstName })}
        className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full pr-1 text-left transition-opacity hover:opacity-90 sm:gap-3"
      >
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8B3DFF] text-xl shadow-sm"
          aria-hidden="true"
        >
          {avatarEmoji}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-slate-900 dark:text-slate-100 sm:text-base">
            {t('greeting', { name: firstName })}
          </span>
          {activeBudgetName ? (
            <span className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {activeBudgetName}
            </span>
          ) : null}
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {onSearchClick ? (
          <button
            type="button"
            onClick={onSearchClick}
            aria-label={t('header.searchAria')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:h-11 sm:w-11"
          >
            <Search className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        ) : null}

        {onTogglePrivacyMode ? (
          <button
            type="button"
            onClick={onTogglePrivacyMode}
            aria-pressed={isPrivacyMode}
            aria-label={isPrivacyMode ? t('header.showAmountsAria') : t('header.hideAmountsAria')}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-card transition-transform active:scale-95 sm:h-11 sm:w-11 ${
              isPrivacyMode
                ? 'border border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-500/60 dark:bg-violet-950/60 dark:text-violet-300'
                : 'bg-white text-slate-900 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
            }`}
          >
            {isPrivacyMode ? (
              <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </button>
        ) : null}

        {onActivityClick ? (
          <button
            type="button"
            onClick={onActivityClick}
            aria-label={t('header.activityAria')}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:h-11 sm:w-11"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:h-11 sm:w-11"
        >
          <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>
    </header>
  );
}
