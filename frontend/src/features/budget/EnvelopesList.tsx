import { ArrowRightLeft, ArrowUpDown, GripVertical, LayoutGrid, List, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyStateIllustration } from '../../components/ui/EmptyStateIllustration';
import { PastelEnvelopeCard } from '../../components/ui/PastelEnvelopeCard';
import { RingGauge } from '../../components/ui/RingGauge';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { useTranslation } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { sortEnvelopesByOrder } from './SectionManageHeader';
import { ZeroBasedBanner, type ZeroBasedQuickActions } from './ZeroBasedBanner';

export const ENVELOPES_VIEW_MODE_STORAGE_KEY = 'eparnio_envelopes_view_mode_v1';

export type EnvelopesDisplayMode = 'grid' | 'list';
export type EnvelopesSortKey = 'order' | 'remaining' | 'percent' | 'budget';

export interface EnvelopeQuickPreset {
  name: string;
  icon: string;
  color: string;
}

const ENVELOPE_EMPTY_PRESETS: readonly {
  labelKey: 'groceries' | 'dining' | 'transport' | 'leisure' | 'health';
  icon: string;
  color: string;
}[] = [
  { labelKey: 'groceries', icon: '🛒', color: '#3B82F6' },
  { labelKey: 'dining', icon: '🍽️', color: '#EC4899' },
  { labelKey: 'transport', icon: '🚗', color: '#6366F1' },
  { labelKey: 'leisure', icon: '🎉', color: '#F59E0B' },
  { labelKey: 'health', icon: '🩺', color: '#10B981' }
];

function loadSavedDisplayMode(): EnvelopesDisplayMode {
  if (typeof window === 'undefined' || !window.localStorage) return 'grid';
  try {
    const saved = window.localStorage.getItem(ENVELOPES_VIEW_MODE_STORAGE_KEY);
    return saved === 'list' ? 'list' : 'grid';
  } catch {
    return 'grid';
  }
}

