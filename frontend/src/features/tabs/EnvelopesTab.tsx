import { MicroCoachTip } from '../../components/ui/MicroCoachTip';
import { useMicroCoach } from '../../hooks/useMicroCoach';
import { useTranslation } from '../../i18n';
import { EnvelopesList } from '../budget/EnvelopesList';
import type { ZeroBasedQuickActions } from '../budget/ZeroBasedBanner';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export interface EnvelopesTabProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddEnvelope: () => void;
  onSelectEnvelope: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onReorder?: (orderedIds: string[]) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

export function EnvelopesTab(props: EnvelopesTabProps) {
  const { t: tCoach } = useTranslation('microCoach');
  const overspentEnvelope = props.items.find(
    (item) => item.spentOrPaidAmount > item.allocatedAmount + (item.rolloverAmount ?? 0)
  );
  const overspendCoach = useMicroCoach('first_overspend', Boolean(overspentEnvelope));

  return (
    <div className="space-y-3">
      {overspendCoach.isVisible && overspentEnvelope ? (
        <MicroCoachTip
          testId="micro-coach-overspend"
          message={tCoach('tips.first_overspend')}
          actionLabel={props.onCoverOverspend ? tCoach('actions.cover') : undefined}
          onAction={
            props.onCoverOverspend ? () => props.onCoverOverspend?.(overspentEnvelope) : undefined
          }
          onDismiss={overspendCoach.dismiss}
        />
      ) : null}
      <EnvelopesList {...props} />
    </div>
  );
}
