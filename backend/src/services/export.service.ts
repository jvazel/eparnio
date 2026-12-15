import { Types } from 'mongoose';
import { AppError } from '../middlewares/error.middleware';
import { AssetAccountModel } from '../models/AssetAccount.model';
import { toBudgetResponse } from '../models/Budget.model';
import { BudgetPeriodModel, toBudgetPeriodResponse } from '../models/BudgetPeriod.model';
import { BudgetTemplateModel, toBudgetTemplateResponse } from '../models/BudgetTemplate.model';
import { EnvelopeModel, toEnvelopeResponse } from '../models/Envelope.model';
import { PayeeRuleModel, toPayeeRuleResponse } from '../models/PayeeRule.model';
import { SavingsGoalModel, toSavingsGoalResponse } from '../models/SavingsGoal.model';
import { TransactionModel, toTransactionResponse } from '../models/Transaction.model';
import { UserModel } from '../models/User.model';
import { assertBudgetAccess } from './budgetAccess.service';
import { importJsonBackup, previewJsonBackup } from './jsonImport.service';

/**
 * Normalise un libellé en slug ASCII strict pour les en-têtes `Content-Disposition`.
 */
export function sanitizeDownloadSlug(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  return normalized || 'budget';
}

/**
 * Protège une cellule CSV contre l'injection de formules (=, +, -, @, tab, CR)
 * et applique les guillemets RFC 4180 si nécessaire (séparateur `;`).
 */
export function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) {
    return '';
  }

  const raw = String(value);
  if (raw.length === 0) {
    return '';
  }

  const safe = /^[\t\r ]*[=+\-@]/.test(raw) || /^[\t\r]/.test(raw) ? `'${raw}` : raw;

  if (
    safe.includes(';') ||
    safe.includes(',') ||
    safe.includes('"') ||
    safe.includes('\n') ||
    safe.includes('\r')
  ) {
    return `"${safe.replace(/"/g, '""')}"`;
  }

  return safe;
}

function formatCsvDate(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toISOString().slice(0, 10);
}

async function loadMemberProfilesMap(
  budgetOwnerId: Types.ObjectId,
  memberUserIds: Types.ObjectId[]
): Promise<Map<string, { displayName?: string; avatarEmoji?: string; email?: string }>> {
  const uniqueIds = Array.from(
    new Set([budgetOwnerId.toString(), ...memberUserIds.map((id) => id.toString())])
  );
  const users = await UserModel.find({ _id: { $in: uniqueIds } }).select(
    'displayName avatarEmoji email'
  );
  const map = new Map<string, { displayName?: string; avatarEmoji?: string; email?: string }>();
  for (const user of users) {
    map.set(user._id.toString(), {
      displayName: user.displayName,
      avatarEmoji: user.avatarEmoji,
      email: user.email
    });
  }
  return map;
}

export interface ExportBudgetCsvParams {
  budgetId: string;
  userId?: string;
  periodId?: string;
  year?: number;
}

export interface ExportBudgetCsvResult {
  csvContent: string;
  filename: string;
}

/**
 * Construit le contenu CSV UTF-8 (avec BOM) et le nom de fichier d'export pour un budget.
 */
