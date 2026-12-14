import { Fingerprint } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

interface AuthRememberAndForgotRowProps {
  rememberMe: boolean;
  onRememberMeChange: (checked: boolean) => void;
  onForgotPassword: () => void;
}

export function AuthRememberAndForgotRow({
  rememberMe,
  onRememberMeChange,
  onForgotPassword
}: AuthRememberAndForgotRowProps) {
  const { t } = useTranslation('authDomain');

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <label
        htmlFor="login-remember-me"
        className="inline-flex min-h-11 cursor-pointer select-none items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"
      >
        <input
          id="login-remember-me"
          name="rememberMe"
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => onRememberMeChange(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-violet-600 accent-violet-600 focus:ring-2 focus:ring-violet-200"
        />
        <span>{t('authRememberMe')}</span>
      </label>
      <button
        type="button"
        onClick={onForgotPassword}
        className="min-h-11 px-1 text-xs font-semibold text-violet-600 hover:underline"
      >
        {t('authForgotPasswordLink')}
      </button>
    </div>
  );
}

interface AuthBiometricsButtonProps {
  disabled: boolean;
  onClick: () => void;
}

export function AuthBiometricsButton({ disabled, onClick }: AuthBiometricsButtonProps) {
  const { t } = useTranslation('authDomain');

  return (
    <Button
      type="button"
      variant="secondary"
      fullWidth
      disabled={disabled}
      onClick={onClick}
    >
      <Fingerprint className="h-4 w-4 text-violet-600" aria-hidden="true" />
      {t('authBiometricsLoginButton')}
    </Button>
  );
}
