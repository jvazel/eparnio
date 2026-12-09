import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { OfflineBanner } from '../../components/pwa/OfflineBanner';
import { PwaInstallBanner } from '../../components/pwa/PwaInstallBanner';
import { useOptionalBudgetActionsContext } from '../../contexts/BudgetActionsContext';
import { useTranslation } from '../../i18n';
import { reopenPeriod } from '../../services/period.service';
import type { BudgetPeriod, BudgetSpace } from '../../types/budget.types';
import {
  dismissChecklist,
  type GettingStartedChecklistResult
} from '../../utils/progressiveDisclosure';
import { GettingStartedMiniBar } from '../analytics/GettingStartedMiniBar';

export interface AppStatusBannerProps {
  isOnline: boolean;
  pendingCount: number;
  conflictCount?: number;
  activeBudget: BudgetSpace | null;
  activePeriod: BudgetPeriod | null;
  isPeriodLoading: boolean;
  activeTab: TabId;
  isMiniBarDismissed: boolean;
  onDismissMiniBar: () => void;
  gettingStartedChecklist: GettingStartedChecklistResult;
  onNavigateToTab: (tab: TabId) => void;
}

/**
 * Affiche au maximum une bannière prioritaire en tête d'écran :
 * Hors-ligne > Période clôturée > Checklist de démarrage > Installation PWA.
 */
export function AppStatusBanner({
  isOnline,
  pendingCount,
  conflictCount = 0,
  activeBudget,
  activePeriod,
  isPeriodLoading,
  activeTab,
  isMiniBarDismissed,
  onDismissMiniBar,
  gettingStartedChecklist,
  onNavigateToTab
}: AppStatusBannerProps) {
  const { t: tBudgetTools } = useTranslation('budgetToolsDomain');
  const { t: tCommon } = useTranslation('common');
  const queryClient = useQueryClient();
  const ctx = useOptionalBudgetActionsContext();
  const [isReopening, setIsReopening] = useState(false);

  const showOfflineBanner = !isOnline || pendingCount > 0 || conflictCount > 0;
  const showClosedBanner = !showOfflineBanner && Boolean(activePeriod?.closedAt && activeBudget);
  const showGettingStartedBanner =
    !showOfflineBanner &&
    !showClosedBanner &&
    !(isPeriodLoading && !activePeriod) &&
    activeTab !== 'budget' &&
    !isMiniBarDismissed &&
    !gettingStartedChecklist.isComplete;
  const showPwaBanner = !showOfflineBanner && !showClosedBanner && !showGettingStartedBanner;

  return (
    <>
      {showOfflineBanner ? <OfflineBanner /> : null}
      {showClosedBanner && activePeriod && activeBudget ? (
        <div
          role="status"
          className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <span className="font-semibold">{tBudgetTools('periodClosedBanner')}</span>
          <button
            type="button"
            disabled={isReopening}
            onClick={async () => {
              if (isReopening) return;
              setIsReopening(true);
              try {
                await reopenPeriod(activeBudget.id, activePeriod.id);
                await Promise.all([
                  queryClient.invalidateQueries({ queryKey: ['period'] }),
                  queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
                  queryClient.invalidateQueries({ queryKey: ['transactions'] }),
                  queryClient.invalidateQueries({ queryKey: ['analytics'] }),
                  queryClient.invalidateQueries({ queryKey: ['calendar'] })
                ]);
              } catch {
                ctx?.showToastMessage(tCommon('genericError'));
              } finally {
                setIsReopening(false);
              }
            }}
            className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isReopening ? `${tBudgetTools('periodReopenBtn')}...` : tBudgetTools('periodReopenBtn')}
          </button>
        </div>
      ) : null}
      {showGettingStartedBanner ? (
        <GettingStartedMiniBar
          checklist={gettingStartedChecklist}
          onNavigateToTab={onNavigateToTab}
          onDismiss={() => {
            dismissChecklist();
            onDismissMiniBar();
          }}
        />
      ) : null}
      {showPwaBanner ? <PwaInstallBanner /> : null}
    </>
  );
}
