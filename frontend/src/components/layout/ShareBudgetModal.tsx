import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from '../../i18n';
import type { BudgetSpace } from '../../types/budget.types';

const QrCodeModal = lazy(() =>
  import('../../features/shared-budget/QrCodeModal').then((m) => ({
    default: m.QrCodeModal
  }))
);

export interface ShareBudgetModalProps {
  isOpen: boolean;
  budget: BudgetSpace | null;
  onGenerateInvite?: (budgetId: string) => Promise<string | null>;
  onClose: () => void;
}

/**
 * Modale centrale de partage d'un espace Eparnio (calibrée sur la capture Finzee).
 */
export function ShareBudgetModal({
  isOpen,
  budget,
  onGenerateInvite,
  onClose
}: ShareBudgetModalProps) {
  const { t } = useTranslation('savingsSharedDomain');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [activeCode, setActiveCode] = useState<string>('');
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!isOpen || !budget) {
      setIsQrOpen(false);
      return;
    }

    setFeedback(null);
    setActiveCode(budget.inviteCode ?? budget.id);

    if (!budget.inviteCode && onGenerateInvite) {
      setIsGenerating(true);
      void onGenerateInvite(budget.id)
        .then((generated) => {
          if (generated) {
            setActiveCode(generated);
          }
        })
        .catch(() => {
          // Conserve le repli local sans bloquer la modale
        })
        .finally(() => {
          setIsGenerating(false);
        });
    }
  }, [isOpen, budget, onGenerateInvite]);

  if (!isOpen || !budget) return null;

  const resolvedCode = activeCode || budget.inviteCode || budget.id;
  const inviteUrl = `${window.location.origin}/?invite=${resolvedCode}`;

  const handleCopyInviteUrl = async () => {
    try {
      await navigator.clipboard?.writeText(inviteUrl);
      setFeedback(t('shareUrlCopiedFeedback'));
    } catch {
      setFeedback(t('shareUrlReadyFeedback', { url: inviteUrl }));
    }
  };

  const handleSendSms = () => {
    const smsText = encodeURIComponent(
      t('shareSmsBody', { name: budget.name, url: inviteUrl })
    );
    setFeedback(t('shareSmsFeedback', { name: budget.name }));
    if (
      typeof window !== 'undefined' &&
      !/jsdom/i.test(window.navigator.userAgent ?? '')
    ) {
      window.location.href = `sms:?&body=${smsText}`;
    }
  };

  const handleShowQrCode = () => {
    setFeedback(t('shareQrFeedback', { code: resolvedCode }));
    setIsQrOpen(true);
  };

  const handleRegenerateInvite = async () => {
    if (!onGenerateInvite) return;
    setIsGenerating(true);
    try {
      const nextCode = await onGenerateInvite(budget.id);
      if (nextCode) {
        setActiveCode(nextCode);
        setFeedback(t('shareRegeneratedFeedback', { code: nextCode }));
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('shareBudgetAria', { name: budget.name })}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/45 px-6"
      >
        <div className="animate-eparnio-overlay-in w-full max-w-xs overflow-hidden rounded-2xl bg-white/95 text-center shadow-2xl backdrop-blur-md">
          <div className="px-5 pb-4 pt-5">
            <h2 className="text-base font-bold text-slate-900">
              {t('shareModalTitle')}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              {t('shareModalSubtitle')}
            </p>
            <p className="mt-2 inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
              {t('shareModalExpiry')}
            </p>
            {feedback ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-2.5 rounded-xl bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700"
              >
                {feedback}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col divide-y divide-slate-200 border-t border-slate-200">
            <button
              type="button"
              onClick={handleSendSms}
              className="min-h-12 w-full px-4 text-sm font-medium text-indigo-700 hover:bg-slate-50"
            >
              {t('shareBySms')}
            </button>
            <button
              type="button"
              onClick={handleShowQrCode}
              className="min-h-12 w-full px-4 text-sm font-medium text-indigo-700 hover:bg-slate-50"
            >
              {t('shareScanQr')}
            </button>
            <button
              type="button"
              onClick={handleCopyInviteUrl}
              className="min-h-12 w-full px-4 text-sm font-medium text-indigo-700 hover:bg-slate-50"
            >
              {t('shareCopyUrl')}
            </button>
            {onGenerateInvite ? (
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => void handleRegenerateInvite()}
                className="min-h-12 w-full px-4 text-sm font-medium text-violet-700 hover:bg-slate-50 disabled:opacity-60"
              >
                {isGenerating ? t('shareRegenerating') : t('shareRegenerate24h')}
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="min-h-12 w-full px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              {t('cancel')}
            </button>
          </div>
        </div>
      </div>

      {isQrOpen && (
        <Suspense fallback={null}>
          <QrCodeModal
            isOpen={isQrOpen}
            budgetName={budget.name}
            inviteCode={resolvedCode}
            inviteUrl={inviteUrl}
            isGenerating={isGenerating}
            onRegenerate={onGenerateInvite ? handleRegenerateInvite : undefined}
            onClose={() => setIsQrOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}
