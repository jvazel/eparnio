import type { NetWorthData } from "../../services/netWorth.service";
import type {
  WrappedMemberItem,
  WrappedTagItem,
  WrappedTopEnvelope
} from "../../services/wrapped.service";
import type { SavingsGoalItem } from "../../types/budget.types";
import {
  assemblePdfDocument,
  formatPdfCurrency,
  PDF_COPY,
  resolvePdfLanguage,
  sanitizeFilenamePart,
  triggerBlobDownload,
  truncatePdfText,
  type PdfLanguage,
  type PdfLineSpec
} from "./pdfEngine";

export interface AnnualPdfMonthRow {
  label: string;
  plannedIncome: number;
  plannedFixedCharges: number;
  spentVariables: number;
  plannedSavings: number;
}

export interface AnnualPdfSubscriptionItem {
  name: string;
  annualCost: number;
}

export interface AnnualPdfReportInput {
  budgetName: string;
  year: number;
  months: AnnualPdfMonthRow[];
  netWorth?: NetWorthData;
  goals?: SavingsGoalItem[];
  topEnvelopes?: WrappedTopEnvelope[];
  topTags?: WrappedTagItem[];
  memberBreakdown?: WrappedMemberItem[];
  subscriptions?: AnnualPdfSubscriptionItem[];
  language?: PdfLanguage;
  generatedAt?: Date;
}

