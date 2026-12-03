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

function buildReportLineSpecs(input: PeriodPdfReportInput): PdfLineSpec[] {
  const { budgetName, periodLabel, analytics, envelopes, goals } = input;
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const generatedAt = input.generatedAt ?? new Date();
  const dateStr = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(generatedAt);

  const lines: PdfLineSpec[] = [
    {
      text: `${copy.monthlyTitle} (${periodLabel})`,
      font: 'F2',
      size: 16,
      spacingAfter: 20,
      colorRgb: [0.486, 0.227, 0.929]
    },
    {
      text: `${copy.spaceLabel} : ${budgetName} | ${copy.generatedOn} ${dateStr}`,
      font: 'F1',
      size: 10,
      spacingAfter: 22,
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
          { text: copy.amountCol, x: 430, bold: true }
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
          { text: formatPdfCurrency(analytics.cashFlow.plannedIncome), x: 430, bold: true }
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
          { text: formatPdfCurrency(analytics.cashFlow.plannedFixedCharges), x: 430, bold: true }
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
          { text: formatPdfCurrency(analytics.cashFlow.plannedEnvelopes), x: 430, bold: true }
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
          { text: formatPdfCurrency(analytics.cashFlow.plannedSavings), x: 430, bold: true }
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
            x: 430,
            bold: true,
            colorRgb:
              analytics.cashFlow.remainingToLive < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    },
    {
      text: `${copy.zeroBasedRemaining} : ${formatPdfCurrency(analytics.zeroBased.remainingToAllocate)}`,
      font: 'F1',
      size: 9,
      spacingAfter: 15,
      tableRow: {
        isZebra: true,
        cells: [
          { text: copy.zeroBasedRemaining, x: 54 },
          { text: formatPdfCurrency(analytics.zeroBased.remainingToAllocate), x: 430, bold: true }
        ]
      }
    },
    {
      text: `${copy.dailyBudget} : ${formatPdfCurrency(analytics.dailyBudget.dailyAmount)} / j (${analytics.dailyBudget.daysRemaining} ${copy.daysRemaining})`,
      font: 'F1',
      size: 9,
      spacingAfter: input.serenity ? 15 : 20,
      tableRow: {
        cells: [
          {
            text: `${copy.dailyBudget} (${analytics.dailyBudget.daysRemaining} ${copy.daysRemaining})`,
            x: 54
          },
          { text: `${formatPdfCurrency(analytics.dailyBudget.dailyAmount)} / j`, x: 430, bold: true }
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
              isZebra: true,
              cells: [
                { text: copy.serenityScore, x: 54, bold: true },
                {
                  text: `${Math.round(input.serenity.score)} / 100 — ${truncatePdfText(input.serenity.status, 18)}`,
                  x: 380,
                  bold: true,
                  colorRgb: [0.486, 0.227, 0.929] as const
                }
              ]
            }
          }
        ]
      : []),
    {
      text: 'Part des depenses par rapport aux revenus',
      font: 'F2',
      size: 12,
      spacingAfter: 18
    },
    {
      text: 'Camembert repartition',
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

  const variableEnvelopes = envelopes
    .filter((item) => item.pillar === 'variable_envelope')
    .sort((a, b) => a.order - b.order);

  if (variableEnvelopes.length > 0) {
    lines.push({
      text: '',
      font: 'F1',
      size: 8,
      spacingAfter: 8
    });
    lines.push({
      text: 'Enveloppes budgetaires',
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    lines.push({
      text: 'Enveloppe | Alloue | Depense | Restant',
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: 'Enveloppe', x: 54, bold: true },
          { text: 'Alloue', x: 260, bold: true },
          { text: 'Depense', x: 365, bold: true },
          { text: 'Restant', x: 470, bold: true }
        ]
      }
    });
    variableEnvelopes.forEach((env, idx) => {
      const available = env.allocatedAmount + (env.rolloverAmount ?? 0);
      const remaining = Math.round((available - env.spentOrPaidAmount) * 100) / 100;
      lines.push({
        text: `${env.name} : Alloue ${formatPdfCurrency(available)} | Depense ${formatPdfCurrency(env.spentOrPaidAmount)} | Restant ${formatPdfCurrency(remaining)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: env.name.slice(0, 32), x: 54, bold: true },
            { text: formatPdfCurrency(available), x: 260 },
            { text: formatPdfCurrency(env.spentOrPaidAmount), x: 365 },
            {
              text: formatPdfCurrency(remaining),
              x: 470,
              bold: true,
              colorRgb: remaining < 0 ? [0.88, 0.11, 0.28] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  if (goals.length > 0) {
    lines.push({
      text: '',
      font: 'F1',
      size: 8,
      spacingAfter: 8
    });
    lines.push({
      text: "Objectifs d'epargne",
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    lines.push({
      text: 'Objectif | Epargne | Cible | Avancement',
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: 'Objectif', x: 54, bold: true },
          { text: 'Epargne', x: 260, bold: true },
          { text: 'Cible', x: 365, bold: true },
          { text: 'Avancement', x: 470, bold: true }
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
            { text: goal.name.slice(0, 32), x: 54, bold: true },
            { text: formatPdfCurrency(goal.currentAmount), x: 260 },
            { text: formatPdfCurrency(goal.targetAmount), x: 365 },
            { text: `${pct} %`, x: 470, bold: true, colorRgb: [0.06, 0.45, 0.9] }
          ]
        }
      });
    });
  }

  if (analytics.budgetType === 'shared' && analytics.memberBreakdown.length > 0) {
    lines.push({
      text: '',
      font: 'F1',
      size: 8,
      spacingAfter: 8
    });
    lines.push({
      text: 'Bilan par membre (Budget commun)',
      font: 'F2',
      size: 12,
      spacingAfter: 16
    });
    for (const member of analytics.memberBreakdown) {
      lines.push({
        text: `  - ${member.displayName} : Apports ${formatPdfCurrency(member.incomeContributed)} (${member.incomeSharePercentage} %) | Depenses ${formatPdfCurrency(member.expensesPaid)} | Solde ${formatPdfCurrency(member.netBalance)}`,
        font: 'F1',
        size: 10,
        spacingAfter: 14
      });
    }
  }

  const fixedCharges = envelopes.filter((env) => env.pillar === 'fixed_charge');
  if (fixedCharges.length > 0) {
    lines.push({
      text: '',
      font: 'F1',
      size: 8,
      spacingAfter: 8
    });
    lines.push({
      text: 'Depenses fixes',
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    lines.push({
      text: 'Date | Libelle | Statut | Montant',
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: 'Date', x: 54, bold: true },
          { text: 'Libelle', x: 125, bold: true },
          { text: 'Statut', x: 375, bold: true },
          { text: 'Montant', x: 475, bold: true }
        ]
      }
    });
    fixedCharges.forEach((fc, idx) => {
      const statusLabel = fc.isPaid ? 'Payee' : 'A venir';
      const dateStr = formatPdfDateFr(fc.date) || '-';
      lines.push({
        text: `${dateStr} | ${fc.name} | ${statusLabel} | ${formatPdfCurrency(fc.allocatedAmount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: dateStr, x: 54 },
            { text: fc.name.slice(0, 40), x: 125 },
            {
              text: statusLabel,
              x: 375,
              colorRgb: fc.isPaid ? [0.09, 0.64, 0.29] : [0.85, 0.46, 0.02]
            },
            { text: formatPdfCurrency(fc.allocatedAmount), x: 475, bold: true }
          ]
        }
      });
    });
  }

  if (input.transactions && input.transactions.length > 0) {
    const envelopeNameById = new Map(envelopes.map((e) => [e.id, e.name]));
    const sortedTxs = [...input.transactions].sort((a, b) => b.date.localeCompare(a.date));
    lines.push({
      text: '',
      font: 'F1',
      size: 8,
      spacingAfter: 8
    });
    lines.push({
      text: 'Detail des depenses variables (jour par jour)',
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    lines.push({
      text: 'Date | Libelle | Enveloppe | Note | Montant',
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: 'Date', x: 54, bold: true },
          { text: 'Libelle', x: 120, bold: true },
          { text: 'Enveloppe', x: 270, bold: true },
          { text: 'Note', x: 375, bold: true },
          { text: 'Montant', x: 480, bold: true }
        ]
      }
    });
    sortedTxs.forEach((tx, idx) => {
      const envName = envelopeNameById.get(tx.envelopeId) ?? 'Enveloppe';
      const dateStr = formatPdfDateFr(tx.date);
      const noteStr = tx.notes ? tx.notes.slice(0, 18) : '-';
      lines.push({
        text: `${dateStr} | ${tx.label} (${envName}) : ${formatPdfCurrency(tx.amount)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: dateStr, x: 54 },
            { text: tx.label.slice(0, 26), x: 120 },
            { text: envName.slice(0, 18), x: 270 },
            { text: noteStr, x: 375, colorRgb: [0.45, 0.5, 0.58] },
            { text: formatPdfCurrency(tx.amount), x: 480, bold: true }
          ]
        }
      });
    });

    // Regroupement par enveloppe puis par date
    lines.push({
      text: '',
      font: 'F1',
      size: 8,
      spacingAfter: 8
    });
    lines.push({
      text: 'Detail des depenses par enveloppe',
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
      const envName = envelopeNameById.get(envId) ?? 'Enveloppe';
      lines.push({
        text: envName,
        font: 'F2',
        size: 10.5,
        colorRgb: [0.486, 0.227, 0.929],
        spacingAfter: 16
      });
      lines.push({
        text: 'Date | Libelle | Note | Montant',
        font: 'F2',
        size: 8.5,
        spacingAfter: 16,
        tableRow: {
          isHeader: true,
          cells: [
            { text: 'Date', x: 54, bold: true },
            { text: 'Libelle', x: 125, bold: true },
            { text: 'Note', x: 320, bold: true },
            { text: 'Montant', x: 480, bold: true }
          ]
        }
      });
      envTxs.forEach((tx, idx) => {
        const dateStr = formatPdfDateFr(tx.date);
        const noteStr = tx.notes ? tx.notes.slice(0, 26) : '-';
        lines.push({
          text: `${dateStr} | ${tx.label} : ${formatPdfCurrency(tx.amount)}`,
          font: 'F1',
          size: 9,
          spacingAfter: 15,
          tableRow: {
            isZebra: idx % 2 === 1,
            cells: [
              { text: dateStr, x: 54 },
              { text: tx.label.slice(0, 34), x: 125 },
              { text: noteStr, x: 320, colorRgb: [0.45, 0.5, 0.58] },
              { text: formatPdfCurrency(tx.amount), x: 480, bold: true }
            ]
          }
        });
      });
    }
  }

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
          { text: copy.balanceCol, x: 430, bold: true }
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
              x: 430,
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
