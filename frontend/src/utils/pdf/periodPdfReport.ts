import type { NetWorthData } from "../../services/netWorth.service";
import type {
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem,
  TransactionItem
} from "../../types/budget.types";
import {
  assemblePdfDocument,
  formatPdfCurrency,
  formatPdfDateFr,
  PDF_COPY,
  resolvePdfLanguage,
  sanitizeFilenamePart,
  triggerBlobDownload,
  truncatePdfText,
  type PdfLanguage,
  type PdfLineSpec
} from "./pdfEngine";

export interface PeriodPdfReportInput {
  budgetName: string;
  periodLabel: string;
  analytics: PeriodAnalytics;
  envelopes: EnvelopeItem[];
  goals: SavingsGoalItem[];
  transactions?: TransactionItem[];
  netWorth?: NetWorthData;
  serenity?: {
    score: number;
    status: string;
  };
  language?: PdfLanguage;
  generatedAt?: Date;
}

function roundCurrency(value: number): number {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

function computeEstimatedCheckingBalance(
  envelopes: EnvelopeItem[],
  spentVariables: number
): number | null {
  const hasPaidItems = envelopes.some(
    (e) => (e.pillar === 'income' || e.pillar === 'fixed_charge' || e.pillar === 'savings') && e.isPaid
  );
  if (!hasPaidItems) return null;

  let paidIncome = 0;
  let paidFixed = 0;
  let paidSavings = 0;
  for (const env of envelopes) {
    if (!env.isPaid) continue;
    if (env.pillar === 'income') paidIncome += env.allocatedAmount;
    else if (env.pillar === 'fixed_charge') paidFixed += env.allocatedAmount;
    else if (env.pillar === 'savings') paidSavings += env.allocatedAmount;
  }
  return roundCurrency(paidIncome - paidFixed - paidSavings - spentVariables);
}

function buildTransactionDetailNote(
  tx: TransactionItem,
  copy: (typeof PDF_COPY)[PdfLanguage],
  memberNameById: Map<string, string>,
  isShared: boolean
): string {
  const parts: string[] = [];

  if (isShared && tx.paidByUserId) {
    const payer = memberNameById.get(tx.paidByUserId);
    if (payer) parts.push(payer);
  }

  if (tx.reimbursementStatus && tx.reimbursementStatus !== 'none') {
    const reimbursed = tx.reimbursedAmount ?? 0;
    const netCost = Math.max(0, roundCurrency(tx.amount - reimbursed));
    if (tx.reimbursementStatus === 'reimbursed') {
      parts.push(`${copy.reimbursementDone} (${copy.netLabel} ${formatPdfCurrency(netCost)})`);
    } else if (tx.reimbursementStatus === 'partial') {
      parts.push(`${copy.reimbursementPartial} (${copy.netLabel} ${formatPdfCurrency(netCost)})`);
    } else {
      parts.push(copy.reimbursementExpected);
    }
  }

  if (tx.splitGroupId) {
    parts.push(copy.splitTag);
  }

  if (tx.tags && tx.tags.length > 0) {
    parts.push(tx.tags.slice(0, 2).map((t) => `#${t}`).join(' '));
  }

  if (tx.notes) {
    parts.push(tx.notes);
  }

  return parts.length > 0 ? truncatePdfText(parts.join(' · '), 48) : '-';
}

function buildReportLineSpecs(input: PeriodPdfReportInput): PdfLineSpec[] {
  const { budgetName, analytics, envelopes, goals } = input;
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const generatedAt = input.generatedAt ?? new Date();
  const dateStr = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(generatedAt);

  const estimatedChecking = computeEstimatedCheckingBalance(
    envelopes,
    analytics.cashFlow.spentVariables
  );

  const lines: PdfLineSpec[] = [
    {
      text: `${copy.spaceLabel} : ${budgetName} | ${copy.generatedOn} ${dateStr}`,
      font: 'F1',
      size: 9.5,
      spacingAfter: 18,
      colorRgb: [0.39, 0.45, 0.55]
    },
    {
      text: copy.cashFlowSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18,
      colorRgb: [0.06, 0.09, 0.16]
    },
    {
      text: `${copy.itemCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.itemCol, x: 54, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.plannedIncome} : ${formatPdfCurrency(analytics.cashFlow.plannedIncome)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        cells: [
          { text: copy.plannedIncome, x: 54 },
          { text: formatPdfCurrency(analytics.cashFlow.plannedIncome), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.fixedCharges} : ${formatPdfCurrency(analytics.cashFlow.plannedFixedCharges)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: true,
        cells: [
          { text: copy.fixedCharges, x: 54 },
          { text: formatPdfCurrency(analytics.cashFlow.plannedFixedCharges), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.variableEnvelopes} : ${formatPdfCurrency(analytics.cashFlow.plannedEnvelopes)} (${copy.spentSuffix} : ${formatPdfCurrency(analytics.cashFlow.spentVariables)})`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        cells: [
          {
            text: `${copy.variableEnvelopes} (${copy.spentSuffix} : ${formatPdfCurrency(analytics.cashFlow.spentVariables)})`,
            x: 54
          },
          { text: formatPdfCurrency(analytics.cashFlow.plannedEnvelopes), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.monthlySavings} : ${formatPdfCurrency(analytics.cashFlow.plannedSavings)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: true,
        cells: [
          { text: copy.monthlySavings, x: 54 },
          { text: formatPdfCurrency(analytics.cashFlow.plannedSavings), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.remainingToLive} : ${formatPdfCurrency(analytics.cashFlow.remainingToLive)}`,
      font: 'F2',
      size: 9.5,
      spacingAfter: 16,
      tableRow: {
        cells: [
          { text: copy.remainingToLive, x: 54, bold: true, colorRgb: [0.09, 0.64, 0.29] },
          {
            text: formatPdfCurrency(analytics.cashFlow.remainingToLive),
            x: 540,
            align: 'right',
            bold: true,
            colorRgb:
              analytics.cashFlow.remainingToLive < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    },
    ...(estimatedChecking !== null
      ? [
          {
            text: `${copy.estimatedCheckingBalance} : ${formatPdfCurrency(estimatedChecking)}`,
            font: 'F1' as const,
            size: 9,
            spacingAfter: 15,
            tableRow: {
              isZebra: true,
              cells: [
                { text: copy.estimatedCheckingBalance, x: 54 },
                {
                  text: formatPdfCurrency(estimatedChecking),
                  x: 540,
                  align: 'right' as const,
                  bold: true,
                  colorRgb:
                    estimatedChecking < 0
                      ? ([0.86, 0.15, 0.15] as const)
                      : ([0.06, 0.09, 0.16] as const)
                }
              ]
            }
          }
        ]
      : []),
    {
      text: `${copy.zeroBasedRemaining} : ${formatPdfCurrency(analytics.zeroBased.remainingToAllocate)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: estimatedChecking === null,
        cells: [
          { text: copy.zeroBasedRemaining, x: 54 },
          { text: formatPdfCurrency(analytics.zeroBased.remainingToAllocate), x: 540, align: 'right', bold: true }
        ]
      }
    },
    {
      text: `${copy.dailyBudget} : ${formatPdfCurrency(analytics.dailyBudget.dailyAmount)} / j (${analytics.dailyBudget.daysRemaining} ${copy.daysRemaining})`,
      font: 'F1',
      size: 9,
      spacingAfter: input.serenity ? 15 : 20,
      tableRow: {
        isZebra: estimatedChecking !== null,
        cells: [
          {
            text: `${copy.dailyBudget} (${analytics.dailyBudget.daysRemaining} ${copy.daysRemaining})`,
            x: 54
          },
          { text: `${formatPdfCurrency(analytics.dailyBudget.dailyAmount)} / j`, x: 540, align: 'right', bold: true }
        ]
      }
    },
    ...(input.serenity
      ? [
          {
            text: `${copy.serenityScore} : ${Math.round(input.serenity.score)} / 100 (${input.serenity.status})`,
            font: 'F2' as const,
            size: 9,
            spacingAfter: 20,
            tableRow: {
              isZebra: estimatedChecking === null,
              cells: [
                { text: copy.serenityScore, x: 54, bold: true },
                {
                  text: `${Math.round(input.serenity.score)} / 100 — ${truncatePdfText(input.serenity.status, 18)}`,
                  x: 540,
                  align: 'right' as const,
                  bold: true,
                  colorRgb: [0.486, 0.227, 0.929] as const
                }
              ]
            }
          }
        ]
      : []),
    {
      text: copy.allocationSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    },
    {
      text: copy.allocationSection,
      font: 'F1',
      size: 9,
      spacingAfter: 82,
      pieChart: analytics.allocation.items.map((item, idx) => ({
        label: item.label,
        percentage: item.percentage,
        colorRgb:
          idx === 0
            ? ([0.545, 0.361, 0.965] as const)
            : idx === 1
              ? ([0.231, 0.51, 0.965] as const)
              : ([0.133, 0.773, 0.369] as const)
      }))
    }
  ];

  // Revenus du mois
  const incomes = envelopes
    .filter((env) => env.pillar === 'income')
    .sort((a, b) => a.order - b.order);
  if (incomes.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.incomesSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.dateCol} | ${copy.labelCol} | ${copy.statusCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.dateCol, x: 54, bold: true },
          { text: copy.labelCol, x: 125, bold: true },
          { text: copy.statusCol, x: 385, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    incomes.forEach((inc, idx) => {
      const statusLabel = inc.isPaid ? copy.receivedStatus : copy.upcomingStatus;
      const incDate = formatPdfDateFr(inc.date) || '-';
      lines.push({
        text: `${incDate} | ${inc.name} | ${statusLabel} | ${formatPdfCurrency(inc.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: incDate, x: 54 },
            { text: truncatePdfText(inc.name, 40), x: 125 },
            {
              text: statusLabel,
              x: 385,
              colorRgb: inc.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(inc.allocatedAmount), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Enveloppes variables
  const variableEnvelopes = envelopes
    .filter((item) => item.pillar === 'variable_envelope')
    .sort((a, b) => a.order - b.order);

  if (variableEnvelopes.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.variableEnvelopesSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.envelopeCol} | ${copy.allocatedCol} | ${copy.spentCol} | ${copy.remainingCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.envelopeCol, x: 54, bold: true },
          { text: copy.allocatedCol, x: 350, align: 'right', bold: true },
          { text: copy.spentCol, x: 445, align: 'right', bold: true },
          { text: copy.remainingCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    variableEnvelopes.forEach((env, idx) => {
      const rollover = env.rolloverAmount ?? 0;
      const available = roundCurrency(env.allocatedAmount + rollover);
      const remaining = roundCurrency(available - env.spentOrPaidAmount);
      const rolloverSuffix =
        Math.abs(rollover) >= 0.01
          ? ` (${rollover > 0 ? '+' : ''}${formatPdfCurrency(rollover)} ${copy.rolloverShort})`
          : '';
      const envDisplayName = truncatePdfText(`${env.name}${rolloverSuffix}`, 36);
      lines.push({
        text: `${envDisplayName} : ${copy.allocatedCol} ${formatPdfCurrency(available)} | ${copy.spentCol} ${formatPdfCurrency(env.spentOrPaidAmount)} | ${copy.remainingCol} ${formatPdfCurrency(remaining)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: envDisplayName, x: 54, bold: true },
            { text: formatPdfCurrency(available), x: 350, align: 'right' },
            { text: formatPdfCurrency(env.spentOrPaidAmount), x: 445, align: 'right' },
            {
              text: formatPdfCurrency(remaining),
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: remaining < 0 ? [0.88, 0.11, 0.28] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  // Versements d'épargne du mois
  const savingsEnvelopes = envelopes
    .filter((env) => env.pillar === 'savings')
    .sort((a, b) => a.order - b.order);
  if (savingsEnvelopes.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.monthlySavingsSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.dateCol} | ${copy.labelCol} | ${copy.statusCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.dateCol, x: 54, bold: true },
          { text: copy.labelCol, x: 125, bold: true },
          { text: copy.statusCol, x: 385, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    savingsEnvelopes.forEach((sav, idx) => {
      const statusLabel = sav.isPaid ? copy.paidStatus : copy.upcomingStatus;
      const savDate = formatPdfDateFr(sav.date) || '-';
      lines.push({
        text: `${savDate} | ${sav.name} | ${statusLabel} | ${formatPdfCurrency(sav.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: savDate, x: 54 },
            { text: truncatePdfText(sav.name, 40), x: 125 },
            {
              text: statusLabel,
              x: 385,
              colorRgb: sav.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(sav.allocatedAmount), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Objectifs d'épargne
  if (goals.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.goalsSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.goalCol} | ${copy.savedCol} | ${copy.targetCol} | ${copy.progressCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.goalCol, x: 54, bold: true },
          { text: copy.savedCol, x: 350, align: 'right', bold: true },
          { text: copy.targetCol, x: 455, align: 'right', bold: true },
          { text: copy.progressCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    goals.forEach((goal, idx) => {
      const pct =
        goal.targetAmount > 0 ? Math.round((goal.currentAmount / goal.targetAmount) * 100) : 0;
      lines.push({
        text: `${goal.name} : ${formatPdfCurrency(goal.currentAmount)} / ${formatPdfCurrency(goal.targetAmount)} (${pct} %)`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(goal.name, 34), x: 54, bold: true },
            { text: formatPdfCurrency(goal.currentAmount), x: 350, align: 'right' },
            { text: formatPdfCurrency(goal.targetAmount), x: 455, align: 'right' },
            { text: `${pct} %`, x: 540, align: 'right', bold: true, colorRgb: [0.06, 0.45, 0.9] }
          ]
        }
      });
    });
  }

  // Bilan par membre (Budget commun) en tableau
  if (analytics.budgetType === 'shared' && analytics.memberBreakdown.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.memberBreakdownSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.memberCol} | ${copy.contributionsCol} | ${copy.expensesCol} | ${copy.netBalanceCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.memberCol, x: 54, bold: true },
          { text: copy.contributionsCol, x: 340, align: 'right', bold: true },
          { text: copy.expensesCol, x: 440, align: 'right', bold: true },
          { text: copy.netBalanceCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    analytics.memberBreakdown.forEach((member, idx) => {
      lines.push({
        text: `${member.displayName} : ${formatPdfCurrency(member.incomeContributed)} (${member.incomeSharePercentage} %) | ${formatPdfCurrency(member.expensesPaid)} | ${formatPdfCurrency(member.netBalance)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(`${member.displayName} (${member.incomeSharePercentage} %)`, 30), x: 54, bold: true },
            { text: formatPdfCurrency(member.incomeContributed), x: 340, align: 'right' },
            { text: formatPdfCurrency(member.expensesPaid), x: 440, align: 'right' },
            {
              text: formatPdfCurrency(member.netBalance),
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: member.netBalance < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  // Dépenses fixes
  const fixedCharges = envelopes
    .filter((env) => env.pillar === 'fixed_charge')
    .sort((a, b) => a.order - b.order);
  if (fixedCharges.length > 0) {
    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({ text: copy.fixedChargesSection, font: 'F2', size: 12, spacingAfter: 18 });
    lines.push({
      text: `${copy.dateCol} | ${copy.labelCol} | ${copy.statusCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.dateCol, x: 54, bold: true },
          { text: copy.labelCol, x: 125, bold: true },
          { text: copy.statusCol, x: 385, bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    fixedCharges.forEach((fc, idx) => {
      const statusLabel = fc.isPaid ? copy.paidStatus : copy.upcomingStatus;
      const fcDate = formatPdfDateFr(fc.date) || '-';
      lines.push({
        text: `${fcDate} | ${fc.name} | ${statusLabel} | ${formatPdfCurrency(fc.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: fcDate, x: 54 },
            { text: truncatePdfText(fc.name, 40), x: 125 },
            {
              text: statusLabel,
              x: 385,
              colorRgb: fc.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(fc.allocatedAmount), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Détail des dépenses variables regroupées par enveloppe (sans duplication)
  if (input.transactions && input.transactions.length > 0) {
    const envelopeNameById = new Map(envelopes.map((e) => [e.id, e.name]));
    const memberNameById = new Map(
      analytics.memberBreakdown.map((m) => [m.userId, m.displayName])
    );
    const isShared = analytics.budgetType === 'shared';
    const sortedTxs = [...input.transactions].sort((a, b) => b.date.localeCompare(a.date));

    lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    lines.push({
      text: copy.transactionsByEnvelopeSection,
      font: 'F2',
      size: 12,
      spacingAfter: 16
    });

    const txsByEnvelope = new Map<string, TransactionItem[]>();
    for (const tx of sortedTxs) {
      const list = txsByEnvelope.get(tx.envelopeId) ?? [];
      list.push(tx);
      txsByEnvelope.set(tx.envelopeId, list);
    }

    for (const [envId, envTxs] of txsByEnvelope.entries()) {
      const envName = envelopeNameById.get(envId) ?? copy.envelopeCol;
      const envNetTotal = roundCurrency(
        envTxs.reduce((sum, tx) => sum + Math.max(0, tx.amount - (tx.reimbursedAmount ?? 0)), 0)
      );

      lines.push({
        text: envName,
        font: 'F2',
        size: 10.5,
        colorRgb: [0.486, 0.227, 0.929],
        spacingAfter: 15,
        keepWithNext: true
      });
      lines.push({
        text: `${copy.dateCol} | ${copy.labelCol} | ${copy.noteCol} | ${copy.amountCol}`,
        font: 'F2',
        size: 8.5,
        spacingAfter: 16,
        tableRow: {
          isHeader: true,
          cells: [
            { text: copy.dateCol, x: 54, bold: true },
            { text: copy.labelCol, x: 120, bold: true },
            { text: copy.noteCol, x: 280, bold: true },
            { text: copy.amountCol, x: 540, align: 'right', bold: true }
          ]
        }
      });

      envTxs.forEach((tx, idx) => {
        const txDate = formatPdfDateFr(tx.date);
        const detailNote = buildTransactionDetailNote(tx, copy, memberNameById, isShared);
        lines.push({
          text: `${txDate} | ${tx.label} : ${formatPdfCurrency(tx.amount)}`,
          font: 'F1',
          size: 8.5,
          spacingAfter: 15,
          tableRow: {
            isZebra: idx % 2 === 1,
            cells: [
              { text: txDate, x: 54 },
              { text: truncatePdfText(tx.label, 30), x: 120 },
              { text: detailNote, x: 280, colorRgb: [0.45, 0.5, 0.58] },
              { text: formatPdfCurrency(tx.amount), x: 540, align: 'right', bold: true }
            ]
          }
        });
      });

      lines.push({
        text: `${copy.subtotalLabel} ${envName} : ${formatPdfCurrency(envNetTotal)}`,
        font: 'F2',
        size: 8.5,
        spacingAfter: 18,
        tableRow: {
          isHeader: true,
          isFooter: true,
          cells: [
            { text: `${copy.subtotalLabel} (${envTxs.length})`, x: 54, bold: true },
            { text: formatPdfCurrency(envNetTotal), x: 540, align: 'right', bold: true }
          ]
        }
      });
    }
  }

  // Patrimoine Net
  if (input.netWorth && input.netWorth.accounts.length > 0) {
    lines.push({ text: '', font: 'F1', size: 10, spacingAfter: 10 });
    lines.push({
      text: `${copy.netWorthSection} (${formatPdfCurrency(input.netWorth.netWorth)})`,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    lines.push({
      text: `${copy.accountCol} | ${copy.categoryCol} | ${copy.balanceCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.accountCol, x: 54, bold: true },
          { text: copy.categoryCol, x: 280, bold: true },
          { text: copy.balanceCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.netWorth.accounts.forEach((acc, idx) => {
      const sign = acc.category === 'liability' ? '-' : '';
      const catLabel = copy.categories[acc.category] ?? acc.category;
      const balanceText = `${sign}${formatPdfCurrency(acc.currentBalance)}`;
      lines.push({
        text: `${acc.name} (${catLabel}) : ${balanceText}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(acc.name, 34), x: 54 },
            { text: catLabel, x: 280, colorRgb: [0.45, 0.5, 0.58] },
            {
              text: balanceText,
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: acc.category === 'liability' ? [0.86, 0.15, 0.15] : [0.06, 0.09, 0.16]
            }
          ]
        }
      });
    });
  }

  return lines;
}

export function generatePeriodPdfBytes(input: PeriodPdfReportInput): Uint8Array {
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const specs = buildReportLineSpecs(input);
  return assemblePdfDocument(specs, {
    title: copy.monthlyTitle,
    subtitle: `${input.budgetName}  |  ${input.periodLabel}`,
    language: lang,
    kpis: [
      {
        label: copy.kpiIncome,
        value: formatPdfCurrency(input.analytics.cashFlow.plannedIncome),
        accent: [0.06, 0.45, 0.9]
      },
      {
        label: copy.kpiFixed,
        value: formatPdfCurrency(input.analytics.cashFlow.plannedFixedCharges),
        accent: [0.49, 0.23, 0.93]
      },
      {
        label: copy.kpiVariables,
        value: formatPdfCurrency(input.analytics.cashFlow.spentVariables),
        accent: [0.23, 0.51, 0.96]
      },
      {
        label: copy.kpiRemaining,
        value: formatPdfCurrency(input.analytics.cashFlow.remainingToLive),
        accent: [0.09, 0.64, 0.29]
      }
    ]
  });
}

export function downloadPeriodPdfReport(input: PeriodPdfReportInput): string {
  const bytes = generatePeriodPdfBytes(input);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const blob = new Blob([buffer], { type: 'application/pdf' });
  const filename = `eparnio-bilan-${sanitizeFilenamePart(input.budgetName)}-${sanitizeFilenamePart(input.periodLabel)}.pdf`;
  triggerBlobDownload(blob, filename);
  return filename;
}
