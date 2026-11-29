import { useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { getApiErrorMessage } from '../../../services/api';
import { deleteMyAccount } from '../../../services/auth.service';
import { useAuthStore } from '../../../store/useAuthStore';
import { useBudgetStore } from '../../../store/useBudgetStore';

export interface ProfileDangerZoneProps {
  onClose: () => void;
}

/**
 * Zone de suppression de compte RGPD isolée de `ProfileSheet.tsx`.
 */
export function ProfileDangerZone({ onClose }: ProfileDangerZoneProps) {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  const setActiveBudgetId = useBudgetStore((state) => state.setActiveBudgetId);

  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  return (
    <div className="rounded-2xl border border-red-200/80 bg-red-50/50 p-3.5 dark:border-red-900/60 dark:bg-red-950/30">
      <h3 className="flex items-center gap-1.5 text-sm font-bold text-red-700 dark:text-red-300">
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Supprimer mon compte
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-red-800/80 dark:text-red-200/80">
        Suppression définitive (RGPD) de votre compte et de vos budgets personnels. Les budgets
        partagés avec d’autres membres leur sont automatiquement transférés.
      </p>

      {!showDeleteAccount ? (
        <div className="mt-3">
          <Button
            type="button"
            variant="danger"
            fullWidth
            onClick={() => {
              setDeleteError(null);
              setDeletePassword('');
              setDeleteConfirmation('');
              setShowDeleteAccount(true);
            }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Supprimer définitivement mon compte
          </Button>
        </div>
      ) : (
        <div className="mt-3 space-y-2.5">
          <div>
            <label
              htmlFor="delete-account-password"
              className="mb-1 block text-xs font-semibold text-red-900 dark:text-red-200"
            >
              Mot de passe actuel pour supprimer
            </label>
            <input
              id="delete-account-password"
              type="password"
              autoComplete="current-password"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              className="min-h-11 w-full rounded-xl border border-red-200 bg-white px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none dark:border-red-900 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label
              htmlFor="delete-account-confirmation"
              className="mb-1 block text-xs font-semibold text-red-900 dark:text-red-200"
            >
              Tapez SUPPRIMER pour confirmer
            </label>
            <input
              id="delete-account-confirmation"
              type="text"
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              placeholder="SUPPRIMER"
              className="min-h-11 w-full rounded-xl border border-red-200 bg-white px-3 text-sm font-bold uppercase text-slate-900 focus:border-red-500 focus:outline-none dark:border-red-900 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>

          {deleteError ? (
            <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
              {deleteError}
            </p>
          ) : null}

          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              disabled={isDeletingAccount}
              onClick={() => setShowDeleteAccount(false)}
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="danger"
              className="flex-1"
              disabled={
                isDeletingAccount ||
                !deletePassword.trim() ||
                deleteConfirmation.trim() !== 'SUPPRIMER'
              }
              onClick={async () => {
                setDeleteError(null);
                setIsDeletingAccount(true);
                try {
                  await deleteMyAccount({
                    currentPassword: deletePassword,
                    confirmation: 'SUPPRIMER'
                  });
                  setActiveBudgetId(null);
                  clearSession();
                  queryClient.clear();
                  sessionStorage.clear();
                  onClose();
                } catch (err) {
                  setDeleteError(
                    getApiErrorMessage(err, 'Impossible de supprimer votre compte.')
                  );
                } finally {
                  setIsDeletingAccount(false);
                }
              }}
            >
              {isDeletingAccount ? 'Suppression…' : 'Confirmer la suppression définitive'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
