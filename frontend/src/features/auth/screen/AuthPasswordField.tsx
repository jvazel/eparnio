import { Eye, EyeOff, Lock } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { AuthMode } from './authScreen.utils';

interface AuthPasswordFieldProps {
  mode: AuthMode;
  password: string;
  showPassword: boolean;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  onToggleShowPassword: () => void;
}

export function AuthPasswordField({
  mode,
  password,
  showPassword,
  error,
  onChange,
  onBlur,
  onToggleShowPassword
}: AuthPasswordFieldProps) {
  const { t } = useTranslation('authDomain');

  const passwordInputId = mode === 'login' ? 'current-password' : 'new-password';
  const passwordInputName = mode === 'login' ? 'password' : 'new-password';
  const passwordAutoComplete = mode === 'login' ? 'current-password' : 'new-password';

  return (
    <div>
      <label
        htmlFor={passwordInputId}
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {mode === 'reset-password' ? t('authNewPasswordLabel') : t('authPasswordLabel')}
      </label>
      <div className="relative">
        <Lock
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id={passwordInputId}
          name={passwordInputName}
          type={showPassword ? 'text' : 'password'}
          autoComplete={passwordAutoComplete}
          minLength={mode === 'login' ? undefined : 8}
          required
          enterKeyHint="done"
          value={password}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? 'password-error'
              : mode !== 'login'
                ? 'password-constraints'
                : undefined
          }
          placeholder="••••••••"
          className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
        />
        <button
          type="button"
          aria-pressed={showPassword}
          aria-label={
            showPassword ? t('authHidePasswordAriaLabel') : t('authShowPasswordAriaLabel')
          }
          onClick={onToggleShowPassword}
          className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/60"
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {mode !== 'login' ? (
        <p id="password-constraints" className="mt-1 text-xs text-slate-500">
          {t('authPasswordConstraints')}
        </p>
      ) : null}
      {error ? (
        <p id="password-error" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
