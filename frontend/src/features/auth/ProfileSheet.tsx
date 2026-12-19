import { useQueryClient } from '@tanstack/react-query';
import { getLanguage, useTranslation } from '../../i18n';
import type { LanguageCode, ThemeMode } from '../../types/budget.types';
import { Shield, SlidersHorizontal, User } from 'lucide-react';
import { PwaDiagnosticsSheet } from '../../components/pwa/PwaDiagnosticsSheet';
import { type FormEvent, useEffect, useState } from 'react';
import packageJson from '../../../../package.json';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { getApiErrorMessage } from '../../services/api';
import { updateMe } from '../../services/auth.service';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import { ProfileIdentitySection } from './profile/ProfileIdentitySection';
import {
  type DefaultTabValue,
  ProfilePreferencesSection
} from './profile/ProfilePreferencesSection';
import { ProfileSecuritySection } from './profile/ProfileSecuritySection';

export interface ProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onProfileSaved?: () => void;
  isPrivacyMode?: boolean;
  onTogglePrivacyMode?: () => void;
}

/**
 * Tiroir de profil utilisateur (ouvert via l'avatar violet du TopHeader) :
 * édition prénom/avatar, jour de début de cycle, thème, clé de récupération, mot de passe et déconnexion.
 */
export function ProfileSheet({
  isOpen,
  onClose,
  onProfileSaved,
  isPrivacyMode = false,
  onTogglePrivacyMode
}: ProfileSheetProps) {
  const { t } = useTranslation('authDomain');
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const clearSession = useAuthStore((state) => state.clearSession);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [avatarEmoji, setAvatarEmoji] = useState(user?.avatarEmoji ?? '🧑');
  const [budgetStartDay, setBudgetStartDay] = useState<number>(
    user?.preferences.budgetStartDay ?? 1
  );
  const [theme, setTheme] = useState<ThemeMode>(user?.preferences.theme ?? 'light');
  const [language, setLanguage] = useState<LanguageCode>(
    user?.preferences.language ?? getLanguage()
  );
  const [defaultTab, setDefaultTab] = useState<DefaultTabValue>(
    user?.preferences.defaultTab ?? 'depenses'
  );
  const [profileStatus, setProfileStatus] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [activeSection, setActiveSection] = useState<'profile' | 'preferences' | 'security'>('profile');
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveSection('profile');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!user) return;
    if (isOpen) {
      setDisplayName(user.displayName);
      setAvatarEmoji(user.avatarEmoji);
      setBudgetStartDay(user.preferences.budgetStartDay);
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : user.preferences.theme);
      setLanguage(user.preferences.language ?? getLanguage());
      setDefaultTab(user.preferences.defaultTab ?? 'depenses');
      setProfileStatus(null);
      setProfileError(null);
    } else {
      const savedTheme = user.preferences.theme;
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      document.documentElement.style.colorScheme = savedTheme;
    }
  }, [isOpen, user]);

  const handleThemeSwitch = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.documentElement.style.colorScheme = nextTheme;
  };

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileStatus(null);
    setProfileError(null);

    if (!displayName.trim()) {
      setProfileError(t('profileDisplayNameRequired'));
      return;
    }

    if (!Number.isInteger(budgetStartDay) || budgetStartDay < 1 || budgetStartDay > 31) {
      setProfileError(t('profileStartDayInvalid'));
      return;
    }

    setIsSavingProfile(true);
    try {
      const updated = await updateMe({
        displayName: displayName.trim(),
        avatarEmoji,
        budgetStartDay,
        theme,
        language,
        ...(defaultTab !== (user?.preferences.defaultTab ?? 'depenses') ? { defaultTab } : {})
      });
      updateUser(updated);
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      setProfileStatus(t('profileSaved'));
      onProfileSaved?.();
      onClose();
    } catch (err) {
      setProfileError(getApiErrorMessage(err, t('profileUpdateError')));
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleLogout = () => {
    setActiveBudgetId(null);
    clearSession();
    queryClient.clear();
    onClose();
  };

  const isProfileDirty =
    displayName.trim() !== (user?.displayName ?? '') ||
    avatarEmoji !== (user?.avatarEmoji ?? '🧑');

  const isPreferencesDirty =
    theme !== (user?.preferences.theme ?? 'light') ||
    language !== (user?.preferences.language ?? getLanguage()) ||
    defaultTab !== (user?.preferences.defaultTab ?? 'depenses');

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('profileSheetTitle')}>
      <div className="space-y-4 pb-2">
        {/* Bandeau récapitulatif d'identité */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8B3DFF] text-xl shadow-sm"
              aria-hidden="true"
            >
              {avatarEmoji}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {displayName.trim() || user?.displayName || '—'}
              </p>
              {user?.email ? (
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {user.email}
                </p>
              ) : null}
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 shadow-sm dark:bg-slate-900 dark:text-slate-400">
            <img src="/icon.svg" alt="Eparnio" className="h-3.5 w-3.5 rounded" />
            v{packageJson.version}
          </span>
        </div>

        <div
          role="tablist"
          aria-label={t('profileSectionsAriaLabel')}
          className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80"
        >
          {(
            [
              { id: 'profile', label: t('profileTabProfile'), icon: User },
              { id: 'preferences', label: t('profileTabPreferences'), icon: SlidersHorizontal },
              { id: 'security', label: t('profileTabSecurity'), icon: Shield }
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const isSelected = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSection(id)}
                className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {activeSection === 'profile' ? (
          <ProfileIdentitySection
            displayName={displayName}
            onDisplayNameChange={setDisplayName}
            avatarEmoji={avatarEmoji}
            onAvatarEmojiChange={setAvatarEmoji}
            isPrivacyMode={isPrivacyMode}
            onTogglePrivacyMode={onTogglePrivacyMode}
            profileError={profileError}
            profileStatus={profileStatus}
            isSavingProfile={isSavingProfile}
            isProfileDirty={isProfileDirty}
            onSubmit={handleProfileSubmit}
            onLogout={handleLogout}
          />
        ) : null}

        {activeSection === 'preferences' ? (
          <ProfilePreferencesSection
            user={user}
            theme={theme}
            onThemeSwitch={handleThemeSwitch}
            language={language}
            onLanguageChange={setLanguage}
            defaultTab={defaultTab}
            onDefaultTabChange={setDefaultTab}
            profileError={profileError}
            profileStatus={profileStatus}
            onProfileErrorChange={setProfileError}
            onProfileStatusChange={setProfileStatus}
            isSavingProfile={isSavingProfile}
            isPreferencesDirty={isPreferencesDirty}
            onSubmit={handleProfileSubmit}
          />
        ) : null}

        {activeSection === 'security' ? (
          <ProfileSecuritySection
            isOpen={isOpen}
            onClose={onClose}
            onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
            onProfileStatusChange={setProfileStatus}
            onProfileErrorChange={setProfileError}
          />
        ) : null}
      </div>

      <PwaDiagnosticsSheet
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
      />
    </BottomSheet>
  );
}
