import { KeyRound } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { AuthMode } from './authScreen.utils';

interface AuthModeHeaderProps {
  mode: AuthMode;
  onSwitchMode: (nextMode: AuthMode) => void;
}

export function AuthModeHeader({ mode, onSwitchMode }: AuthModeHeaderProps) {
  const { t } = useTranslation('authDomain');

  if (mode === 'reset-password') {
    return (
      <div className="mb-5 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-50">
          <KeyRound className="h-5 w-5 text-violet-600" aria-hidden="true" />
          {t('authResetPasswordHeading')}
        </h2>
        <button
          type="button"
          onClick={() => onSwitchMode('login')}
          className="min-h-11 px-2 text-sm font-semibold text-violet-600 hover:underline"
        >
          {t('authBackButton')}
        </button>
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={t('authTablistAriaLabel')}
      className="mb-5 grid grid-cols-2 rounded-2xl bg-slate-100 p-1"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'login'}
        onClick={() => onSwitchMode('login')}
        className={`min-h-11 rounded-xl text-sm font-semibold transition-colors ${
          mode === 'login'
            ? 'bg-white text-violet-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        {t('authTabLogin')}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'register'}
        onClick={() => onSwitchMode('register')}
        className={`min-h-11 rounded-xl text-sm font-semibold transition-colors ${
          mode === 'register'
            ? 'bg-white text-violet-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        {t('authTabRegister')}
      </button>
    </div>
  );
}
