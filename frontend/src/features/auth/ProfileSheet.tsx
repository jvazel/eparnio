import { useQueryClient } from '@tanstack/react-query';
import { changeLanguage, getLanguage, useTranslation } from '../../i18n';
import type { LanguageCode } from '../../types/budget.types';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { NotificationsSettingsSection } from './NotificationsSettingsSection';
import { ProfileDangerZone } from './profile/ProfileDangerZone';
import {
  Bell,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  LogOut,
  Moon,
  RefreshCw,
  Shield,
  SlidersHorizontal,
  Sun,
  User
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { useReminders } from '../../hooks/useReminders';
import packageJson from '../../../../package.json';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { getApiErrorMessage } from '../../services/api';
import {
  browserSupportsWebAuthn,
  regenerateRecoveryKey,
  registerBiometrics,
  removeBiometrics,
  updateMe,
  updatePassword
} from '../../services/auth.service';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import type { ThemeMode } from '../../types/budget.types';
import { downloadRecoveryKeyFile, validateStrongPassword } from '../../utils/format';

export interface ProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onProfileSaved?: () => void;
  isPrivacyMode?: boolean;
  onTogglePrivacyMode?: () => void;
}

const PROFILE_EMOJIS = [
  '🧑', '👩', '👨', '🧔', '👩‍💻', '👨‍💻', '🦊', '🐱',
  '🐶', '🐼', '🦁', '🦉', '🚀', '🌟', '💼', '🎯'
];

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
  const setSession = useAuthStore((state) => state.setSession);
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
  const [defaultTab, setDefaultTab] = useState<NonNullable<typeof user>['preferences']['defaultTab']>(
    user?.preferences.defaultTab ?? 'depenses'
  );
  const [profileStatus, setProfileStatus] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const [generatedRecoveryKey, setGeneratedRecoveryKey] = useState<string | null>(null);
  const [recoveryKeyError, setRecoveryKeyError] = useState<string | null>(null);
  const [isRegeneratingKey, setIsRegeneratingKey] = useState(false);
  const [copiedRecoveryKey, setCopiedRecoveryKey] = useState(false);
  const [downloadedRecoveryKey, setDownloadedRecoveryKey] = useState(false);
  const [activeSection, setActiveSection] = useState<'profile' | 'preferences' | 'security'>('profile');

  useEffect(() => {
    if (isOpen) {
      setActiveSection('profile');
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && user) {
      setDisplayName(user.displayName);
      setAvatarEmoji(user.avatarEmoji);
      setBudgetStartDay(user.preferences.budgetStartDay);
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : user.preferences.theme);
      setDefaultTab(user.preferences.defaultTab ?? 'depenses');
      setProfileStatus(null);
      setProfileError(null);
    }
  }, [isOpen, user]);

  const {
    isSupported: isNotificationsSupported,
    enabled: remindersEnabled,
    frequency: reminderFrequency,
    enableReminders,
    disableReminders,
    setFrequency: setReminderFrequency
  } = useReminders();

  useEffect(() => {
    if (!isOpen) {
      setPasswordStatus(null);
      setPasswordError(null);
      setCurrentPassword('');
      setNewPassword('');
      setGeneratedRecoveryKey(null);
      setRecoveryKeyError(null);
      setCopiedRecoveryKey(false);
      setDownloadedRecoveryKey(false);
    }
  }, [isOpen]);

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

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordStatus(null);
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError(t('profileCurrentPasswordRequired'));
      return;
    }
    const passwordValidationErr = validateStrongPassword(newPassword);
    if (passwordValidationErr) {
      setPasswordError(passwordValidationErr);
      return;
    }

    setIsSavingPassword(true);
    try {
      const res = await updatePassword({ currentPassword, newPassword });
      if (res.token && user) {
        setSession(res.token, user);
      }
      setPasswordStatus(res.message);
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPasswordError(getApiErrorMessage(err, t('profilePasswordUpdateError')));
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleRegenerateRecoveryKey = async () => {
    setRecoveryKeyError(null);
    setCopiedRecoveryKey(false);
    setDownloadedRecoveryKey(false);
    setIsRegeneratingKey(true);
    try {
      const res = await regenerateRecoveryKey();
      updateUser(res.user);
      setGeneratedRecoveryKey(res.recoveryKey);
    } catch (err) {
      setRecoveryKeyError(
        getApiErrorMessage(err, t('profileRecoveryKeyError'))
      );
    } finally {
      setIsRegeneratingKey(false);
    }
  };

  const handleCopyRecoveryKey = async () => {
    if (!generatedRecoveryKey) return;
    try {
      await navigator.clipboard?.writeText(generatedRecoveryKey);
    } catch {
      // Ignore les environnements sans presse-papiers actif
    }
    setCopiedRecoveryKey(true);
  };

  const handleDownloadRecoveryKey = () => {
    if (!generatedRecoveryKey) return;
    downloadRecoveryKeyFile(generatedRecoveryKey, user?.email);
    setDownloadedRecoveryKey(true);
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
          <div className="space-y-4">
            {onTogglePrivacyMode ? (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      isPrivacyMode
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300'
                        : 'bg-white text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300'
                    }`}
                    aria-hidden="true"
                  >
                    {isPrivacyMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                      {t('profilePrivacyModeTitle')}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {t('profilePrivacyModeDesc')}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isPrivacyMode}
                  aria-label={t('profilePrivacyModeTitle')}
                  onClick={onTogglePrivacyMode}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                    isPrivacyMode ? 'bg-[#7C3AED]' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                      isPrivacyMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ) : null}

            <form
              id="profile-settings-form"
              method="post"
              onSubmit={handleProfileSubmit}
              className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t('profileAvatarHeading')}
                </p>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('profileAvatarRadiogroupAriaLabel')}>
                  {PROFILE_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      role="radio"
                      aria-checked={avatarEmoji === emoji}
                      aria-label={t('authAvatarEmojiAriaLabel', { emoji })}
                      onClick={() => setAvatarEmoji(emoji)}
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-lg transition-transform ${
                        avatarEmoji === emoji
                          ? 'scale-105 bg-[#8B3DFF] ring-2 ring-violet-600 ring-offset-2'
                          : 'bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-display-name"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t('authDisplayNameLabel')}
                </label>
                <input
                  id="profile-display-name"
                  name="displayName"
                  type="text"
                  autoComplete="name"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                />
              </div>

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
                disabled={isSavingProfile || !isProfileDirty}
              >
                {isSavingProfile ? t('onboardingSaving') : t('profileSaveButton')}
              </Button>
            </form>

            <Button variant="danger" fullWidth onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              {t('profileLogoutButton')}
            </Button>
          </div>
        ) : null}

        {activeSection === 'preferences' ? (
          <div className="space-y-4">
            <form
              id="profile-preferences-form"
              method="post"
              onSubmit={handleProfileSubmit}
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
                      onClick={() => handleThemeSwitch('light')}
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
                      onClick={() => handleThemeSwitch('dark')}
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
                      setLanguage('fr');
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
                      setLanguage('en');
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
                value={defaultTab ?? 'depenses'}
                onChange={(val) =>
                  setDefaultTab(
                    val as 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget'
                  )
                }
                options={[
                  { value: 'depenses', label: t('profileTabOptionDepenses'), icon: '💳' },
                  { value: 'enveloppes', label: t('profileTabOptionEnveloppes'), icon: '✉️' },
                  { value: 'revenus', label: t('profileTabOptionRevenus'), icon: '💵' },
                  { value: 'epargne', label: t('profileTabOptionEpargne'), icon: '🐷' },
                  { value: 'budget', label: t('profileTabOptionBudget'), icon: '📊' },
                ]}
              />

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
                        setProfileStatus(t('profileLocalRemindersDisabledStatus'));
                        return;
                      }
                      const ok = await enableReminders(reminderFrequency);
                      if (ok) {
                        setProfileStatus(t('profileLocalRemindersEnabledStatus'));
                      } else {
                        setProfileError(t('profileLocalRemindersDeniedError'));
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
        ) : null}

        {activeSection === 'security' ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  {t('profileChangePasswordHeading')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPasswords((prev) => !prev)}
                  aria-pressed={showPasswords}
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400"
                >
                  {showPasswords ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showPasswords ? t('profileHidePasswords') : t('profileShowPasswords')}
                </button>
              </div>

              <form method="post" onSubmit={handlePasswordSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="profile-current-password"
                    className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {t('profileCurrentPasswordLabel')}
                  </label>
                  <input
                    id="profile-current-password"
                    name="currentPassword"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-new-password"
                    className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {t('profileNewPasswordLabel')}
                  </label>
                  <input
                    id="profile-new-password"
                    name="newPassword"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                  />
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {t('profileNewPasswordHint')}
                  </p>
                </div>

                {passwordError ? (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {passwordError}
                  </p>
                ) : null}
                {passwordStatus ? (
                  <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {passwordStatus}
                  </p>
                ) : null}

                <Button type="submit" variant="secondary" fullWidth disabled={isSavingPassword}>
                  {isSavingPassword ? t('profileUpdatingPassword') : t('profileUpdatePasswordButton')}
                </Button>
              </form>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
                  <KeyRound className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                  {t('profileRecoveryKeyHeading')}
                </h3>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                  {user?.recoveryKeyHint ?? t('profileRecoveryKeyNone')}
                </span>
              </div>
              <p className="mb-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t('profileRecoveryKeyDesc')}
              </p>

              {generatedRecoveryKey ? (
                <div className="mb-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/60 dark:bg-amber-950/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-amber-900 dark:text-amber-200">
                      {t('profileRecoveryKeyGenerated')}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleCopyRecoveryKey()}
                        className="inline-flex min-h-8 items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100"
                      >
                        {copiedRecoveryKey ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                            {t('onboardingRecoveryKeyCopied')}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            {t('profileCopyShort')}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadRecoveryKey}
                        className="inline-flex min-h-8 items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm hover:bg-amber-100"
                      >
                        {downloadedRecoveryKey ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                            {t('onboardingRecoveryKeyDownloaded')}
                          </>
                        ) : (
                          <>
                            <Download className="h-3 w-3" aria-hidden="true" />
                            {t('onboardingRecoveryKeyDownload')}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1.5 select-all rounded-xl bg-white px-3 py-2 text-center font-mono text-sm font-bold tracking-wider text-slate-900">
                    {generatedRecoveryKey}
                  </p>
                </div>
              ) : null}

              {recoveryKeyError ? (
                <p role="alert" className="mb-2 text-xs font-medium text-red-600 dark:text-red-400">
                  {recoveryKeyError}
                </p>
              ) : null}

              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isRegeneratingKey}
                onClick={() => void handleRegenerateRecoveryKey()}
              >
                <RefreshCw
                  className={`h-4 w-4 ${isRegeneratingKey ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                {isRegeneratingKey ? t('profileGeneratingKey') : t('profileRegenerateKeyButton')}
              </Button>
            </div>

            {typeof browserSupportsWebAuthn === 'function' && browserSupportsWebAuthn() ? (
              <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
                  <Fingerprint className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                  {t('profileBiometricsHeading')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {user?.hasBiometrics
                    ? t('profileBiometricsEnabledDesc')
                    : t('profileBiometricsDisabledDesc')}
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  fullWidth
                  onClick={async () => {
                    setProfileStatus(null);
                    setProfileError(null);
                    try {
                      const res = user?.hasBiometrics
                        ? await removeBiometrics()
                        : await registerBiometrics();
                      updateUser(res.user);
                      setProfileStatus(
                        res.user.hasBiometrics
                          ? t('profileBiometricsActivatedStatus')
                          : t('profileBiometricsDeactivatedStatus')
                      );
                    } catch (err) {
                      setProfileError(
                        getApiErrorMessage(err, t('profileBiometricsConfigError'))
                      );
                    }
                  }}
                >
                  <Fingerprint className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                  {user?.hasBiometrics ? t('profileBiometricsDisableButton') : t('profileBiometricsEnableButton')}
                </Button>
              </div>
            ) : null}

            <div className="border-t border-rose-200/70 pt-3 dark:border-rose-900/50">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                {t('profileDangerZoneSectionTitle')}
              </p>
              <ProfileDangerZone onClose={onClose} />
            </div>
          </div>
        ) : null}
      </div>
    </BottomSheet>
  );
}
