import { KeyRound, Mail, Sparkles } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import {
  browserSupportsWebAuthn,
  fetchAuthConfig,
  loginUser,
  loginWithBiometrics,
  registerUser,
  requestPasswordResetCode,
  updatePassword
} from '../../services/auth.service';
import { useAuthStore } from '../../store/useAuthStore';
import { useBudgetStore } from '../../store/useBudgetStore';
import { validateStrongPassword } from '../../utils/format';
import { AuthBiometricsButton, AuthRememberAndForgotRow } from './screen/AuthLoginExtras';
import { AuthModeHeader } from './screen/AuthModeHeader';
import { AuthPasswordField } from './screen/AuthPasswordField';
import { AuthRegisterIdentityFields } from './screen/AuthRegisterIdentityFields';
import { AuthResetRecoveryField } from './screen/AuthResetRecoveryField';
import {
  type AuthMode,
  EMAIL_REGEX,
  type FieldErrors,
  persistRememberedEmail,
  readRememberedEmail
} from './screen/authScreen.utils';

/**
 * Écran Mobile-First d'authentification (Connexion, Création de compte et Mise à jour du mot de passe).
 */
export function AuthScreen() {
  const { t } = useTranslation('authDomain');
  const setSession = useAuthStore((state) => state.setSession);
  const setLastRecoveryKey = useAuthStore((state) => state.setLastRecoveryKey);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const [mode, setMode] = useState<AuthMode>('login');
  const [displayName, setDisplayName] = useState('');
  const [avatarEmoji, setAvatarEmoji] = useState('🧑');
  const [email, setEmail] = useState(() => readRememberedEmail());
  const [rememberMe, setRememberMe] = useState(() => Boolean(readRememberedEmail()));
  const [recoveryOrCurrent, setRecoveryOrCurrent] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [requiresInviteCode, setRequiresInviteCode] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let active = true;
    void fetchAuthConfig()
      .then((cfg) => {
        if (active && cfg?.registrationRequiresInviteCode) {
          setRequiresInviteCode(true);
        }
      })
      .catch(() => {
        // Ignorer si indisponible
      });
    return () => {
      active = false;
    };
  }, []);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRequestingEmailCode, setIsRequestingEmailCode] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setRecoveryOrCurrent('');
    setPassword('');
    setShowPassword(false);
    setFieldErrors({});
    setSubmitError(null);
    if (nextMode !== 'login') {
      setSuccessMessage(null);
    }
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const validateSingleField = (field: keyof FieldErrors, value: string): string | undefined => {
    if (field === 'displayName') {
      if (value.trim().length === 0) {
        return t('authDisplayNameRequired');
      }
      return undefined;
    }

    if (field === 'email') {
      const trimmed = value.trim();
      if (!trimmed) return t('authEmailRequired');
      if (!EMAIL_REGEX.test(trimmed)) return t('authEmailInvalid');
      return undefined;
    }

    if (field === 'recoveryKey') {
      if (!value.trim()) {
        return t('authRecoveryKeyRequired');
      }
      return undefined;
    }

    if (field === 'password') {
      if (!value) {
        return t('authPasswordRequired');
      }
      if (mode !== 'login') {
        return validateStrongPassword(value);
      }
      return undefined;
    }

    return undefined;
  };

  const handleFieldBlur = (field: keyof FieldErrors, value: string) => {
    // Valide uniquement si l'utilisateur a interagi ou quitté un champ requis
    const error = validateSingleField(field, value);
    if (error) {
      setFieldErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const validateFormBeforeSubmit = (): boolean => {
    const errors: FieldErrors = {};
    if (mode === 'register') {
      const nameErr = validateSingleField('displayName', displayName);
      if (nameErr) errors.displayName = nameErr;
    }
    const emailErr = validateSingleField('email', email);
    if (emailErr) errors.email = emailErr;

    if (mode === 'reset-password') {
      const recoveryErr = validateSingleField('recoveryKey', recoveryOrCurrent);
      if (recoveryErr) errors.recoveryKey = recoveryErr;
    }

    const passErr = validateSingleField('password', password);
    if (passErr) errors.password = passErr;

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSuccessMessage(null);

    if (!validateFormBeforeSubmit()) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        const res = await loginUser({ email: email.trim(), password });
        persistRememberedEmail(rememberMe, email);
        setSession(res.token, res.user);
      } else if (mode === 'register') {
        const res = await registerUser({
          displayName: displayName.trim(),
          avatarEmoji,
          email: email.trim(),
          password,
          ...(inviteCode.trim() ? { inviteCode: inviteCode.trim() } : {})
        });
        if (res.defaultBudget) {
          setActiveBudgetId(res.defaultBudget.id);
        }
        setLastRecoveryKey(res.recoveryKey ?? null);
        setSession(res.token, res.user);
      } else {
        const trimmedSecret = recoveryOrCurrent.trim();
        const isEmailCode = /^\d{6}$/.test(trimmedSecret);
        const isRecoveryKey =
          /^EPAR[-\s]/i.test(trimmedSecret) || /^EPAR[A-Z0-9]{8}$/i.test(trimmedSecret);

        await updatePassword({
          email: email.trim(),
          ...(isEmailCode
            ? { emailCode: trimmedSecret }
            : isRecoveryKey
              ? { recoveryKey: trimmedSecret.toUpperCase() }
              : { currentPassword: recoveryOrCurrent }),
          newPassword: password
        });
        setSuccessMessage(t('authPasswordUpdatedSuccess'));
        setMode('login');
        setRecoveryOrCurrent('');
        setPassword('');
        setFieldErrors({});
      }
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, t('authSubmitErrorFallback')));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestEmailCode = async () => {
    setSubmitError(null);
    setSuccessMessage(null);
    const emailErr = validateSingleField('email', email);
    if (emailErr) {
      setFieldErrors((prev) => ({ ...prev, email: emailErr }));
      return;
    }

    setIsRequestingEmailCode(true);
    try {
      const res = await requestPasswordResetCode(email.trim());
      setSuccessMessage(res.message);
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(error, t('authEmailCodeErrorFallback'))
      );
    } finally {
      setIsRequestingEmailCode(false);
    }
  };

  const handleBiometricsLogin = async () => {
    if (!email.trim()) {
      setFieldErrors({ email: t('authBiometricsEmailRequired') });
      return;
    }
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await loginWithBiometrics(email.trim());
      persistRememberedEmail(rememberMe, email);
      setSession(response.token, response.user);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, t('authBiometricsErrorFallback')));
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailInputId =
    mode === 'register' ? 'register-email' : mode === 'reset-password' ? 'reset-email' : 'login-email';

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center bg-eparnio-bg px-4 py-8 dark:bg-slate-950">
      <div className="mb-6 text-center">
        <img
          src="/icon.svg"
          alt="Eparnio"
          className="mx-auto mb-3 h-14 w-14 rounded-2xl shadow-md"
        />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Eparnio</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('authTagline')}
        </p>
      </div>

      <Card className="p-5">
        <AuthModeHeader mode={mode} onSwitchMode={switchMode} />

        {successMessage ? (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            {successMessage}
          </div>
        ) : null}

        {submitError ? (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
          >
            {submitError}
          </div>
        ) : null}

        <form method="post" noValidate onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' ? (
            <AuthRegisterIdentityFields
              avatarEmoji={avatarEmoji}
              displayName={displayName}
              displayNameError={fieldErrors.displayName}
              onAvatarChange={setAvatarEmoji}
              onDisplayNameChange={(value) => {
                setDisplayName(value);
                clearFieldError('displayName');
              }}
              onDisplayNameBlur={() => handleFieldBlur('displayName', displayName)}
            />
          ) : null}

          <div>
            <label
              htmlFor={emailInputId}
              className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              {t('authEmailLabel')}
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id={emailInputId}
                name="email"
                type="email"
                autoComplete="username"
                required
                enterKeyHint="next"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                onBlur={() => handleFieldBlur('email', email)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                placeholder={t('authEmailPlaceholder')}
                className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 dark:focus:ring-violet-900/50"
              />
            </div>
            {fieldErrors.email ? (
              <p id="email-error" className="mt-1 text-xs font-medium text-red-600">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          {mode === 'register' && requiresInviteCode ? (
            <div>
              <label
                htmlFor="register-invite-code"
                className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t('authInviteCodeLabel')}
              </label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="register-invite-code"
                  name="inviteCode"
                  type="text"
                  autoComplete="off"
                  required
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value);
                    if (submitError) setSubmitError(null);
                  }}
                  placeholder={t('authInviteCodePlaceholder')}
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 dark:focus:ring-violet-900/50"
                />
              </div>
            </div>
          ) : null}

          {mode === 'reset-password' ? (
            <AuthResetRecoveryField
              value={recoveryOrCurrent}
              error={fieldErrors.recoveryKey}
              isSubmitting={isSubmitting}
              isRequestingEmailCode={isRequestingEmailCode}
              onChange={(value) => {
                setRecoveryOrCurrent(value);
                clearFieldError('recoveryKey');
              }}
              onBlur={() => handleFieldBlur('recoveryKey', recoveryOrCurrent)}
              onRequestEmailCode={() => void handleRequestEmailCode()}
            />
          ) : null}

          <AuthPasswordField
            mode={mode}
            password={password}
            showPassword={showPassword}
            error={fieldErrors.password}
            onChange={(value) => {
              setPassword(value);
              clearFieldError('password');
            }}
            onBlur={() => handleFieldBlur('password', password)}
            onToggleShowPassword={() => setShowPassword((prev) => !prev)}
          />

          {mode === 'login' ? (
            <AuthRememberAndForgotRow
              rememberMe={rememberMe}
              onRememberMeChange={(checked) => {
                setRememberMe(checked);
                if (!checked) {
                  persistRememberedEmail(false, '');
                }
              }}
              onForgotPassword={() => switchMode('reset-password')}
            />
          ) : null}

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting
              ? t('authSubmitting')
              : mode === 'login'
                ? t('authSubmitLogin')
                : mode === 'register'
                  ? t('authSubmitRegister')
                  : t('authSubmitResetPassword')}
          </Button>

          {mode === 'login' && typeof browserSupportsWebAuthn === 'function' && browserSupportsWebAuthn() ? (
            <AuthBiometricsButton
              disabled={isSubmitting}
              onClick={() => void handleBiometricsLogin()}
            />
          ) : null}
        </form>
      </Card>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
        <Sparkles className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
        {t('authFooterTagline')}
      </p>
    </div>
  );
}
