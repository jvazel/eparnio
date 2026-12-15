import { type FormEvent, useState } from 'react';
import { Bell, Compass, Lightbulb, Moon, Sun } from 'lucide-react';
import { changeLanguage, useTranslation } from '../../../i18n';
import { DropdownSelect } from '../../../components/ui/DropdownSelect';
import { Button } from '../../../components/ui/Button';
import { NotificationsSettingsSection } from '../NotificationsSettingsSection';
import { useReminders } from '../../../hooks/useReminders';
import { resetAllMicroCoaches } from '../../../hooks/useMicroCoach';
import { updateMe } from '../../../services/auth.service';
import { useAuthStore } from '../../../store/useAuthStore';
import type { LanguageCode, ThemeMode, UserProfile } from '../../../types/budget.types';

export type DefaultTabValue = NonNullable<UserProfile['preferences']['defaultTab']>;

export interface ProfilePreferencesSectionProps {
  user: UserProfile | null;
  theme: ThemeMode;
  onThemeSwitch: (nextTheme: ThemeMode) => void;
  language: LanguageCode;
  onLanguageChange: (nextLanguage: LanguageCode) => void;
  defaultTab: DefaultTabValue;
  onDefaultTabChange: (nextTab: DefaultTabValue) => void;
  profileError: string | null;
  profileStatus: string | null;
  onProfileErrorChange: (error: string | null) => void;
  onProfileStatusChange: (status: string | null) => void;
  isSavingProfile: boolean;
  isPreferencesDirty: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function ProfilePreferencesSection({
  user,
  theme,
  onThemeSwitch,
  language,
  onLanguageChange,
  defaultTab,
  onDefaultTabChange,
  profileError,
  profileStatus,
  onProfileErrorChange,
  onProfileStatusChange,
  isSavingProfile,
  isPreferencesDirty,
  onSubmit
}: ProfilePreferencesSectionProps) {
  const { t } = useTranslation('authDomain');
  const { t: tCoach } = useTranslation('microCoach');
  const updateUser = useAuthStore((state) => state.updateUser);
  const [isReplayingOnboarding, setIsReplayingOnboarding] = useState(false);

  const handleReplayOnboarding = async () => {
    setIsReplayingOnboarding(true);
    try {
      const updated = await updateMe({ hasCompletedOnboarding: false });
      updateUser(updated);
    } catch {
      onProfileErrorChange(t('profileUpdateError'));
    } finally {
      setIsReplayingOnboarding(false);
    }
  };

  const {
    isSupported: isNotificationsSupported,
    enabled: remindersEnabled,
    frequency: reminderFrequency,
    enableReminders,
    disableReminders,
    setFrequency: setReminderFrequency
  } = useReminders();

  return (
    <div className="space-y-4">
      <form
        id="profile-preferences-form"
        method="post"
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
      >
        <div className="space-y-2">
          <div>
            <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              {t('profileThemeLabel')}
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => onThemeSwitch('light')}
                aria-pressed={theme === 'light'}
                className={`flex min-h-9 items-center justify-center gap-1 rounded-lg text-xs font-semibold ${
                  theme === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                {t('profileThemeLight')}
              </button>
              <button
                type="button"
                onClick={() => onThemeSwitch('dark')}
                aria-pressed={theme === 'dark'}
                className={`flex min-h-9 items-center justify-center gap-1 rounded-lg text-xs font-semibold ${
                  theme === 'dark' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                {t('profileThemeDark')}
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('profileCyclePerSpaceNote')}
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('profileLanguageLabel')}
          </span>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => {
                onLanguageChange('fr');
                changeLanguage('fr');
              }}
              aria-pressed={language === 'fr'}
              className={`flex min-h-9 items-center justify-center rounded-lg text-xs font-semibold ${
                language === 'fr' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'
              }`}
            >
              Français
            </button>
            <button
              type="button"
              onClick={() => {
                onLanguageChange('en');
                changeLanguage('en');
              }}
              aria-pressed={language === 'en'}
              className={`flex min-h-9 items-center justify-center rounded-lg text-xs font-semibold ${
                language === 'en' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500'
              }`}
            >
              English
            </button>
          </div>
        </div>

        <DropdownSelect
          label={t('profileDefaultTabLabel')}
          value={defaultTab && defaultTab !== 'revenus' ? defaultTab : 'budget'}
          onChange={(val) =>
            onDefaultTabChange(
              val as 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget'
            )
          }
          options={[
            { value: 'budget', label: t('profileTabOptionBudget'), icon: '📊' },
            { value: 'enveloppes', label: t('profileTabOptionEnveloppes'), icon: '✉️' },
            { value: 'depenses', label: t('profileTabOptionDepenses'), icon: '💳' },
            { value: 'epargne', label: t('profileTabOptionEpargne'), icon: '🐷' },
          ]}
        />

        <button
          type="button"
          onClick={() => {
            resetAllMicroCoaches(user?.id);
            onProfileStatusChange(tCoach('resetDone'));
          }}
          data-testid="reset-micro-coaches-button"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-violet-200/80 bg-violet-50/70 px-3 py-2 text-xs font-semibold text-eparnio-violet transition-colors hover:bg-violet-100/70 dark:border-violet-800/60 dark:bg-violet-950/40 dark:text-violet-300 dark:hover:bg-violet-900/50"
        >
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <span>{tCoach('resetButton')}</span>
        </button>

        <button
          type="button"
          disabled={isReplayingOnboarding}
          onClick={() => void handleReplayOnboarding()}
          data-testid="replay-onboarding-button"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>{t('profileReplayOnboardingButton')}</span>
        </button>

        {profileError ? (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {profileError}
          </p>
        ) : null}
        {profileStatus ? (
          <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {profileStatus}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="violet"
          fullWidth
          disabled={isSavingProfile || !isPreferencesDirty}
        >
          {isSavingProfile ? t('onboardingSaving') : t('profilePreferencesSaveButton')}
        </Button>
      </form>

      <NotificationsSettingsSection initialPreferences={user?.notificationPreferences} />

      {isNotificationsSupported ? (
        <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
            <Bell className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {t('profileLocalRemindersHeading')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {remindersEnabled
              ? t('profileLocalRemindersActiveDesc', {
                  frequency:
                    reminderFrequency === 'daily'
                      ? t('profileLocalRemindersFrequencyDaily')
                      : t('profileLocalRemindersFrequencyWeekly')
                })
              : t('profileLocalRemindersInactiveDesc')}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={async () => {
                if (remindersEnabled) {
                  disableReminders();
                  onProfileStatusChange(t('profileLocalRemindersDisabledStatus'));
                  return;
                }
                const ok = await enableReminders(reminderFrequency);
                if (ok) {
                  onProfileStatusChange(t('profileLocalRemindersEnabledStatus'));
                } else {
                  onProfileErrorChange(t('profileLocalRemindersDeniedError'));
                }
              }}
            >
              <Bell className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              {remindersEnabled ? t('profileLocalRemindersDisableButton') : t('profileLocalRemindersEnableButton')}
            </Button>
            {remindersEnabled ? (
              <select
                aria-label={t('profileLocalRemindersFrequencyAriaLabel')}
                value={reminderFrequency}
                onChange={(e) =>
                  setReminderFrequency(e.target.value === 'weekly' ? 'weekly' : 'daily')
                }
                className="min-h-11 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="daily">{t('profileLocalRemindersOptionDaily')}</option>
                <option value="weekly">{t('profileLocalRemindersOptionWeekly')}</option>
              </select>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
