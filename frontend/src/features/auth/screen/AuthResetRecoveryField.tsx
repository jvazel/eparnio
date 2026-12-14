import { ShieldCheck } from 'lucide-react';
import { useTranslation } from '../../../i18n';

interface AuthResetRecoveryFieldProps {
  value: string;
  error?: string;
  isSubmitting: boolean;
  isRequestingEmailCode: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
  onRequestEmailCode: () => void;
}

export function AuthResetRecoveryField({
  value,
  error,
  isSubmitting,
  isRequestingEmailCode,
  onChange,
  onBlur,
  onRequestEmailCode
}: AuthResetRecoveryFieldProps) {
  const { t } = useTranslation('authDomain');

  return (
    <div>
      <label
        htmlFor="reset-recovery-key"
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {t('authRecoveryKeyLabel')}
      </label>
      <div className="relative">
        <ShieldCheck
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id="reset-recovery-key"
          name="recoveryKey"
          type="text"
          autoComplete="off"
          required
          enterKeyHint="next"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'recovery-key-error' : 'recovery-key-hint'}
          placeholder={t('authRecoveryKeyPlaceholder')}
          className="min-h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
        />
      </div>
      <p id="recovery-key-hint" className="mt-1 text-xs text-slate-500">
        {t('authRecoveryKeyHint')}
      </p>
      <button
        type="button"
        disabled={isRequestingEmailCode || isSubmitting}
        onClick={onRequestEmailCode}
        className="mt-1.5 inline-flex min-h-9 items-center text-xs font-semibold text-violet-600 hover:underline disabled:opacity-50"
      >
        {isRequestingEmailCode
          ? t('authSendingEmailCode')
          : t('authRequestEmailCode')}
      </button>
      {error ? (
        <p id="recovery-key-error" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
