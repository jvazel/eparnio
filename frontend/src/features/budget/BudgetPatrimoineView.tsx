import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, History, Landmark, Pencil, Plus, Search, Settings, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { NumericKeypad } from '../../components/ui/NumericKeypad';
import { useTranslation } from '../../i18n';
import { formatDateKeyDDMMYYYY } from '../../services/calendar.service';
import {
  createAssetAccount,
  deleteAssetAccount,
  deleteAssetOperation,
  fetchBudgetNetWorth,
  recordAssetOperation,
  updateAssetAccount,
  type AssetAccountDTO,
  type AssetCategory,
} from '../../services/netWorth.service';
import type { SavingsGoalItem } from '../../types/budget.types';
import { triggerHaptic } from '../../utils/haptics';

interface BudgetPatrimoineViewProps {
  budgetId: string;
  activePeriodId?: string;
  goals?: SavingsGoalItem[];
  addAccountTrigger?: number;
}

const CATEGORY_OPTION_KEYS: Array<{ key: AssetCategory; labelKey: string; icon: string }> = [
  { key: 'cash', labelKey: 'patrimoineCategoryCash', icon: '🏦' },
  { key: 'investment', labelKey: 'patrimoineCategoryInvestment', icon: '📈' },
  { key: 'real_estate', labelKey: 'patrimoineCategoryRealEstate', icon: '🏠' },
  { key: 'crypto', labelKey: 'patrimoineCategoryCrypto', icon: '₿' },
  { key: 'liability', labelKey: 'patrimoineCategoryLiability', icon: '💳' },
];

