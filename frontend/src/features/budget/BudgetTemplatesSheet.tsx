import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AlertTriangle,
  Camera,
  Check,
  ChevronDown,
  Copy,
  Layers,
  Pencil,
  Plus,
  Trash2
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { useTranslation } from '../../i18n';
import { getApiErrorMessage } from '../../services/api';
import {
  applyBudgetTemplate,
  createBudgetTemplate,
  deleteBudgetTemplate,
  fetchBudgetTemplates,
  updateBudgetTemplate,
  type ApplyTemplateResult,
  type BudgetTemplate,
  type BudgetTemplateItem
} from '../../services/budgetTemplate.service';

const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR'
});

function formatEuro(amount: number): string {
  return euroFormatter.format(amount);
}

export interface AvailableTemplateEnvelope {
  id: string;
  pillar: 'variable_envelope' | 'savings';
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  linkedGoalId?: string;
}

function TemplateEnvelopeCombobox({
  value,
  placeholder,
  ariaLabel,
  availableEnvelopes,
  onChangeName,
  onSelectEnvelope
}: {
  value: string;
  placeholder: string;
  ariaLabel: string;
  availableEnvelopes: AvailableTemplateEnvelope[];
  onChangeName: (val: string) => void;
  onSelectEnvelope: (env: AvailableTemplateEnvelope) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const normalizedQuery = value.trim().toLowerCase();
  const filteredEnvelopes = normalizedQuery
    ? availableEnvelopes.filter((env) => env.name.toLowerCase().includes(normalizedQuery))
    : availableEnvelopes;
  const displayedEnvelopes =
    filteredEnvelopes.length > 0 ? filteredEnvelopes : availableEnvelopes;

  return (
    <div className="relative min-w-0 flex-1">
      <div className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-white pr-1 focus-within:border-violet-400 dark:border-slate-700 dark:bg-slate-900">
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-label={ariaLabel}
          value={value}
          onFocus={() => {
            if (availableEnvelopes.length > 0) setIsOpen(true);
          }}
          onBlur={() => {
            window.setTimeout(() => setIsOpen(false), 150);
          }}
          onChange={(e) => {
            onChangeName(e.target.value);
            if (availableEnvelopes.length > 0) setIsOpen(true);
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
        />
        {availableEnvelopes.length > 0 ? (
          <button
            type="button"
            tabIndex={-1}
            aria-label={ariaLabel}
            onMouseDown={(e) => {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        ) : null}
      </div>

      {isOpen && displayedEnvelopes.length > 0 ? (
        <div className="absolute left-0 right-0 z-30 mt-1 max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-800">
          {displayedEnvelopes.map((env) => {
            const isSelected = env.name.trim().toLowerCase() === normalizedQuery;
            return (
              <button
                key={env.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelectEnvelope(env);
                  setIsOpen(false);
                }}
                className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-700/50"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span aria-hidden="true">{env.icon}</span>
                  <span className="truncate">{env.name}</span>
                </span>
                {isSelected ? <Check className="h-3.5 w-3.5 shrink-0 text-violet-600" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export interface BudgetTemplatesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  budgetId: string | null;
  activePeriodId?: string | null;
  activePeriodLabel?: string;
  availableEnvelopes?: AvailableTemplateEnvelope[];
}

type SheetView = 'list' | 'snapshot' | 'edit' | 'preview';

const TEMPLATE_ICONS = ['🎭', '🌿', '❄️', '✈️', '🎉', '🛡️', '📚', '💼'];

/**
 * Tiroir Mobile-First de gestion et d'application des Scénarios / Modèles de Budget
 * (Mois Normal, Mois Serré, Vacances...) avec aperçu Avant/Après obligatoire.
 */
export function BudgetTemplatesSheet({
  isOpen,
  onClose,
  budgetId,
  activePeriodId = null,
  activePeriodLabel,
  availableEnvelopes = []
}: BudgetTemplatesSheetProps) {
  const { t, language } = useTranslation('budgetToolsDomain');
  const isEn = language === 'en';
  const queryClient = useQueryClient();
  const [view, setView] = useState<SheetView>('list');
  const [editingTemplate, setEditingTemplate] = useState<BudgetTemplate | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const currentMonthTotal = availableEnvelopes.reduce(
    (sum, env) => sum + (env.allocatedAmount || 0),
    0
  );
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🎭');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<BudgetTemplateItem[]>([]);
  const [previewResult, setPreviewResult] = useState<ApplyTemplateResult | null>(null);
  const [selectedTemplateForApply, setSelectedTemplateForApply] = useState<BudgetTemplate | null>(
    null
  );
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const templatesQuery = useQuery({
    queryKey: ['budget-templates', budgetId],
    queryFn: () => fetchBudgetTemplates(budgetId!),
    enabled: isOpen && Boolean(budgetId)
  });

  useEffect(() => {
    if (!isOpen) return;
    setView('list');
    setEditingTemplate(null);
    setPreviewResult(null);
    setSelectedTemplateForApply(null);
    setErrorMessage(null);
    setSuccessMessage(null);
  }, [isOpen]);

  const handleOpenSnapshot = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setName('');
    setIcon('🌿');
    setDescription('');
    setView('snapshot');
  };

  const handleOpenEdit = (tpl: BudgetTemplate | null) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setEditingTemplate(tpl);
    if (tpl) {
      setName(tpl.name);
      setIcon(tpl.icon);
      setDescription(tpl.description ?? '');
      setItems(tpl.items.map((item) => ({ ...item })));
    } else {
      setName('');
      setIcon('🎭');
      setDescription('');
      setItems([
        {
          pillar: 'variable_envelope',
          name: t('templatesDefaultItemName'),
          icon: '🛒',
          color: '#22C55E',
          allocatedAmount: 300
        }
      ]);
    }
    setView('edit');
  };

  const handleSaveSnapshot = async () => {
    if (!budgetId || !activePeriodId) return;
    if (!name.trim()) {
      setErrorMessage(t('templatesNameRequiredError'));
      return;
    }

    setIsBusy(true);
    setErrorMessage(null);
    try {
      await createBudgetTemplate(budgetId, {
        name: name.trim(),
        icon,
        description: description.trim() || undefined,
        sourcePeriodId: activePeriodId
      });
      await queryClient.invalidateQueries({ queryKey: ['budget-templates', budgetId] });
      setSuccessMessage(t('templatesSnapshotSuccess', { name: name.trim() }));
      setView('list');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesCreateError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleSaveForm = async () => {
    if (!budgetId) return;
    if (!name.trim()) {
      setErrorMessage(t('templatesNameRequiredError'));
      return;
    }

    const sanitizedItems = items
      .filter((item) => item.name.trim().length > 0)
      .map((item, idx) => ({
        ...item,
        name: item.name.trim(),
        allocatedAmount: Math.max(0, Number(item.allocatedAmount) || 0),
        order: idx
      }));

    setIsBusy(true);
    setErrorMessage(null);
    try {
      if (editingTemplate) {
        await updateBudgetTemplate(budgetId, editingTemplate.id, {
          name: name.trim(),
          icon,
          description: description.trim() || null,
          items: sanitizedItems
        });
      } else {
        await createBudgetTemplate(budgetId, {
          name: name.trim(),
          icon,
          description: description.trim() || undefined,
          items: sanitizedItems
        });
      }
      await queryClient.invalidateQueries({ queryKey: ['budget-templates', budgetId] });
      setView('list');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesSaveError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async (tpl: BudgetTemplate) => {
    if (!budgetId) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await deleteBudgetTemplate(budgetId, tpl.id);
      await queryClient.invalidateQueries({ queryKey: ['budget-templates', budgetId] });
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesDeleteError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleOpenPreview = async (tpl: BudgetTemplate) => {
    if (!activePeriodId) {
      setErrorMessage(t('templatesNoActivePeriodError'));
      return;
    }
    setIsBusy(true);
    setErrorMessage(null);
    setSelectedTemplateForApply(tpl);
    try {
      const result = await applyBudgetTemplate(activePeriodId, tpl.id, true);
      setPreviewResult(result);
      setView('preview');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesPreviewError')));
    } finally {
      setIsBusy(false);
    }
  };

  const handleConfirmApply = async () => {
    if (!activePeriodId || !selectedTemplateForApply) return;
    setIsBusy(true);
    setErrorMessage(null);
    try {
      await applyBudgetTemplate(activePeriodId, selectedTemplateForApply.id, false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] })
      ]);
      setSuccessMessage(t('templatesApplySuccess', { name: selectedTemplateForApply.name }));
      setView('list');
    } catch (err) {
      setErrorMessage(getApiErrorMessage(err, t('templatesApplyError')));
    } finally {
      setIsBusy(false);
    }
  };

  const templates = templatesQuery.data ?? [];

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={
        view === 'list'
          ? t('templatesTitleList')
          : view === 'snapshot'
            ? t('templatesTitleSnapshot')
            : view === 'edit'
              ? editingTemplate
                ? t('templatesTitleEdit')
                : t('templatesTitleNew')
              : t('templatesTitlePreview', { name: selectedTemplateForApply?.name ?? '' })
      }
    >
      <div className="space-y-4 pb-2">
        {view === 'list' ? (
          <>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('templatesListIntro')}
            </p>

            <div className="flex flex-col gap-2">
              {activePeriodId ? (
                <Button
                  type="button"
                  variant="primary"
                  fullWidth
                  disabled={isBusy}
                  onClick={handleOpenSnapshot}
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  {t('templatesSaveMonthButton')}
                </Button>
              ) : null}
              <Button
                type="button"
                variant="secondary"
                fullWidth
                disabled={isBusy}
                onClick={() => handleOpenEdit(null)}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('templatesCreateFromScratchButton')}
              </Button>
            </div>

            {templatesQuery.isLoading ? (
              <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                {t('templatesLoading')}
              </p>
            ) : templates.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-5 text-center dark:border-slate-700 dark:bg-slate-800/40">
                <Layers
                  className="mx-auto h-6 w-6 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {t('templatesEmptyTitle')}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t('templatesEmptyDesc')}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {templates.map((tpl) => {
                  const deltaVsCurrent =
                    currentMonthTotal > 0
                      ? Math.round((tpl.totalAllocatedAmount - currentMonthTotal) * 100) / 100
                      : 0;
                  const visibleItems = tpl.items.slice(0, 4);
                  const hiddenCount = Math.max(0, tpl.items.length - visibleItems.length);
                  const isConfirmingDelete = pendingDeleteId === tpl.id;

                  return (
                    <div
                      key={tpl.id}
                      className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-900"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-lg dark:bg-violet-950/60">
                            {tpl.icon}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                              {tpl.name}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                              <span className="tabular-nums">
                                {t('templatesItemsSummary', {
                                  count: tpl.items.length,
                                  amount: formatEuro(tpl.totalAllocatedAmount)
                                })}
                              </span>
                              {currentMonthTotal > 0 && Math.abs(deltaVsCurrent) >= 1 ? (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                                    deltaVsCurrent < 0
                                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                  }`}
                                >
                                  {deltaVsCurrent > 0 ? '+' : ''}
                                  {formatEuro(deltaVsCurrent)} {isEn ? 'vs now' : 'vs ce mois'}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-0.5">
                          <button
                            type="button"
                            aria-label={
                              isEn ? `Duplicate ${tpl.name}` : `Dupliquer ${tpl.name}`
                            }
                            onClick={() => {
                              setEditingTemplate(null);
                              setName(`${tpl.name}${isEn ? ' (copy)' : ' (copie)'}`.slice(0, 60));
                              setIcon(tpl.icon);
                              setItems(
                                tpl.items.map((item) => ({
                                  ...item
                                }))
                              );
                              setErrorMessage(null);
                              setView('edit');
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-violet-600 dark:text-slate-400 dark:hover:bg-slate-800"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={t('templatesEditAria', { name: tpl.name })}
                            onClick={() => handleOpenEdit(tpl)}
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-violet-600 dark:text-slate-400 dark:hover:bg-slate-800"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          {isConfirmingDelete ? (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setPendingDeleteId(null);
                                void handleDelete(tpl);
                              }}
                              className="rounded-xl bg-red-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-red-700"
                            >
                              {isEn ? 'Confirm' : 'Supprimer ?'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              aria-label={t('templatesDeleteAria', { name: tpl.name })}
                              disabled={isBusy}
                              onClick={() => setPendingDeleteId(tpl.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-xl text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Aperçu rapide des enveloppes du scénario */}
                      {visibleItems.length > 0 ? (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {visibleItems.map((item, idx) => (
                            <span
                              key={`${tpl.id}-chip-${idx}`}
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                            >
                              <span aria-hidden="true">{item.icon || '✉️'}</span>
                              <span className="max-w-[96px] truncate">{item.name}</span>
                              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                                {formatEuro(item.allocatedAmount)}
                              </span>
                            </span>
                          ))}
                          {hiddenCount > 0 ? (
                            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                              +{hiddenCount}
                            </span>
                          ) : null}
                        </div>
                      ) : null}

                      {activePeriodId ? (
                        <div className="mt-3">
                          <Button
                            type="button"
                            variant="violet"
                            fullWidth
                            disabled={isBusy}
                            onClick={() => {
                              setPendingDeleteId(null);
                              void handleOpenPreview(tpl);
                            }}
                          >
                            {activePeriodLabel
                              ? t('templatesApplyOnPeriodButton', { period: activePeriodLabel })
                              : t('templatesApplyButton')}
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : null}

        {view === 'snapshot' ? (
          <div className="space-y-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('templatesSnapshotIntro')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { icon: '🌿', fr: 'Mois normal', en: 'Normal month' },
                  { icon: '❄️', fr: 'Mois serré', en: 'Tight month' },
                  { icon: '✈️', fr: 'Vacances', en: 'Vacation' },
                  { icon: '🛡️', fr: 'Épargne max', en: 'Max savings' }
                ] as const
              ).map((preset) => (
                <button
                  key={preset.fr}
                  type="button"
                  onClick={() => {
                    setName(isEn ? preset.en : preset.fr);
                    setIcon(preset.icon);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <span aria-hidden="true">{preset.icon}</span>
                  <span>{isEn ? preset.en : preset.fr}</span>
                </button>
              ))}
            </div>
            <div>
              <label
                htmlFor="tpl-snapshot-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('templatesNameLabel')}
              </label>
              <input
                id="tpl-snapshot-name"
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('templatesSnapshotPlaceholder')}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TEMPLATE_ICONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setIcon(emoji)}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg ${
                    icon === emoji
                      ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/50'
                      : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => setView('list')}
              >
                {t('templatesBackButton')}
              </Button>
              <Button
                type="button"
                variant="primary"
                className="flex-1"
                disabled={isBusy}
                onClick={() => {
                  void handleSaveSnapshot();
                }}
              >
                {isBusy ? t('templatesSavingButton') : t('templatesSaveButton')}
              </Button>
            </div>
          </div>
        ) : null}

        {view === 'edit' ? (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="tpl-edit-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('templatesNameLabel')}
              </label>
              <input
                id="tpl-edit-name"
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('templatesEditPlaceholder')}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('templatesItemsCount', { count: items.length })}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setItems((prev) => [
                      ...prev,
                      {
                        pillar: 'variable_envelope',
                        name: '',
                        icon: '💡',
                        color: '#38BDF8',
                        allocatedAmount: 0
                      }
                    ])
                  }
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400"
                >
                  {t('templatesAddItemButton')}
                </button>
              </div>
              {availableEnvelopes.length > 0 ? (
                <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-700 dark:bg-slate-800/40">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {t('templatesPickFromMonthLabel')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {availableEnvelopes.map((env) => {
                      const alreadyAdded = items.some(
                        (it) =>
                          it.pillar === env.pillar &&
                          it.name.trim().toLowerCase() === env.name.trim().toLowerCase()
                      );
                      return (
                        <button
                          key={env.id}
                          type="button"
                          disabled={alreadyAdded}
                          onClick={() =>
                            setItems((prev) => [
                              ...prev.filter((p) => p.name.trim().length > 0),
                              {
                                pillar: env.pillar,
                                name: env.name,
                                icon: env.icon,
                                color: env.color,
                                allocatedAmount: env.allocatedAmount,
                                ...(env.linkedGoalId ? { linkedGoalId: env.linkedGoalId } : {})
                              }
                            ])
                          }
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            alreadyAdded
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 opacity-70 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500'
                          }`}
                        >
                          {env.icon} {env.name} {alreadyAdded ? '✓' : '+'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {items.map((item, idx) => (
                <div
                  key={`${item.pillar}-${idx}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <TemplateEnvelopeCombobox
                    value={item.name}
                    placeholder={t('templatesItemNamePlaceholder')}
                    ariaLabel={t('templatesItemNameAria', { index: idx + 1 })}
                    availableEnvelopes={availableEnvelopes}
                    onChangeName={(val) => {
                      const matched = availableEnvelopes.find(
                        (env) => env.name.toLowerCase() === val.trim().toLowerCase()
                      );
                      setItems((prev) =>
                        prev.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                name: val,
                                ...(matched
                                  ? {
                                      pillar: matched.pillar,
                                      icon: matched.icon,
                                      color: matched.color,
                                      ...(matched.linkedGoalId
                                        ? { linkedGoalId: matched.linkedGoalId }
                                        : {})
                                    }
                                  : {})
                              }
                            : p
                        )
                      );
                    }}
                    onSelectEnvelope={(env) => {
                      setItems((prev) =>
                        prev.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                name: env.name,
                                pillar: env.pillar,
                                icon: env.icon,
                                color: env.color,
                                ...(env.linkedGoalId ? { linkedGoalId: env.linkedGoalId } : {})
                              }
                            : p
                        )
                      );
                    }}
                  />
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    aria-label={t('templatesItemAmountAria', { index: idx + 1 })}
                    value={item.allocatedAmount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setItems((prev) =>
                        prev.map((p, i) =>
                          i === idx ? { ...p, allocatedAmount: Number.isFinite(val) ? val : 0 } : p
                        )
                      );
                    }}
                    className="min-h-11 w-24 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-right text-xs font-semibold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    aria-label={t('templatesRemoveItemAria', { index: idx + 1 })}
                    onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => setView('list')}
              >
                {t('templatesCancelButton')}
              </Button>
              <Button
                type="button"
                variant="primary"
                className="flex-1"
                disabled={isBusy}
                onClick={() => {
                  void handleSaveForm();
                }}
              >
                {isBusy ? t('templatesSavingButton') : t('templatesSaveButton')}
              </Button>
            </div>
          </div>
        ) : null}

        {view === 'preview' && previewResult ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/70">
              <div>
                <span className="text-slate-500 dark:text-slate-400">
                  {t('templatesRemainingToAllocate')}
                </span>
                <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {formatEuro(previewResult.summaryBefore.remainingToAllocate)} →{' '}
                  {formatEuro(previewResult.summaryAfter.remainingToAllocate)}
                </p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">
                  {t('templatesRemainingToLive')}
                </span>
                <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {formatEuro(previewResult.summaryBefore.remainingToLive)} →{' '}
                  {formatEuro(previewResult.summaryAfter.remainingToLive)}
                </p>
              </div>
            </div>

            {previewResult.warnings.length > 0 ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/60 dark:bg-amber-950/40">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('templatesWarningsTitle')}</span>
                </div>
                <ul className="mt-1 space-y-1 text-xs text-amber-800 dark:text-amber-200">
                  {previewResult.warnings.map((w) => (
                    <li key={w}>• {w}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {previewResult.changes.map((c, idx) => (
                <div
                  key={`${c.pillar}-${c.name}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                      {c.icon} {c.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {c.status === 'created'
                        ? t('templatesStatusCreated')
                        : c.status === 'reset_to_zero'
                          ? t('templatesStatusResetToZero')
                          : c.status === 'updated'
                            ? t('templatesStatusUpdated')
                            : t('templatesStatusUnchanged')}
                    </p>
                  </div>
                  <span className="shrink-0 font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {formatEuro(c.previousAmount)} → {formatEuro(c.newAmount)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                disabled={isBusy}
                onClick={() => setView('list')}
              >
                {t('templatesBackButton')}
              </Button>
              <Button
                type="button"
                variant="primary"
                className="flex-1"
                disabled={isBusy}
                onClick={() => {
                  void handleConfirmApply();
                }}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {isBusy ? t('templatesApplyingButton') : t('templatesConfirmApplyButton')}
              </Button>
            </div>
          </div>
        ) : null}

        {successMessage ? (
          <p
            role="status"
            className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            {successMessage}
          </p>
        ) : null}

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300"
          >
            {errorMessage}
          </p>
        ) : null}
      </div>
    </BottomSheet>
  );
}
