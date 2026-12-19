import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { FixedChargesList } from '../budget/FixedChargesList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface FixedChargesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  activeBalance: number;
  onAddFixedCharge: () => void;
  onEditFixedCharge: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onBulkTogglePaid: (envelopeIds: string[], isPaid: boolean) => Promise<void>;
  onReorder: (orderedIds: string[]) => void;
  onDeleteFixedCharge: (item: EnvelopeItem) => Promise<void> | void;
  onSyncRecurring: () => Promise<void>;
  zeroBasedActions?: ZeroBasedQuickActions;
  isPeriodClosed?: boolean;
}

export function FixedChargesTab({ isPeriodClosed = false, ...props }: FixedChargesTabProps) {
  const { t: tCoach } = useTranslation('microCoach');
  const hasUnpaidFixed = props.items.some((item) => !item.isPaid);
  const hasManyFixedWithoutSub =
    props.items.length >= 3 && !props.items.some((item) => item.isSubscription);

  const checkCoach = useMicroCoach('fixed_charge_check', hasUnpaidFixed);
  const subscriptionsCoach = useMicroCoach('subscriptions_hint', hasManyFixedWithoutSub);

  return (
    <div className="space-y-3">
      {checkCoach.isVisible ? (
        <MicroCoachTip
          testId="micro-coach-fixed-check"
          message={tCoach('tips.fixed_charge_check')}
          onDismiss={checkCoach.dismiss}
        />
      ) : subscriptionsCoach.isVisible ? (
        <MicroCoachTip
          testId="micro-coach-subscriptions"
          message={tCoach('tips.subscriptions_hint')}
          onDismiss={subscriptionsCoach.dismiss}
        />
      ) : null}
      <div
        aria-disabled={isPeriodClosed || undefined}
        className={isPeriodClosed ? 'pointer-events-none select-none opacity-75' : undefined}
      >
        <FixedChargesList {...props} />
      </div>
    </div>
  );
}