export async function buildBudgetCsvExport({
  budgetId,
  userId,
  periodId,
  year
}: ExportBudgetCsvParams): Promise<ExportBudgetCsvResult> {
  const { budget } = await assertBudgetAccess(budgetId, userId);

  let periods = [];
  if (periodId) {
    const targetPeriod = await BudgetPeriodModel.findOne({
      _id: periodId,
      budgetId: budget._id
    });
    if (!targetPeriod) {
      throw new AppError('Période budgétaire introuvable sur ce budget', 404);
    }
    periods = [targetPeriod];
  } else if (year) {
    periods = await BudgetPeriodModel.find({ budgetId: budget._id, year }).sort({
      year: 1,
      month: 1
    });
  } else {
    periods = await BudgetPeriodModel.find({ budgetId: budget._id }).sort({
      year: 1,
      month: 1
    });
  }

  const periodIds = periods.map((p) => p._id);
  const periodById = new Map(periods.map((p) => [p._id.toString(), p]));

  const [envelopes, transactions, goals, profiles] = await Promise.all([
    periodIds.length > 0
      ? EnvelopeModel.find({ budgetPeriodId: { $in: periodIds } }).sort({
          date: 1,
          pillar: 1,
          order: 1
        })
      : Promise.resolve([]),
    periodIds.length > 0
      ? TransactionModel.find({ budgetPeriodId: { $in: periodIds } }).sort({
          date: 1,
          createdAt: 1
        })
      : Promise.resolve([]),
    SavingsGoalModel.find({ budgetId: budget._id }).sort({ order: 1, createdAt: 1 }),
    loadMemberProfilesMap(
      budget.ownerId,
      budget.members.map((m) => m.userId)
    )
  ]);

  const envelopeById = new Map(envelopes.map((e) => [e._id.toString(), e]));
  const goalById = new Map(goals.map((g) => [g._id.toString(), g]));

  interface CsvRowEntry {
    sortDate: number;
    cells: Array<string | number | null | undefined>;
  }

  const rows: CsvRowEntry[] = [];

  for (const env of envelopes) {
    if (env.pillar === 'variable_envelope') continue;
    const period = periodById.get(env.budgetPeriodId.toString());
    const memberName = env.memberId
      ? profiles.get(env.memberId.toString())?.displayName ?? ''
      : '';
    const linkedGoalName = env.linkedGoalId
      ? goalById.get(env.linkedGoalId.toString())?.name
      : undefined;

    const typeLabel =
      env.pillar === 'income'
        ? 'Revenu'
        : env.pillar === 'fixed_charge'
          ? 'Charge fixe'
          : 'Épargne';
    const categoryLabel = linkedGoalName ?? typeLabel;
    const statusLabel = env.isPaid ? 'Pointé / Payé' : 'À venir';

    rows.push({
      sortDate: new Date(env.date).getTime(),
      cells: [
        formatCsvDate(env.date),
        period?.label ?? '',
        typeLabel,
        categoryLabel,
        env.name,
        Math.abs(env.allocatedAmount).toFixed(2),
        statusLabel,
        memberName,
        '',
        '0.00',
        Math.abs(env.allocatedAmount).toFixed(2),
        '',
        '',
        env.pillar === 'fixed_charge' && env.isSubscription ? 'Oui' : ''
      ]
    });
  }

  for (const tx of transactions) {
    const period = periodById.get(tx.budgetPeriodId.toString());
    const env = envelopeById.get(tx.envelopeId.toString());
    const payerName = profiles.get(tx.paidByUserId.toString())?.displayName ?? '';
    const typeLabel =
      tx.type === 'income'
        ? 'Remboursement'
        : tx.type === 'transfer'
          ? 'Virement'
          : 'Dépense variable';
    const rawAmount = Math.abs(tx.amount);
    const reimbursedAmount = Math.max(0, tx.reimbursedAmount ?? 0);
    const netAmount = Math.max(0, rawAmount - reimbursedAmount);
    const reimbursementStatusLabel =
      tx.reimbursementStatus === 'reimbursed'
        ? 'Remboursé'
        : tx.reimbursementStatus === 'partial'
          ? 'Remb. partiel'
          : tx.reimbursementStatus === 'expected'
            ? 'Remb. attendu'
            : '';
    const tagsLabel = (tx.tags ?? []).map((tag) => `#${tag}`).join(' ');

    rows.push({
      sortDate: new Date(tx.date).getTime(),
      cells: [
        formatCsvDate(tx.date),
        period?.label ?? '',
        typeLabel,
        env?.name ?? 'Enveloppe',
        tx.label,
        rawAmount.toFixed(2),
        'Enregistrée',
        payerName,
        tx.notes ?? '',
        reimbursedAmount.toFixed(2),
        netAmount.toFixed(2),
        reimbursementStatusLabel,
        tagsLabel,
        ''
      ]
    });
  }

  for (const goal of goals) {
    for (const withdrawal of goal.withdrawals ?? []) {
      const wTime = new Date(withdrawal.date).getTime();
      const matchesFilter = periodId
        ? periods.some(
            (p) => wTime >= p.startDate.getTime() && wTime <= p.endDate.getTime()
          )
        : year
          ? new Date(withdrawal.date).getUTCFullYear() === year ||
            periods.some(
              (p) => wTime >= p.startDate.getTime() && wTime <= p.endDate.getTime()
            )
          : true;

      if (!matchesFilter) continue;

      const matchedPeriod = periods.find(
        (p) => wTime >= p.startDate.getTime() && wTime <= p.endDate.getTime()
      );
      const memberName = withdrawal.memberId
        ? profiles.get(withdrawal.memberId.toString())?.displayName ?? ''
        : '';

      rows.push({
        sortDate: wTime,
        cells: [
          formatCsvDate(withdrawal.date),
          matchedPeriod?.label ?? '',
          'Retrait épargne',
          goal.name,
          withdrawal.label,
          Math.abs(withdrawal.amount).toFixed(2),
          'Effectué',
          memberName,
          withdrawal.notes ?? '',
          '0.00',
          Math.abs(withdrawal.amount).toFixed(2),
          '',
          '',
          ''
        ]
      });
    }
  }

  rows.sort((a, b) => a.sortDate - b.sortDate);

  const header = [
    'Date',
    'Période',
    'Type',
    'Catégorie / Enveloppe',
    'Libellé',
    'Montant (EUR)',
    'Statut',
    'Membre',
    'Notes',
    'Remboursé (EUR)',
    'Coût net (EUR)',
    'Statut remboursement',
    'Tags',
    'Abonnement'
  ];

  const lines = [
    header.map(escapeCsvCell).join(';'),
    ...rows.map((row) => row.cells.map(escapeCsvCell).join(';'))
  ];

  const csvContent = `\uFEFF${lines.join('\r\n')}`;
  const slug = sanitizeDownloadSlug(budget.name);
  const scope =
    periodId && periods[0]
      ? `${periods[0].year}-${String(periods[0].month).padStart(2, '0')}`
      : year
        ? String(year)
        : 'complet';

  return {
    csvContent,
    filename: `eparnio-${slug}-${scope}.csv`
  };
}