export function BudgetPatrimoineView({
  budgetId,
  activePeriodId,
  goals = [],
  addAccountTrigger = 0,
}: BudgetPatrimoineViewProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const queryClient = useQueryClient();
  const [editingAccount, setEditingAccount] = useState<AssetAccountDTO | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<AssetCategory | 'all'>('all');
  const [fullHistoryAccount, setFullHistoryAccount] = useState<AssetAccountDTO | null>(null);
  const [historySearch, setHistorySearch] = useState('');
  const [editMode, setEditMode] = useState<'add' | 'withdraw' | 'set'>('add');
  const [sheetTab, setSheetTab] = useState<'operation' | 'settings'>('operation');
  const [opLabel, setOpLabel] = useState('');
  const [counterpartyType, setCounterpartyType] = useState<
    'external' | 'asset' | 'savings_goal' | 'budget_period'
  >('external');
  const [counterpartyId, setCounterpartyId] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [amountInput, setAmountInput] = useState('0');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<AssetCategory>('cash');

  const lastAddTriggerRef = useRef(addAccountTrigger);

  useEffect(() => {
    if (addAccountTrigger > lastAddTriggerRef.current) {
      setAmountInput('0');
      setIsAddOpen(true);
    }
    lastAddTriggerRef.current = addAccountTrigger;
  }, [addAccountTrigger]);

  const { data: netWorth, isLoading } = useQuery({
    queryKey: ['net-worth', budgetId],
    queryFn: () => fetchBudgetNetWorth(budgetId),
    enabled: Boolean(budgetId),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const parsed = Number.parseFloat(amountInput.replace(',', '.')) || 0;
      const cat = CATEGORY_OPTION_KEYS.find((c) => c.key === newCategory);
      return createAssetAccount(budgetId, {
        name: newName.trim() || (cat ? t(cat.labelKey) : t('patrimoineDefaultAccountName')),
        category: newCategory,
        icon: cat?.icon || '🏦',
        currentBalance: parsed,
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] });
      setIsAddOpen(false);
      setNewName('');
      setAmountInput('0');
    },
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!editingAccount) return;
      const parsed = Number.parseFloat(amountInput.replace(',', '.')) || 0;
      const trimmedName = newName.trim();
      if (
        (trimmedName && trimmedName !== editingAccount.name) ||
        newCategory !== editingAccount.category
      ) {
        const cat = CATEGORY_OPTION_KEYS.find((c) => c.key === newCategory);
        await updateAssetAccount(budgetId, editingAccount.id, {
          name: trimmedName || editingAccount.name,
          category: newCategory,
          ...(cat ? { icon: cat.icon } : {}),
        });
      }
      if (parsed > 0 || editMode === 'set') {
        await recordAssetOperation(budgetId, editingAccount.id, {
          mode: editMode,
          amount: parsed,
          label: opLabel.trim() || undefined,
          counterpartyType,
          counterpartyId: counterpartyId || undefined,
          periodId: counterpartyType === 'budget_period' ? activePeriodId : undefined,
        });
      }
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({ queryKey: ['period'] }),
        queryClient.invalidateQueries({ queryKey: ['envelopes'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
      ]);
      setEditingAccount(null);
      setOpLabel('');
      setCounterpartyType('external');
      setCounterpartyId('');
      setAmountInput('0');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => {
      if (!editingAccount) return Promise.resolve();
      return deleteAssetAccount(budgetId, editingAccount.id);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] });
      setEditingAccount(null);
      setNewName('');
      setAmountInput('0');
    },
  });

  const deleteOpMutation = useMutation({
    mutationFn: ({ assetId, operationId }: { assetId: string; operationId: string }) =>
      deleteAssetOperation(budgetId, assetId, operationId),
    onSuccess: async (updatedAsset) => {
      setFullHistoryAccount(updatedAsset);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['net-worth', budgetId] }),
        queryClient.invalidateQueries({ queryKey: ['calendar'] }),
      ]);
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-36 rounded-2xl bg-white dark:bg-slate-800 animate-pulse" />
        <div className="h-48 rounded-2xl bg-white dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  if (!netWorth) return null;

  return (
    <div className="space-y-4">
      {/* Carte Hero Patrimoine Net */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Landmark className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('patrimoineTitle')}
          </h3>
        </div>

        <p
          className={`text-3xl font-bold tabular-nums ${
            netWorth.netWorth >= 0
              ? 'text-slate-900 dark:text-slate-100'
              : 'text-red-500 dark:text-red-400'
          }`}
        >
          {netWorth.netWorth.toLocaleString('fr-FR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{' '}
          €
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/30">
            <p className="text-emerald-700 dark:text-emerald-300">{t('patrimoineAssets')}</p>
            <p className="font-bold tabular-nums text-emerald-700 dark:text-emerald-200">
              {netWorth.totalAssets.toLocaleString('fr-FR')} €
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-900/30">
            <p className="text-red-700 dark:text-red-300">{t('patrimoineLiabilities')}</p>
            <p className="font-bold tabular-nums text-red-700 dark:text-red-200">
              {netWorth.totalLiabilities.toLocaleString('fr-FR')} €
            </p>
          </div>
        </div>
      </div>

      {/* Courbe d'évolution */}
      {netWorth.history.length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
            {t('patrimoineEvolutionTitle')}
          </h4>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={netWorth.history.map((pt) => ({
                  ...pt,
                  formattedDate: formatDateKeyDDMMYYYY(pt.dateKey),
                }))}
                margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                <XAxis dataKey="formattedDate" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis
                  tick={{ fontSize: 10, fill: '#94A3B8' }}
                  tickFormatter={(v: number) => `${Math.round(v)}€`}
                />
                <Tooltip
                  formatter={(value: unknown) => [
                    `${Number(value).toLocaleString('fr-FR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })} €`,
                    t('patrimoineNetWorthSeries'),
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 20px rgba(15,23,42,0.12)',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="netWorth"
                  name={t('patrimoineNetWorthSeries')}
                  stroke="#7C3AED"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Filtre par catégorie */}
      <DropdownSelect
        label={t('patrimoineFilterCategoryLabel')}
        value={categoryFilter}
        onChange={(v) => setCategoryFilter(v as AssetCategory | 'all')}
        options={[
          { value: 'all', label: t('patrimoineAllCategories'), icon: '📋' },
          ...CATEGORY_OPTION_KEYS.map((c) => ({
            value: c.key,
            label: t(c.labelKey),
            icon: c.icon,
          })),
        ]}
      />

      {/* Liste des comptes */}
      {netWorth.accounts.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-sm p-6 text-center space-y-3">
          <p className="text-3xl">🏦</p>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('patrimoineEmptyTitle')}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('patrimoineEmptyDesc')}
          </p>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              setAmountInput('0');
              setIsAddOpen(true);
            }}
            className="px-4 py-2.5 rounded-2xl bg-violet-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            {t('patrimoineAddFirstAccount')}
          </button>
        </div>
      ) : (
      <div className="space-y-2.5">
        {netWorth.accounts
          .filter((acc) => categoryFilter === 'all' || acc.category === categoryFilter)
          .map((acc) => {
            const catItem = CATEGORY_OPTION_KEYS.find((c) => c.key === acc.category);
            const catLabel = catItem ? t(catItem.labelKey) : acc.category;
            return (
          <button
            key={acc.id}
            type="button"
            aria-label={t('patrimoineEditAccountAria', { name: acc.name })}
            onClick={() => {
              triggerHaptic('light');
              setEditingAccount(acc);
              setSheetTab('operation');
              setEditMode('add');
              setNewName(acc.name);
              setNewCategory(acc.category);
              setAmountInput('0');
            }}
            className="w-full text-left bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-sm p-3.5 flex items-center justify-between gap-3 active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-lg shrink-0">
                {acc.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {acc.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {catLabel}
                  {acc.linkedGoals.length > 0 && (
                    <span className="text-violet-600 dark:text-violet-400">
                      {' '}
                      {t('patrimoineLinkedGoals', {
                        goals: acc.linkedGoals.map((g) => g.name).join(', '),
                      })}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`text-sm font-bold tabular-nums ${
                  acc.category === 'liability'
                    ? 'text-red-500 dark:text-red-400'
                    : 'text-slate-900 dark:text-slate-100'
                }`}
              >
                {acc.category === 'liability' ? '-' : ''}
                {acc.currentBalance.toLocaleString('fr-FR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{' '}
                €
              </span>
              <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center">
                <Pencil className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
            );
          })}
      </div>
      )}

      {/* BottomSheet Ajout / Mise à jour */}
      <BottomSheet
        isOpen={isAddOpen || Boolean(editingAccount)}
        onClose={() => {
          setIsAddOpen(false);
          setEditingAccount(null);
        }}
        title={editingAccount ? editingAccount.name : t('patrimoineNewAccountTitle')}
        headerActions={
          editingAccount ? (
            <>
              <button
                type="button"
                aria-label={t('patrimoineViewHistoryAria')}
                onClick={() => {
                  triggerHaptic('light');
                  setFullHistoryAccount(editingAccount);
                  setHistorySearch('');
                  setEditingAccount(null);
                }}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <History className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label={t('patrimoineAccountSettingsAria')}
                onClick={() => {
                  triggerHaptic('light');
                  setSheetTab((prev) => (prev === 'settings' ? 'operation' : 'settings'));
                }}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition-colors ${
                  sheetTab === 'settings'
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Settings className="h-5 w-5" />
              </button>
            </>
          ) : undefined
        }
        footer={
          <div className="space-y-2">
            <button
              type="button"
              disabled={createMutation.isPending || updateMutation.isPending}
              onClick={() => {
                triggerHaptic('success');
                if (editingAccount) {
                  updateMutation.mutate();
                } else {
                  createMutation.mutate();
                }
              }}
              className="w-full py-3.5 rounded-2xl bg-[#1D7DFA] text-white font-semibold text-sm"
            >
              {t('patrimoineSave')}
            </button>

            {editingAccount && (
              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => {
                  triggerHaptic('warning');
                  deleteMutation.mutate();
                }}
                className="w-full py-2.5 rounded-2xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold text-xs"
              >
                {deleteMutation.isPending ? t('patrimoineDeleting') : t('patrimoineDeleteAccount')}
              </button>
            )}
          </div>
        }
      >
        <div className="space-y-3">

            {(!editingAccount || sheetTab === 'operation') && (
              <p className="text-center text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {amountInput} €
              </p>
            )}

            {editingAccount && sheetTab === 'operation' && (
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-1.5 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-2xl">
                  {(
                    [
                      { key: 'add', label: t('patrimoineModeAdd'), activeClass: 'bg-emerald-500 text-white shadow-sm' },
                      { key: 'withdraw', label: t('patrimoineModeWithdraw'), activeClass: 'bg-red-500 text-white shadow-sm' },
                      { key: 'set', label: t('patrimoineModeSet'), activeClass: 'bg-violet-600 text-white shadow-sm' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => {
                        if (editMode !== m.key) triggerHaptic('light');
                        setEditMode(m.key);
                      }}
                      className={`py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        editMode === m.key
                          ? m.activeClass
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-center text-slate-500 dark:text-slate-400 tabular-nums">
                  {t('patrimoineNewBalancePrefix')}{' '}
                  <strong>
                    {(editMode === 'add'
                      ? editingAccount.currentBalance +
                        (Number.parseFloat(amountInput.replace(',', '.')) || 0)
                      : editMode === 'withdraw'
                        ? Math.max(
                            0,
                            editingAccount.currentBalance -
                              (Number.parseFloat(amountInput.replace(',', '.')) || 0)
                          )
                        : Number.parseFloat(amountInput.replace(',', '.')) || 0
                    ).toLocaleString('fr-FR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    €
                  </strong>
                </p>
              </div>
            )}

            <div className="space-y-3">
              {editingAccount ? (
                sheetTab === 'settings' ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder={t('patrimoineAccountNamePlaceholder')}
                      className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-eparnio-violet focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                    />
                    <DropdownSelect
                      label={t('patrimoineCategoryLabel')}
                      value={newCategory}
                      onChange={(v) => setNewCategory(v as AssetCategory)}
                      options={CATEGORY_OPTION_KEYS.map((c) => ({
                        value: c.key,
                        label: t(c.labelKey),
                        icon: c.icon,
                      }))}
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={opLabel}
                      onChange={(e) => setOpLabel(e.target.value)}
                      placeholder={t('patrimoineOpLabelPlaceholder')}
                      className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-eparnio-violet focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                    />
                      {editMode !== 'set' && (
                        <div className="space-y-2">
                          <DropdownSelect
                            label={
                              editMode === 'add'
                                ? t('patrimoineSourceLabel')
                                : t('patrimoineDestinationLabel')
                            }
                            value={counterpartyType}
                            onChange={(v) => {
                              setCounterpartyType(
                                v as
                                  | 'external'
                                  | 'asset'
                                  | 'savings_goal'
                                  | 'budget_period'
                              );
                              setCounterpartyId('');
                            }}
                            options={[
                              { value: 'external', label: t('patrimoineCounterpartyExternal'), icon: '🌐' },
                              { value: 'asset', label: t('patrimoineCounterpartyAsset'), icon: '🏦' },
                              ...(goals.length > 0
                                ? [{ value: 'savings_goal', label: t('patrimoineCounterpartySavingsGoal'), icon: '🐷' }]
                                : []),
                              ...(activePeriodId
                                ? [
                                    {
                                      value: 'budget_period',
                                      label:
                                        editMode === 'add'
                                          ? t('patrimoineCounterpartyBudgetRemaining')
                                          : t('patrimoineCounterpartyBudgetMonth'),
                                      icon: '📅',
                                    },
                                  ]
                                : []),
                            ]}
                          />

                          {counterpartyType === 'asset' && (
                            <DropdownSelect
                              label={t('patrimoineCounterpartyAccountLabel')}
                              emptyOptionLabel={t('patrimoineCounterpartyAccountEmpty')}
                              value={counterpartyId}
                              onChange={setCounterpartyId}
                              options={netWorth.accounts
                                .filter((a) => a.id !== editingAccount.id)
                                .map((a) => ({
                                  value: a.id,
                                  label: a.name,
                                  icon: a.icon,
                                  sublabel: `${a.currentBalance.toFixed(0)} €`,
                                }))}
                            />
                          )}

                          {counterpartyType === 'savings_goal' && (
                            <DropdownSelect
                              label={t('patrimoineCounterpartyGoalLabel')}
                              emptyOptionLabel={t('patrimoineCounterpartyGoalEmpty')}
                              value={counterpartyId}
                              onChange={setCounterpartyId}
                              options={goals.map((g) => ({
                                value: g.id,
                                label: g.name,
                                icon: g.icon,
                                sublabel: `${g.currentAmount.toFixed(0)} €`,
                              }))}
                            />
                          )}
                        </div>
                      )}
                    </div>
                )
              ) : (
                <>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={t('patrimoineNewAccountPlaceholder')}
                    className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-eparnio-violet focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                  />
                  <DropdownSelect
                    label={t('patrimoineCategoryLabel')}
                    value={newCategory}
                    onChange={(v) => setNewCategory(v as AssetCategory)}
                    options={CATEGORY_OPTION_KEYS.map((c) => ({
                      value: c.key,
                      label: t(c.labelKey),
                      icon: c.icon,
                    }))}
                  />
                </>
              )}
            </div>

            <NumericKeypad value={amountInput} onChange={setAmountInput} />
        </div>
      </BottomSheet>

      {/* Page plein écran Historique complet */}
      {fullHistoryAccount && (
        <div className="fixed inset-0 z-50 bg-[#F6F7FB] dark:bg-slate-900 flex flex-col max-w-md mx-auto">
          <div className="bg-white dark:bg-slate-800 px-4 py-3.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                setFullHistoryAccount(null);
              }}
              aria-label={t('patrimoineBackAria')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-card transition-transform active:scale-95 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {fullHistoryAccount.icon} {fullHistoryAccount.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {t('patrimoineBalanceDisplay', {
                  amount: fullHistoryAccount.currentBalance.toFixed(2),
                })}
              </p>
            </div>
          </div>

          <div className="p-4 pb-2">
            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 rounded-2xl px-3 py-2.5 border border-slate-100 dark:border-slate-700">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder={t('patrimoineHistorySearchPlaceholder')}
                className="w-full text-xs bg-transparent text-slate-900 dark:text-slate-100 outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-2">
            {(fullHistoryAccount.operations ?? [])
              .filter((op) => {
                const q = historySearch.trim().toLowerCase();
                if (!q) return true;
                return (
                  op.label.toLowerCase().includes(q) ||
                  (op.counterpartyName ?? '').toLowerCase().includes(q)
                );
              })
              .map((op) => {
                const isPos = op.type === 'add' || op.type === 'transfer_in';
                return (
                  <div
                    key={op.id || op.date}
                    className="bg-white dark:bg-slate-800 rounded-2xl p-3.5 shadow-sm flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {op.label}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(op.date).toLocaleDateString('fr-FR')}
                        {op.counterpartyName ? ` • ${op.counterpartyName}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="text-right">
                        <p
                          className={`text-sm font-bold tabular-nums ${
                            isPos
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-red-500 dark:text-red-400'
                          }`}
                        >
                          {isPos ? '+' : '-'}
                          {op.amount.toFixed(2)} €
                        </p>
                        <p className="text-[11px] text-slate-400 tabular-nums">
                          {t('patrimoineBalanceDisplay', {
                            amount: op.balanceAfter.toFixed(2),
                          })}
                        </p>
                      </div>
                      {op.id && (
                        <button
                          type="button"
                          disabled={deleteOpMutation.isPending}
                          aria-label={t('patrimoineDeleteOpAria', { label: op.label })}
                          onClick={() => {
                            triggerHaptic('warning');
                            deleteOpMutation.mutate({
                              assetId: fullHistoryAccount.id,
                              operationId: op.id,
                            });
                          }}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
