import { User } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { AVATAR_EMOJIS } from './authScreen.utils';

interface AuthRegisterIdentityFieldsProps {
  avatarEmoji: string;
  displayName: string;
  displayNameError?: string;
  onAvatarChange: (emoji: string) => void;
  onDisplayNameChange: (value: string) => void;
  onDisplayNameBlur: () => void;
}

export function AuthRegisterIdentityFields({
  avatarEmoji,
  displayName,
  displayNameError,
  onAvatarChange,
  onDisplayNameChange,
  onDisplayNameBlur
}: AuthRegisterIdentityFieldsProps) {
  const { t } = useTranslation('authDomain');

  return (
    <>
      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">{t('authYourAvatar')}</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('authAvatarAriaLabel')}>
          {AVATAR_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              role="radio"
              aria-checked={avatarEmoji === emoji}
              aria-label={t('authAvatarEmojiAriaLabel', { emoji })}
              onClick={() => onAvatarChange(emoji)}
              className={`flex h-11 w-11 items-center justify-center rounded-full text-xl transition-transform ${
                avatarEmoji === emoji
                  ? 'bg-[#8B3DFF] ring-2 ring-violet-600 ring-offset-2 scale-105'
                  : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="display-name"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          {t('authDisplayNameLabel')}
        </label>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="display-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            enterKeyHint="next"
            value={displayName}
            onChange={(e) => onDisplayNameChange(e.target.value)}
            onBlur={onDisplayNameBlur}
            aria-invalid={Boolean(displayNameError)}
            aria-describedby={displayNameError ? 'display-name-error' : undefined}
            placeholder={t('authDisplayNamePlaceholder')}
            className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
          />
        </div>
        {displayNameError ? (
          <p id="display-name-error" className="mt-1 text-xs font-medium text-red-600">
            {displayNameError}
          </p>
        ) : null}
      </div>
    </>
  );
}
