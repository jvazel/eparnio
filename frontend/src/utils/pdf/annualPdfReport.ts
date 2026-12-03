import type { NetWorthData } from "../../services/netWorth.service";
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

export interface AnnualPdfReportInput {
  budgetName: string;
  year: number;
  months: AnnualPdfMonthRow[];
  netWorth?: NetWorthData;
  goals?: SavingsGoalItem[];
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

  const specs: PdfLineSpec[] = [
    {
      text: `${copy.spaceLabel} : ${input.budgetName} | ${copy.generatedOn} ${dateStr}`,
      font: 'F1',
      size: 10,
      spacingAfter: 20,
      colorRgb: [0.39, 0.45, 0.55]
    },
    {
      text: copy.annualBreakdownSection,
      font: 'F2',
      size: 12,
      spacingAfter: 18
    },
    {
      text: `${copy.monthCol} | ${copy.incomeCol} | ${copy.fixedCol} | ${copy.varCol} | ${copy.savingsCol} | ${copy.balanceShortCol}`,
      font: 'F2',
      size: 8.5,
      spacingAfter: 16,
      tableRow: {
        isHeader: true,
        cells: [
          { text: copy.monthCol, x: 52, bold: true },
          { text: copy.incomeCol, x: 145, bold: true },
          { text: copy.fixedCol, x: 225, bold: true },
          { text: copy.varCol, x: 305, bold: true },
          { text: copy.savingsCol, x: 385, bold: true },
          { text: copy.balanceShortCol, x: 465, bold: true }
        ]
      }
    }
  ];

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
          { text: formatPdfCurrency(m.plannedIncome), x: 145 },
          { text: formatPdfCurrency(m.plannedFixedCharges), x: 225 },
          { text: formatPdfCurrency(m.spentVariables), x: 305 },
          { text: formatPdfCurrency(m.plannedSavings), x: 385 },
          {
            text: formatPdfCurrency(net),
            x: 465,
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
    size: 9,
    spacingAfter: 20,
    tableRow: {
      isHeader: true,
      cells: [
        { text: copy.annualTotalRow, x: 52, bold: true },
        { text: formatPdfCurrency(totalIncome), x: 145, bold: true },
        { text: formatPdfCurrency(totalFixed), x: 225, bold: true },
        { text: formatPdfCurrency(totalVariables), x: 305, bold: true },
        { text: formatPdfCurrency(totalSavings), x: 385, bold: true },
        {
          text: formatPdfCurrency(annualNet),
          x: 465,
          bold: true,
          colorRgb: annualNet < 0 ? [0.86, 0.15, 0.15] : [0.09, 0.64, 0.29]
        }
      ]
    }
  });

  if (input.goals && input.goals.length > 0) {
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
          { text: copy.savedCol, x: 260, bold: true },
          { text: copy.targetCol, x: 365, bold: true },
          { text: copy.progressCol, x: 465, bold: true }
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
            { text: truncatePdfText(goal.name, 30), x: 54 },
            { text: formatPdfCurrency(goal.currentAmount), x: 260 },
            { text: formatPdfCurrency(goal.targetAmount), x: 365 },
            { text: `${pct} %`, x: 465, bold: true, colorRgb: [0.09, 0.64, 0.29] }
          ]
        }
      });
    });
  }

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
          { text: copy.balanceCol, x: 430, bold: true }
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
              x: 430,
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