function saveDisplayMode(mode: EnvelopesDisplayMode) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(ENVELOPES_VIEW_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

function getEnvelopeMetrics(envelope: EnvelopeItem) {
  const rollover = envelope.rolloverAmount ?? 0;
  const available = Math.round((envelope.allocatedAmount + rollover) * 100) / 100;
  const spent = Math.round((envelope.spentOrPaidAmount ?? 0) * 100) / 100;
  const remaining = Math.round((available - spent) * 100) / 100;
  const percent = available > 0 ? Math.round((spent / available) * 100) : spent > 0 ? 100 : 0;
  return { rollover, available, spent, remaining, percent };
}

export interface EnvelopesListProps {
  items: EnvelopeItem[];
  summary: BudgetPeriodSummary;
  onAddEnvelope: () => void;
  onAddEnvelopePreset?: (preset: EnvelopeQuickPreset) => void;
  onSelectEnvelope: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
  onReorder?: (orderedIds: string[]) => void;
  zeroBasedActions?: ZeroBasedQuickActions;
}

/**
 * Vue complète de l'onglet « Enveloppes » (Dépenses variables) :
 * Jauge circulaire « Reste dans les enveloppes », bascule Grille / Liste compacte et tri rapide.
 */
export function EnvelopesList({
  items,
  summary,
  onAddEnvelope,
  onAddEnvelopePreset,
  onSelectEnvelope,
  onQuickAddExpense,
  onCoverOverspend,
  onReorder,
  zeroBasedActions
}: EnvelopesListProps) {
  const { t, language } = useTranslation('envelopes');
  const { t: tCommon } = useTranslation('common');
  const isEn = language === 'en';
  const [displayMode, setDisplayMode] = useState<EnvelopesDisplayMode>(() =>
    loadSavedDisplayMode()
  );
  const [sortKey, setSortKey] = useState<EnvelopesSortKey>('order');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isReorderMode, setIsReorderMode] = useState(false);

  const handleChangeDisplayMode = (mode: EnvelopesDisplayMode) => {
    setDisplayMode(mode);
    saveDisplayMode(mode);
  };

  const orderedItems = useMemo(() => sortEnvelopesByOrder(items), [items]);
  const canSort = orderedItems.length >= 4;
  const effectiveSortKey: EnvelopesSortKey = canSort ? sortKey : 'order';

  const sortedItems = useMemo(() => {
    if (effectiveSortKey === 'order') return orderedItems;
    return [...orderedItems].sort((a, b) => {
      const mA = getEnvelopeMetrics(a);
      const mB = getEnvelopeMetrics(b);
      if (effectiveSortKey === 'remaining') return mA.remaining - mB.remaining;
      if (effectiveSortKey === 'percent') return mB.percent - mA.percent;
      return mB.available - mA.available;
    });
  }, [orderedItems, effectiveSortKey]);

  const totalRollover = useMemo(
    () => orderedItems.reduce((acc, item) => acc + (item.rolloverAmount ?? 0), 0),
    [orderedItems]
  );
  const totalAvailable = Math.round((summary.plannedEnvelopes + totalRollover) * 100) / 100;
  const remainingInEnvelopes = Math.round((totalAvailable - summary.spentVariables) * 100) / 100;

  const sortOptions: readonly { key: EnvelopesSortKey; label: string }[] = [
    { key: 'order', label: isEn ? 'Order' : 'Ordre' },
    { key: 'remaining', label: isEn ? 'Remaining' : 'Restant' },
    { key: 'percent', label: isEn ? '% used' : '% utilisé' },
    { key: 'budget', label: isEn ? 'Budget' : 'Budget' }
  ];
  const activeSortLabel =
    sortOptions.find((option) => option.key === effectiveSortKey)?.label ??
    (isEn ? 'Sort' : 'Trier');

  const canReorder = Boolean(onReorder) && sortedItems.length >= 2 && effectiveSortKey === 'order';
  const isReorderingActive = canReorder && isReorderMode;
  const sortedIds = useMemo(() => sortedItems.map((item) => item.id), [sortedItems]);

  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sortedIds,
    onReorder: (nextIds) => onReorder?.(nextIds),
    disabled: !isReorderingActive,
    axis: displayMode === 'grid' ? 'both' : 'y'
  });

  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-3 flex items-start justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <div>
              <span className="text-slate-500">{t('allocatedLabel')}</span>
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(summary.plannedEnvelopes)}
              </span>
            </div>
            {totalRollover > 0 && (
              <span
                data-testid="envelopes-rollover-badge"
                className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                {t('rolloverBadge', { amount: formatCurrency(totalRollover) })}
              </span>
            )}
          </div>
          <div className="shrink-0">
            <span className="text-slate-500">{t('spentLabel')}</span>
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {formatCurrency(summary.spentVariables)}
            </span>
          </div>
        </div>

        <RingGauge
          value={remainingInEnvelopes}
          max={Math.max(totalAvailable, Math.abs(remainingInEnvelopes), 1)}
          label={t('remainingInEnvelopes')}
        />
      </Card>

      <ZeroBasedBanner
        remainingToAllocate={summary.remainingToAllocate}
        plannedIncome={summary.plannedIncome}
        {...zeroBasedActions}
      />

      <section aria-label={t('title')} className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <h2 className="truncate text-base font-bold text-slate-900 dark:text-slate-50">
              {t('title')}
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {sortedItems.length}
            </span>
          </div>

          {sortedItems.length >= 2 ? (
            <div
              role="group"
              aria-label={isEn ? 'Envelopes view mode' : "Mode d'affichage des enveloppes"}
              className="inline-flex shrink-0 items-center rounded-full bg-slate-200/70 p-0.5 dark:bg-slate-800"
            >
              <button
                type="button"
                aria-pressed={displayMode === 'grid'}
                aria-label={isEn ? 'Grid view' : 'Vue grille'}
                onClick={() => handleChangeDisplayMode('grid')}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  displayMode === 'grid'
                    ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-700 dark:text-violet-300'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={displayMode === 'list'}
                aria-label={isEn ? 'Compact list view' : 'Vue liste compacte'}
                onClick={() => handleChangeDisplayMode('list')}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  displayMode === 'list'
                    ? 'bg-white text-eparnio-violet shadow-sm dark:bg-slate-700 dark:text-violet-300'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        {sortedItems.length >= 2 && (canReorder || canSort) ? (
          <div className="flex flex-wrap items-center gap-1.5 px-1">
            {canReorder ? (
              <button
                type="button"
                aria-pressed={isReorderingActive}
                aria-label={
                  isReorderingActive
                    ? tCommon('reorder.doneAria')
                    : tCommon('reorder.startAria')
                }
                onClick={() => setIsReorderMode((prev) => !prev)}
                className={`inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                  isReorderingActive
                    ? 'bg-eparnio-violet text-white shadow-sm'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                }`}
              >
                <GripVertical className="h-3 w-3" aria-hidden="true" />
                <span>
                  {isReorderingActive ? tCommon('reorder.done') : tCommon('reorder.action')}
                </span>
              </button>
            ) : null}

            {canSort ? (
              <button
                type="button"
                aria-expanded={isSortOpen}
                aria-label={isEn ? 'Sort envelopes' : 'Trier les enveloppes'}
                onClick={() => setIsSortOpen((prev) => !prev)}
                className={`inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                  isSortOpen || effectiveSortKey !== 'order'
                    ? 'bg-violet-50 text-eparnio-violet ring-1 ring-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-800'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                }`}
              >
                <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                <span>
                  {effectiveSortKey === 'order' ? (isEn ? 'Sort' : 'Trier') : activeSortLabel}
                </span>
              </button>
            ) : null}
          </div>
        ) : null}

        {canSort && isSortOpen ? (
          <div
            role="group"
            aria-label={isEn ? 'Sort envelopes' : 'Trier les enveloppes'}
            className="flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5"
          >
            {sortOptions.map((option) => {
              const isActive = effectiveSortKey === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSortKey(option.key)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-eparnio-violet text-white shadow-sm'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : null}

        {sortedItems.length === 0 ? (
          <Card className="text-center">
            <EmptyStateIllustration variant="envelopes" className="mx-auto mb-2 h-24 w-28" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {t('emptyTitle')}
            </p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{t('emptySubtitle')}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {ENVELOPE_EMPTY_PRESETS.map((preset) => {
                const name = tCommon(`envelopePresets.${preset.labelKey}`);
                return (
                  <button
                    key={preset.labelKey}
                    type="button"
                    onClick={() =>
                      onAddEnvelopePreset
                        ? onAddEnvelopePreset({ name, icon: preset.icon, color: preset.color })
                        : onAddEnvelope()
                    }
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:bg-violet-950/50"
                  >
                    <span aria-hidden="true">{preset.icon}</span>
                    <span>{name}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4">
              <Button type="button" variant="primary" onClick={onAddEnvelope}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('createFirstCta')}
              </Button>
            </div>
          </Card>
        ) : displayMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {sortedItems.map((envelope) => {
              const isBeingDragged = draggingId === envelope.id;
              const isDropTarget =
                overId === envelope.id && draggingId !== null && draggingId !== envelope.id;
              return (
                <div
                  key={envelope.id}
                  ref={registerItemRef(envelope.id)}
                  style={
                    isBeingDragged
                      ? { transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)` }
                      : undefined
                  }
                  className={`relative rounded-3xl transition-shadow ${
                    isBeingDragged
                      ? 'z-20 scale-[1.03] shadow-xl ring-2 ring-[#7C3AED]'
                      : isDropTarget
                        ? 'ring-2 ring-dashed ring-[#7C3AED]/70'
                        : ''
                  }`}
                >
                  <PastelEnvelopeCard
                    envelope={envelope}
                    onSelect={onSelectEnvelope}
                    onQuickAddExpense={isReorderingActive ? undefined : onQuickAddExpense}
                    onCoverOverspend={isReorderingActive ? undefined : onCoverOverspend}
                  />
                  {isReorderingActive ? (
                    <button
                      type="button"
                      {...getHandleProps(envelope.id)}
                      aria-label={tCommon('reorder.dragHandleAria', { name: envelope.name })}
                      title={tCommon('reorder.dragHandleTitle')}
                      className="absolute right-2 top-2 z-10 inline-flex h-9 w-9 cursor-grab items-center justify-center rounded-full bg-white/95 text-eparnio-violet shadow-card ring-1 ring-violet-200 active:cursor-grabbing dark:bg-slate-800/95 dark:text-violet-300 dark:ring-violet-700"
                    >
                      <GripVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            {sortedItems.map((envelope) => {
              const { rollover, available, spent, remaining, percent } =
                getEnvelopeMetrics(envelope);
              const isOver = remaining < 0;
              const isWarning = !isOver && percent >= 80;
              const barColor = isOver
                ? '#EF4444'
                : isWarning
                  ? '#F59E0B'
                  : envelope.color || '#3B82F6';
              const clampedPercent = Math.min(Math.max(percent, 0), 100);
              const isBeingDragged = draggingId === envelope.id;
              const isDropTarget =
                overId === envelope.id && draggingId !== null && draggingId !== envelope.id;

              return (
                <div
                  key={envelope.id}
                  ref={registerItemRef(envelope.id)}
                  style={
                    isBeingDragged
                      ? { transform: `translate3d(0, ${dragOffset.y}px, 0)` }
                      : undefined
                  }
                  className={`rounded-2xl bg-white p-3 shadow-card ring-1 transition-shadow dark:bg-slate-900 ${
                    isBeingDragged
                      ? 'relative z-20 scale-[1.02] shadow-lg ring-2 ring-[#7C3AED]'
                      : isDropTarget
                        ? 'ring-2 ring-dashed ring-[#7C3AED]/70'
                        : 'ring-slate-100 active:scale-[0.99] dark:ring-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                  {isReorderingActive ? (
                    <button
                      type="button"
                      {...getHandleProps(envelope.id)}
                      aria-label={tCommon('reorder.dragHandleAria', { name: envelope.name })}
                      title={tCommon('reorder.dragHandleTitle')}
                      className="inline-flex h-10 w-8 shrink-0 cursor-grab items-center justify-center rounded-xl text-eparnio-violet hover:bg-violet-50 active:cursor-grabbing dark:text-violet-300 dark:hover:bg-violet-950/50"
                    >
                      <GripVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => onSelectEnvelope(envelope)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base"
                          style={{
                            backgroundColor: `${envelope.color || '#3B82F6'}1A`,
                            border: `1.5px solid ${envelope.color || '#3B82F6'}55`
                          }}
                          aria-hidden="true"
                        >
                          {envelope.icon || '🛍️'}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                            {envelope.name}
                          </p>
                          {rollover > 0 ? (
                            <p className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                              +{formatCurrency(rollover)} {isEn ? 'rollover' : 'report'}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <span
                        className={`shrink-0 text-sm font-bold tabular-nums ${
                          isOver
                            ? 'text-rose-600 dark:text-rose-400'
                            : isWarning
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {formatCurrency(remaining)}
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${clampedPercent}%`, backgroundColor: barColor }}
                      />
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      <span>
                        {formatCurrency(spent)} / {formatCurrency(available)}
                      </span>
                      <span
                        className={`font-semibold ${
                          isOver
                            ? 'text-rose-600 dark:text-rose-400'
                            : isWarning
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {percent} %
                      </span>
                    </div>
                  </button>
                  {onQuickAddExpense && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onQuickAddExpense(envelope);
                      }}
                      aria-label={t('quickAddExpenseAria', { name: envelope.name })}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 active:scale-95 dark:bg-blue-950/60 dark:text-blue-300"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  )}
                  </div>

                  {isOver && onCoverOverspend ? (
                    <div className="mt-2 flex justify-end border-t border-slate-100 pt-2 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => onCoverOverspend(envelope)}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 transition-colors hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300"
                      >
                        <ArrowRightLeft className="h-3 w-3" aria-hidden="true" />
                        <span>{isEn ? 'Cover overspend' : 'Couvrir'}</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
