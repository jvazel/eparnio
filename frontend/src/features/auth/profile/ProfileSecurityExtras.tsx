import { browserSupportsWebAuthn } from '@simplewebauthn/browser';
import { Check, Copy, Download, Fingerprint, KeyRound, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useTranslation } from '../../../i18n';

export interface ProfileSecurityExtrasProps {
  recoveryKeyHint?: string | null;
  generatedRecoveryKey: string | null;
  copiedRecoveryKey: boolean;
  downloadedRecoveryKey: boolean;
  recoveryKeyError: string | null;
  isRegeneratingKey: boolean;
  onCopyRecoveryKey: () => void;
  onDownloadRecoveryKey: () => void;
  onRegenerateRecoveryKey: () => void;
  hasBiometrics?: boolean;
  onToggleBiometrics: () => void;
}

export function ProfileSecurityExtras({
  recoveryKeyHint,
  generatedRecoveryKey,
  copiedRecoveryKey,
  downloadedRecoveryKey,
  recoveryKeyError,
  isRegeneratingKey,
  onCopyRecoveryKey,
  onDownloadRecoveryKey,
  onRegenerateRecoveryKey,
  hasBiometrics,
  onToggleBiometrics
}: ProfileSecurityExtrasProps) {
  const { t } = useTranslation('authDomain');

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
            <KeyRound className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {t('profileRecoveryKeyHeading')}
          </h3>
          <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            {recoveryKeyHint ?? t('profileRecoveryKeyNone')}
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
                  onClick={onCopyRecoveryKey}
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
                  onClick={onDownloadRecoveryKey}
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
          onClick={onRegenerateRecoveryKey}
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
            {hasBiometrics
              ? t('profileBiometricsEnabledDesc')
              : t('profileBiometricsDisabledDesc')}
          </p>
          <Button type="button" variant="secondary" fullWidth onClick={onToggleBiometrics}>
            <Fingerprint className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            {hasBiometrics ? t('profileBiometricsDisableButton') : t('profileBiometricsEnableButton')}
          </Button>
        </div>
      ) : null}
    </>
  );
}
