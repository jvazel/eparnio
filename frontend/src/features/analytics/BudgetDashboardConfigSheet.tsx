import { ArrowDown, ArrowUp, GripVertical, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { markGestureHintSeen, useGestureHint } from '../../hooks/useGestureHint';
import { useTouchDragReorder } from '../../hooks/useTouchDragReorder';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';
import type {
  BudgetViewMode,
  DashboardLayout,
  DashboardSubViewId,
  DashboardWidgetId
} from '../../types/budget.types';
import {
  DASHBOARD_PRESETS,
  DASHBOARD_SECTION_ORDER,
  DASHBOARD_SUB_VIEWS,
  DASHBOARD_WIDGET_REGISTRY,
  resolveDashboardLayout,
  type DashboardPresetId,
  type DashboardSectionId
} from './dashboardWidgets';

export interface BudgetDashboardConfigSheetProps {
  isOpen: boolean;
  onClose: () => void;
  dashboardLayout?: DashboardLayout;
  budgetViewMode: BudgetViewMode;
  isSharedBudget: boolean;
  isSaving?: boolean;
  onSave: (
    layout: DashboardLayout | null,
    nextViewMode?: BudgetViewMode
  ) => Promise<void> | void;
}

const WIDGET_MAP = new Map(DASHBOARD_WIDGET_REGISTRY.map((item) => [item.id, item]));

export function BudgetDashboardConfigSheet({
  isOpen,
  onClose,
  dashboardLayout,
  budgetViewMode,
  isSharedBudget,
  isSaving = false,
  onSave
}: BudgetDashboardConfigSheetProps) {
  const { t, language } = useTranslation('analytics');
  const isEn = language === 'en';
  const { t: tCommon } = useTranslation('common');
  const { t: tBudget } = useTranslation('budget');
  const [order, setOrder] = useState<DashboardWidgetId[]>([]);
  const [hidden, setHidden] = useState<DashboardWidgetId[]>([]);
  const [hiddenSubViews, setHiddenSubViews] = useState<DashboardSubViewId[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<DashboardPresetId | null>(null);
  const [activeSectionTab, setActiveSectionTab] = useState<DashboardSectionId>('essential');

  useEffect(() => {
    if (!isOpen) return;
    const resolved = resolveDashboardLayout(dashboardLayout, budgetViewMode);
    setOrder(resolved.order);
    setHidden(Array.from(resolved.hiddenSet));
    setHiddenSubViews(resolved.hiddenSubViews);
    setSelectedPreset(null);
  }, [isOpen, dashboardLayout, budgetViewMode]);

  const visibleWidgetsInList = order.filter((id) => {
    const def = WIDGET_MAP.get(id);
    if (!def || def.hiddenFromConfig) return false;
    if (def.requiresSharedBudget && !isSharedBudget) return false;
    return true;
  });

  const visibleSectionTabs = DASHBOARD_SECTION_ORDER.filter((sectionId) =>
    visibleWidgetsInList.some((id) => WIDGET_MAP.get(id)?.section === sectionId)
  );

  const sectionWidgets = visibleWidgetsInList.filter(
    (id) => WIDGET_MAP.get(id)?.section === activeSectionTab
  );

  const sectionLabels: Record<DashboardSectionId, string> = {
    essential: isEn ? 'Essential' : 'Essentiel',
    health: isEn ? 'Health' : 'Santé',
    trends: isEn ? 'Trends' : 'Tendances',
    tools: isEn ? 'Tools' : 'Outils'
  };

  const applyPreset = (presetId: DashboardPresetId) => {
    const preset = DASHBOARD_PRESETS[presetId].layout;
    setOrder([...preset.order]);
    setHidden([...preset.hidden]);
    setHiddenSubViews([...preset.hiddenSubViews]);
    setSelectedPreset(presetId);
  };

  const toggleWidget = (id: DashboardWidgetId) => {
    setHidden((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleReorderSectionWidgets = useCallback(
    (reorderedSectionIds: string[]) => {
      setOrder((prev) => {
        const sectionSet = new Set(reorderedSectionIds);
        let cursor = 0;
        return prev.map((widgetId) => {
          if (!sectionSet.has(widgetId)) return widgetId;
          const nextId = reorderedSectionIds[cursor] as DashboardWidgetId | undefined;
          cursor += 1;
          return nextId ?? widgetId;
        });
      });
    },
    []
  );

  const shouldPeekDragHandle = useGestureHint(
    'drag_reorder_handle',
    isOpen && sectionWidgets.length >= 2
  );

  const {
    draggingId,
    overId,
    dragOffset,
    registerItemRef,
    getHandleProps
  } = useTouchDragReorder({
    items: sectionWidgets,
    onReorder: (reorderedIds) => {
      markGestureHintSeen('drag_reorder_handle');
      handleReorderSectionWidgets(reorderedIds);
    },
    disabled: !isOpen || sectionWidgets.length < 2,
    axis: 'y'
  });

  const moveWidget = (id: DashboardWidgetId, direction: 'up' | 'down') => {
    const currentVisibleIdx = sectionWidgets.indexOf(id);
    if (currentVisibleIdx === -1) return;
    const targetVisibleIdx = direction === 'up' ? currentVisibleIdx - 1 : currentVisibleIdx + 1;
    if (targetVisibleIdx < 0 || targetVisibleIdx >= sectionWidgets.length) return;

    const targetId = sectionWidgets[targetVisibleIdx];
    if (!targetId) return;

    setOrder((prev) => {
      const next = [...prev];
      const idxA = next.indexOf(id);
      const idxB = next.indexOf(targetId);
      if (idxA === -1 || idxB === -1) return prev;
      [next[idxA], next[idxB]] = [next[idxB]!, next[idxA]!];
      return next;
    });
  };

  const toggleSubView = (subViewId: DashboardSubViewId) => {
    setHiddenSubViews((prev) =>
      prev.includes(subViewId) ? prev.filter((item) => item !== subViewId) : [...prev, subViewId]
    );
  };

  const handleSave = async () => {
    const nextViewMode: BudgetViewMode | undefined =
      selectedPreset === 'essential'
        ? 'essential'
        : selectedPreset === 'pilotage' || selectedPreset === 'complete'
          ? 'advanced'
          : undefined;
    await onSave(
      {
        order,
        hidden,
        hiddenSubViews
      },
      nextViewMode
    );
    onClose();
  };

  const handleReset = async () => {
    await onSave(null);
    onClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('customizeDashboard')}
      size="full"
      footer={
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            fullWidth
            onClick={() => {
              triggerHaptic('success');
              void handleSave();
            }}
            disabled={isSaving}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            {isSaving ? tCommon('saving') : t('saveLayout')}
          </Button>
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => {
              triggerHaptic('medium');
              void handleReset();
            }}
            disabled={isSaving}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {tCommon('reset')}
          </Button>
        </div>
      }
    >
      <div className="space-y-5 pb-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('customizeDescription')}
        </p>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('quickPresets')}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(['essential', 'pilotage', 'complete'] as const).map((presetId) => {
              return (
                <button
                  key={presetId}
                  type="button"
                  onClick={() => {
                    triggerHaptic('light');
                    applyPreset(presetId);
                  }}
                  className="min-h-[44px] rounded-2xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-xs font-semibold text-slate-800 transition-colors hover:border-violet-400 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-violet-500 dark:hover:bg-violet-950/40"
                >
                  {t(`presets.${presetId}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('visibleSubViews')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {DASHBOARD_SUB_VIEWS.map((subView) => {
              const isVisible = !hiddenSubViews.includes(subView.id);
              return (
                <button
                  key={subView.id}
                  type="button"
                  role="switch"
                  aria-checked={isVisible}
                  onClick={() => {
                    triggerHaptic('light');
                    toggleSubView(subView.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-2xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    isVisible
                      ? 'border-violet-300 bg-violet-50/80 text-violet-900 dark:border-violet-700 dark:bg-violet-950/40 dark:text-violet-100'
                      : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <span>{tBudget(`subViews.${subView.id}`)}</span>
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-full ${
                      isVisible ? 'bg-violet-600 dark:bg-violet-400' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Cartes d’analyse ({visibleWidgetsInList.filter((id) => !hidden.includes(id)).length}/
              {visibleWidgetsInList.length})
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Widget sections' : 'Onglets de cartes'}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {visibleSectionTabs.map((sectionId) => {
              const itemsInSection = visibleWidgetsInList.filter(
                (id) => WIDGET_MAP.get(id)?.section === sectionId
              );
              if (itemsInSection.length === 0) return null;
              const enabledInSection = itemsInSection.filter((id) => !hidden.includes(id)).length;
              const isActive = activeSectionTab === sectionId;
              return (
                <button
                  key={sectionId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (!isActive) triggerHaptic('light');
                    setActiveSectionTab(sectionId);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span>{sectionLabels[sectionId]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {enabledInSection}/{itemsInSection.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {sectionWidgets.map((widgetId, index) => {
              const def = WIDGET_MAP.get(widgetId);
              if (!def) return null;
              const isEnabled = !hidden.includes(widgetId);
              const isBeingDragged = draggingId === widgetId;
              const isDropTarget = overId === widgetId && draggingId !== null && draggingId !== widgetId;
              return (
                <div
                  key={widgetId}
                  ref={registerItemRef(widgetId)}
                  style={
                    isBeingDragged
                      ? { transform: `translate3d(0, ${dragOffset.y}px, 0)` }
                      : undefined
                  }
                  className={`flex items-center justify-between gap-2 rounded-2xl border p-2.5 transition-shadow ${
                    isBeingDragged
                      ? 'relative z-20 scale-[1.02] border-[#7C3AED] bg-white shadow-lg ring-2 ring-violet-400/40 dark:border-violet-400 dark:bg-slate-800'
                      : isDropTarget
                        ? 'border-dashed border-[#7C3AED] bg-violet-50/70 dark:border-violet-400 dark:bg-violet-950/30'
                        : 'border-slate-200/80 bg-white dark:border-slate-700/80 dark:bg-slate-800/70'
                  }`}
                >
                  {sectionWidgets.length >= 2 ? (
                    <button
                      type="button"
                      {...getHandleProps(widgetId)}
                      aria-label={tCommon('reorder.dragHandleAria', { name: def.label })}
                      title={tCommon('reorder.dragHandleTitle')}
                      data-gesture-peek={shouldPeekDragHandle && index === 0 ? 'true' : undefined}
                      className={`flex h-11 w-8 shrink-0 cursor-grab items-center justify-center rounded-xl transition-all hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing dark:hover:bg-slate-700 dark:hover:text-slate-200 ${
                        shouldPeekDragHandle && index === 0
                          ? 'animate-pulse bg-violet-50 text-eparnio-violet ring-2 ring-violet-300/70 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-500/50'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      <GripVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    role="switch"
                    aria-checked={isEnabled}
                    aria-label={`${isEnabled ? 'Masquer' : 'Afficher'} ${def.label}`}
                    onClick={() => {
                      triggerHaptic('light');
                      toggleWidget(widgetId);
                    }}
                    className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 text-left"
                  >
                    <span
                      className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                        isEnabled ? 'bg-violet-600' : 'bg-slate-300 dark:bg-slate-600'
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                          isEnabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {def.label}
                      </span>
                      <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {def.description}
                      </span>
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light');
                        moveWidget(widgetId, 'up');
                      }}
                      disabled={index === 0}
                      aria-label={`Monter ${def.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('light');
                        moveWidget(widgetId, 'down');
                      }}
                      disabled={index === sectionWidgets.length - 1}
                      aria-label={`Descendre ${def.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}