export function generateAnnualPdfBytes(input: AnnualPdfReportInput): Uint8Array {
  const lang = resolvePdfLanguage(input.language);
  const copy = PDF_COPY[lang];
  const generatedAt = input.generatedAt ?? new Date();
  const dateStr = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(generatedAt);

  const totalIncome = input.months.reduce((s, m) => s + m.plannedIncome, 0);
  const totalFixed = input.months.reduce((s, m) => s + m.plannedFixedCharges, 0);
  const totalVariables = input.months.reduce((s, m) => s + m.spentVariables, 0);
  const totalSavings = input.months.reduce((s, m) => s + m.plannedSavings, 0);
  const totalOutflows = totalFixed + totalVariables;
  const savingsRate = totalIncome > 0 ? Math.round((totalSavings / totalIncome) * 1000) / 10 : 0;
  const monthCount = Math.max(1, input.months.length);

  const specs: PdfLineSpec[] = [
    {
      text: `${copy.spaceLabel} : ${input.budgetName} | ${copy.generatedOn} ${dateStr}`,
      font: 'F1',
      size: 9.5,
      spacingAfter: 18,
      colorRgb: [0.39, 0.45, 0.55]
    }
  ];

  // Graphique d'évolution mensuelle (Revenus vs Dépenses)
  if (input.months.length > 1) {
    specs.push({
      text: copy.annualChartSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    specs.push({
      text: copy.annualChartSection,
      font: 'F1',
      size: 8.5,
      spacingAfter: 96,
      barChart: {
        items: input.months.map((m) => ({
          label: m.label,
          primary: m.plannedIncome,
          secondary: m.plannedFixedCharges + m.spentVariables
        })),
        primaryLabel: copy.annualIncomeLegend,
        secondaryLabel: copy.annualOutflowsLegend,
        primaryColor: [0.06, 0.45, 0.9],
        secondaryColor: [0.49, 0.23, 0.93]
      }
    });
  }

  // Tableau mois par mois
  specs.push({
    text: copy.annualBreakdownSection,
    font: 'F2',
    size: 12,
    spacingAfter: 18
  });
  specs.push({
    text: `${copy.monthCol} | ${copy.incomeCol} | ${copy.fixedCol} | ${copy.varCol} | ${copy.savingsCol} | ${copy.balanceShortCol}`,
    font: 'F2',
    size: 8.5,
    spacingAfter: 16,
    tableRow: {
      isHeader: true,
      cells: [
        { text: copy.monthCol, x: 52, bold: true },
        { text: copy.incomeCol, x: 218, align: 'right', bold: true },
        { text: copy.fixedCol, x: 298, align: 'right', bold: true },
        { text: copy.varCol, x: 378, align: 'right', bold: true },
        { text: copy.savingsCol, x: 458, align: 'right', bold: true },
        { text: copy.balanceShortCol, x: 540, align: 'right', bold: true }
      ]
    }
  });

  input.months.forEach((m, idx) => {
    const net = m.plannedIncome - m.plannedFixedCharges - m.spentVariables - m.plannedSavings;
    specs.push({
      text: `${m.label} : ${formatPdfCurrency(m.plannedIncome)}`,
      font: 'F1',
      size: 8.5,
      spacingAfter: 15,
      tableRow: {
        isZebra: idx % 2 === 1,
        cells: [
          { text: truncatePdfText(m.label, 14), x: 52 },
          { text: formatPdfCurrency(m.plannedIncome), x: 218, align: 'right' },
          { text: formatPdfCurrency(m.plannedFixedCharges), x: 298, align: 'right' },
          { text: formatPdfCurrency(m.spentVariables), x: 378, align: 'right' },
          { text: formatPdfCurrency(m.plannedSavings), x: 458, align: 'right' },
          {
            text: formatPdfCurrency(net),
            x: 540,
            align: 'right',
            bold: true,
            colorRgb: net < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    });
  });

  const annualNet = totalIncome - totalFixed - totalVariables - totalSavings;
  specs.push({
    text: `${copy.annualTotalRow} : ${formatPdfCurrency(totalIncome)}`,
    font: 'F2',
    size: 8.5,
    spacingAfter: 15,
    tableRow: {
      isHeader: true,
      isFooter: true,
      cells: [
        { text: copy.annualTotalRow, x: 52, bold: true },
        { text: formatPdfCurrency(totalIncome), x: 218, align: 'right', bold: true },
        { text: formatPdfCurrency(totalFixed), x: 298, align: 'right', bold: true },
        { text: formatPdfCurrency(totalVariables), x: 378, align: 'right', bold: true },
        { text: formatPdfCurrency(totalSavings), x: 458, align: 'right', bold: true },
        {
          text: formatPdfCurrency(annualNet),
          x: 540,
          align: 'right',
          bold: true,
          colorRgb: annualNet < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
        }
      ]
    }
  });

  if (input.months.length > 0) {
    const avgNet = annualNet / monthCount;
    specs.push({
      text: `${copy.annualAverageRow} : ${formatPdfCurrency(totalIncome / monthCount)}`,
      font: 'F1',
      size: 8.5,
      spacingAfter: 20,
      tableRow: {
        isZebra: true,
        isFooter: true,
        cells: [
          { text: copy.annualAverageRow, x: 52, bold: true, colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalIncome / monthCount), x: 218, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalFixed / monthCount), x: 298, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalVariables / monthCount), x: 378, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          { text: formatPdfCurrency(totalSavings / monthCount), x: 458, align: 'right', colorRgb: [0.39, 0.45, 0.55] },
          {
            text: formatPdfCurrency(avgNet),
            x: 540,
            align: 'right',
            bold: true,
            colorRgb: avgNet < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
          }
        ]
      }
    });
  }

  // Top enveloppes de l'année
  if (input.topEnvelopes && input.topEnvelopes.length > 0) {
    const topTotal = input.topEnvelopes.reduce((s, e) => s + e.totalSpent, 0);
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualTopEnvelopesSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.envelopeCol} | ${copy.shareCol} | ${copy.spentCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.envelopeCol, x: 54, bold: true },
          { text: copy.shareCol, x: 425, align: 'right', bold: true },
          { text: copy.spentCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.topEnvelopes.forEach((env, idx) => {
      const sharePct = topTotal > 0 ? Math.round((env.totalSpent / topTotal) * 1000) / 10 : 0;
      specs.push({
        text: `${env.name} : ${formatPdfCurrency(env.totalSpent)} (${sharePct} %)`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(env.name, 38), x: 54, bold: true },
            { text: `${sharePct} %`, x: 425, align: 'right', colorRgb: [0.45, 0.5, 0.58] },
            { text: formatPdfCurrency(env.totalSpent), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Top tags de l'année
  if (input.topTags && input.topTags.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualTopTagsSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.labelCol} | ${copy.countCol} | ${copy.amountCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.labelCol, x: 54, bold: true },
          { text: copy.countCol, x: 425, align: 'right', bold: true },
          { text: copy.amountCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.topTags.forEach((item, idx) => {
      specs.push({
        text: `#${item.tag} (${item.count}) : ${formatPdfCurrency(item.totalSpent)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(`#${item.tag}`, 38), x: 54, bold: true },
            { text: String(item.count), x: 425, align: 'right', colorRgb: [0.45, 0.5, 0.58] },
            { text: formatPdfCurrency(item.totalSpent), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Bilan annuel par membre (budget partagé)
  if (input.memberBreakdown && input.memberBreakdown.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualMemberSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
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
    input.memberBreakdown.forEach((member, idx) => {
      const net = member.incomeContributed - member.expensesPaid;
      specs.push({
        text: `${member.displayName} : ${formatPdfCurrency(member.incomeContributed)} | ${formatPdfCurrency(member.expensesPaid)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(member.displayName, 30), x: 54, bold: true },
            { text: formatPdfCurrency(member.incomeContributed), x: 340, align: 'right' },
            { text: formatPdfCurrency(member.expensesPaid), x: 440, align: 'right' },
            {
              text: formatPdfCurrency(net),
              x: 540,
              align: 'right',
              bold: true,
              colorRgb: net < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
            }
          ]
        }
      });
    });
  }

  // Abonnements récurrents (coût annualisé)
  if (input.subscriptions && input.subscriptions.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({ text: copy.annualSubscriptionsSection, font: 'F2', size: 12, spacingAfter: 18 });
    specs.push({
      text: `${copy.labelCol} | ${copy.annualCostCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.labelCol, x: 54, bold: true },
          { text: copy.annualCostCol, x: 540, align: 'right', bold: true }
        ]
      }
    });
    input.subscriptions.forEach((sub, idx) => {
      specs.push({
        text: `${sub.name} : ${formatPdfCurrency(sub.annualCost)}`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(sub.name, 42), x: 54 },
            { text: formatPdfCurrency(sub.annualCost), x: 540, align: 'right', bold: true }
          ]
        }
      });
    });
  }

  // Objectifs d'épargne
  if (input.goals && input.goals.length > 0) {
    specs.push({ text: '', font: 'F1', size: 8, spacingAfter: 8 });
    specs.push({
      text: copy.goalsSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    specs.push({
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
    input.goals.forEach((goal, idx) => {
      const pct = goal.targetAmount > 0 ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) : 0;
      specs.push({
        text: `${goal.name} : ${pct}%`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(goal.name, 34), x: 54, bold: true },
            { text: formatPdfCurrency(goal.currentAmount), x: 350, align: 'right' },
            { text: formatPdfCurrency(goal.targetAmount), x: 455, align: 'right' },
            { text: `${pct} %`, x: 540, align: 'right', bold: true, colorRgb: [0.09, 0.64, 0.29] }
          ]
        }
      });
    });
  }

  // Patrimoine Net
  if (input.netWorth && input.netWorth.accounts.length > 0) {
    specs.push({ text: '', font: 'F1', size: 10, spacingAfter: 10 });
    specs.push({
      text: `${copy.netWorthSection} (${formatPdfCurrency(input.netWorth.netWorth)})`,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    });
    specs.push({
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
      specs.push({
        text: `${acc.name} (${catLabel})`,
        font: 'F1',
        size: 9,
        spacingAfter: 15,
        tableRow: {
          isZebra: idx % 2 === 1,
          cells: [
            { text: truncatePdfText(acc.name, 34), x: 54 },
            { text: catLabel, x: 280, colorRgb: [0.45, 0.5, 0.58] },
            {
              text: `${sign}${formatPdfCurrency(acc.currentBalance)}`,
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

  return assemblePdfDocument(specs, {
    title: `${copy.annualTitle} ${input.year}`,
    subtitle: `${input.budgetName}  |  ${input.year}`,
    language: lang,
    kpis: [
      {
        label: copy.kpiAnnualIncome,
        value: formatPdfCurrency(totalIncome),
        accent: [0.06, 0.45, 0.9]
      },
      {
        label: copy.kpiAnnualOutflows,
        value: formatPdfCurrency(totalOutflows),
        accent: [0.49, 0.23, 0.93]
      },
      {
        label: copy.kpiAnnualSavings,
        value: formatPdfCurrency(totalSavings),
        accent: [0.09, 0.64, 0.29]
      },
      {
        label: copy.kpiSavingsRate,
        value: `${savingsRate} %`,
        accent: [0.23, 0.51, 0.96]
      }
    ]
  });
}

export function downloadAnnualPdfReport(input: AnnualPdfReportInput): string {
  const bytes = generateAnnualPdfBytes(input);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const blob = new Blob([buffer], { type: 'application/pdf' });
  const filename = `eparnio-bilan-annuel-${sanitizeFilenamePart(input.budgetName)}-${input.year}.pdf`;
  triggerBlobDownload(blob, filename);
  return filename;
}
