import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { useTranslation } from '../../i18n';
import { CheckableListCard } from '../../components/ui/CheckableListCard';
import { DonutSummaryCard } from '../../components/ui/DonutChart';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import {
  buildReorderedIds,
  SectionManageHeader,
  sortEnvelopesByOrder
} from './SectionManageHeader';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export interface IncomeListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddIncome: () => void;
  onEditIncome: (item: EnvelopeItem) => void;
  onTogglePaid: (item: EnvelopeItem) => void;
  onReorder: (orderedIds: string[]) => void;
  onDeleteIncome: (item: EnvelopeItem) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Revenus » : Donut € | %, solde Base Zéro
 * et historique pointable / réorganisable en mode ⚙️.
 */
export function IncomeList({
  items,
  summary,
  onAddIncome,
  onEditIncome,
  onTogglePaid,
  onReorder,
  onDeleteIncome,
  zeroBasedActions
}: IncomeListProps) {
  const { t } = useTranslation('budget');
  const [isManageMode, setIsManageMode] = useState(false);

  const sortedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);
  const sortedIds = useMemo(() => sortedItems.map((item) => item.id), [sortedItems]);
  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sortedIds,
    onReorder,
    disabled: !isManageMode || sortedItems.length < 2,
    axis: 'y'
  });

  const donutItems = useMemo(
    () =>
      sortedItems.map((item) => ({
        id: item.id,
        label: item.name,
        amount: item.allocatedAmount,
        color: item.color
      })),
    [sortedItems]
  );

  const handleMove = (index: number, direction: -1 | 1) => {
    const orderedIds = buildReorderedIds(sortedItems, index, direction);
    if (orderedIds) {
      onReorder(orderedIds);
    }
  };

  return (
    <div className="space-y-4">
      <DonutSummaryCard
        title={t('incomes.total')}
        total={summary.plannedIncome}
        items={donutItems}
        allowModeToggle
        emptyMessage={t('incomes.emptyDonut')}
      />

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={t('incomes.historyTitle')} className="space-y-2.5">
        <SectionManageHeader
          title={t('incomes.historyTitle')}
          count={sortedItems.length}
          isManageMode={isManageMode}
          manageButtonLabel={t('incomes.manageAria')}
          onToggleManageMode={() => setIsManageMode((previous) => !previous)}
        />

        {sortedItems.length === 0 ? (
          <Card className="text-center">
            <EmptyStateIllustration variant="revenues" className="mx-auto mb-2 h-24 w-28" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {t('incomes.emptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t('incomes.emptySubtitle')}
            </p>
            <div className="mt-4">
              <Button type="button" variant="primary" onClick={onAddIncome}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('incomes.createFirstCta')}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {sortedItems.map((item, index) => (
              <CheckableListCard
                key={item.id}
                item={item}
                isManageMode={isManageMode}
                canMoveUp={index > 0}
                canMoveDown={index < sortedItems.length - 1}
                onEdit={onEditIncome}
                onTogglePaid={onTogglePaid}
                onMoveUp={() => handleMove(index, -1)}
                onMoveDown={() => handleMove(index, 1)}
                onDelete={onDeleteIncome}
                dragHandleProps={
                  isManageMode && sortedItems.length >= 2 ? getHandleProps(item.id) : undefined
                }
                itemRef={registerItemRef(item.id)}
                isDragging={draggingId === item.id}
                isDropTarget={overId === item.id && draggingId !== null && draggingId !== item.id}
                dragOffsetY={draggingId === item.id ? dragOffset.y : 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
