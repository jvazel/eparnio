import { type FormEvent, useEffect, useState } from 'react';
import { Eye, EyeOff, HardDrive } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { Button } from '../../../components/ui/Button';
import { getApiErrorMessage } from '../../../services/api';
import {
  regenerateRecoveryKey,
  registerBiometrics,
  removeBiometrics,
  updatePassword
} from '../../../services/auth.service';
import { useAuthStore } from '../../../store/useAuthStore';
import { downloadRecoveryKeyFile, validateStrongPassword } from '../../../utils/format';
import { ProfileDangerZone } from './ProfileDangerZone';
import { ProfileSecurityExtras } from './ProfileSecurityExtras';

export interface ProfileSecuritySectionProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDiagnostics: () => void;
  onProfileStatusChange: (status: string | null) => void;
  onProfileErrorChange: (error: string | null) => void;
}

export function ProfileSecuritySection({
  isOpen,
  onClose,
  onOpenDiagnostics,
  onProfileStatusChange,
  onProfileErrorChange
}: ProfileSecuritySectionProps) {
  const { t } = useTranslation('authDomain');
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
  const updateUser = useAuthStore((state) => state.updateUser);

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

  return (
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

      <ProfileSecurityExtras
        recoveryKeyHint={user?.recoveryKeyHint}
        generatedRecoveryKey={generatedRecoveryKey}
        copiedRecoveryKey={copiedRecoveryKey}
        downloadedRecoveryKey={downloadedRecoveryKey}
        recoveryKeyError={recoveryKeyError}
        isRegeneratingKey={isRegeneratingKey}
        onCopyRecoveryKey={() => void handleCopyRecoveryKey()}
        onDownloadRecoveryKey={handleDownloadRecoveryKey}
        onRegenerateRecoveryKey={() => void handleRegenerateRecoveryKey()}
        hasBiometrics={user?.hasBiometrics}
        onToggleBiometrics={async () => {
          onProfileStatusChange(null);
          onProfileErrorChange(null);
          try {
            const res = user?.hasBiometrics
              ? await removeBiometrics()
              : await registerBiometrics();
            updateUser(res.user);
            onProfileStatusChange(
              res.user.hasBiometrics
                ? t('profileBiometricsActivatedStatus')
                : t('profileBiometricsDeactivatedStatus')
            );
          } catch (err) {
            onProfileErrorChange(
              getApiErrorMessage(err, t('profileBiometricsConfigError'))
            );
          }
        }}
      />

      <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Application & Mode Hors-Ligne
        </p>
        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={onOpenDiagnostics}
        >
          <HardDrive className="h-4 w-4 text-eparnio-violet" aria-hidden="true" />
          Diagnostics & Stockage (PWA)
        </Button>
      </div>

      <div className="border-t border-rose-200/70 pt-3 dark:border-rose-900/50">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
          {t('profileDangerZoneSectionTitle')}
        </p>
        <ProfileDangerZone onClose={onClose} />
      </div>
    </div>
  );
}