/**
 * Construit la sauvegarde JSON complète (schéma v2) et le nom de fichier d'export pour un budget.
 */
export async function buildBudgetJsonExport(budgetId: string, userId?: string) {
  const { budget } = await assertBudgetAccess(budgetId, userId);

  const [periods, envelopes, transactions, goals, assets, payeeRules, templates, profiles] =
    await Promise.all([
      BudgetPeriodModel.find({ budgetId: budget._id }).sort({ year: 1, month: 1 }),
      EnvelopeModel.find({ budgetId: budget._id }).sort({
        budgetPeriodId: 1,
        pillar: 1,
        order: 1
      }),
      TransactionModel.find({ budgetId: budget._id }).sort({ date: 1, createdAt: 1 }),
      SavingsGoalModel.find({ budgetId: budget._id }).sort({ order: 1, createdAt: 1 }),
      AssetAccountModel.find({ budgetId: budget._id }).sort({ createdAt: 1 }),
      PayeeRuleModel.find({ budgetId: budget._id }).sort({ order: 1, createdAt: 1 }),
      BudgetTemplateModel.find({ budgetId: budget._id }).sort({ createdAt: 1 }),
      loadMemberProfilesMap(
        budget.ownerId,
        budget.members.map((m) => m.userId)
      )
    ]);

  const slug = sanitizeDownloadSlug(budget.name);

  return {
    filename: `eparnio-backup-${slug}.json`,
    payload: {
      status: 'ok' as const,
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      budget: toBudgetResponse(budget, profiles),
      periods: periods.map(toBudgetPeriodResponse),
      envelopes: envelopes.map(toEnvelopeResponse),
      transactions: transactions.map(toTransactionResponse),
      goals: goals.map(toSavingsGoalResponse),
      payeeRules: payeeRules.map(toPayeeRuleResponse),
      templates: templates.map(toBudgetTemplateResponse),
      assets: assets.map((asset) => ({
        id: asset._id.toString(),
        budgetId: asset.budgetId.toString(),
        name: asset.name,
        category: asset.category,
        icon: asset.icon,
        color: asset.color,
        currentBalance: asset.currentBalance,
        history: (asset.history ?? []).map((point) => ({
          date: new Date(point.date).toISOString(),
          balance: point.balance
        })),
        operations: (asset.operations ?? []).map((op) => ({
          ...(op._id ? { id: op._id.toString() } : {}),
          date: new Date(op.date).toISOString(),
          type: op.type,
          amount: op.amount,
          label: op.label,
          balanceAfter: op.balanceAfter,
          counterpartyType: op.counterpartyType,
          ...(op.counterpartyId ? { counterpartyId: op.counterpartyId } : {}),
          ...(op.counterpartyName ? { counterpartyName: op.counterpartyName } : {})
        })),
        createdAt: asset.createdAt.toISOString(),
        updatedAt: asset.updatedAt.toISOString()
      }))
    }
  };
}

/**
 * Valide une sauvegarde JSON sans écriture en base et retourne son aperçu.
 */
export function previewBudgetJsonBackup(rawInput: unknown) {
  return previewJsonBackup(rawInput);
}

/**
 * Restaure une sauvegarde JSON en créant un nouvel espace budgétaire (`create_new`).
 */
export async function importBudgetJsonBackupCreateNew(rawInput: unknown, userId?: string) {
  if (!userId) {
    throw new AppError('Authentification requise', 401);
  }

  return importJsonBackup({
    rawInput,
    userId,
    mode: 'create_new'
  });
}

/**
 * Restaure une sauvegarde JSON en remplaçant un espace budgétaire existant (`replace_existing`).
 */
export async function importBudgetJsonBackupReplaceExisting(
  rawInput: unknown,
  targetBudgetId: string,
  userId?: string
) {
  if (!userId) {
    throw new AppError('Authentification requise', 401);
  }

  return importJsonBackup({
    rawInput,
    userId,
    mode: 'replace_existing',
    targetBudgetId
  });
}
