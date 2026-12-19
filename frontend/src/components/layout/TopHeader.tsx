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
