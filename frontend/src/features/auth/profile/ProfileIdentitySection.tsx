import { type FormEvent } from 'react';
import { Eye, EyeOff, LogOut } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { Button } from '../../../components/ui/Button';

const PROFILE_EMOJIS = [
  '🧑', '👩', '👨', '🧔', '👩‍💻', '👨‍💻', '🦊', '🐱',
  '🐶', '🐼', '🦁', '🦉', '🚀', '🌟', '💼', '🎯'
];

export interface ProfileIdentitySectionProps {
  displayName: string;
  onDisplayNameChange: (value: string) => void;
  avatarEmoji: string;
  onAvatarEmojiChange: (emoji: string) => void;
  isPrivacyMode: boolean;
  onTogglePrivacyMode?: () => void;
  profileError: string | null;
  profileStatus: string | null;
  isSavingProfile: boolean;
  isProfileDirty: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onLogout: () => void;
}

export function ProfileIdentitySection({
  displayName,
  onDisplayNameChange,
  avatarEmoji,
  onAvatarEmojiChange,
  isPrivacyMode,
  onTogglePrivacyMode,
  profileError,
  profileStatus,
  isSavingProfile,
  isProfileDirty,
  onSubmit,
  onLogout
}: ProfileIdentitySectionProps) {
  const { t } = useTranslation('authDomain');

  return (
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
              isPrivacyMode ? 'bg-eparnio-violet' : 'bg-slate-300 dark:bg-slate-700'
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
        onSubmit={onSubmit}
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
                onClick={() => onAvatarEmojiChange(emoji)}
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
            onChange={(e) => onDisplayNameChange(e.target.value)}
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

      <Button variant="danger" fullWidth onClick={onLogout}>
        <LogOut className="h-4 w-4" aria-hidden="true" />
        {t('profileLogoutButton')}
      </Button>
    </div>
  );
}
