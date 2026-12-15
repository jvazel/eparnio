import { getLanguage } from "../../i18n";
import { formatCurrency } from "../format";

export type PdfLanguage = "fr" | "en";

export function resolvePdfLanguage(explicit?: PdfLanguage): PdfLanguage {
  if (explicit === 'en' || explicit === 'fr') return explicit;
  return getLanguage() === 'en' ? 'en' : 'fr';
}

export function truncatePdfText(raw: string, maxLength: number): string {
  const cleaned = sanitizePdfText(raw).trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, Math.max(1, maxLength - 1))}…`;
}

export const PDF_COPY = {
  fr: {
    monthlyTitle: 'EPARNIO — Bilan budgétaire',
    annualTitle: 'EPARNIO — Bilan annuel',
    spaceLabel: 'Espace',
    generatedOn: 'Généré le',
    cashFlowSection: 'Entrées et sorties d’argent',
    itemCol: 'Poste',
    amountCol: 'Montant',
    plannedIncome: 'Revenus prévus',
    fixedCharges: 'Dépenses fixes',
    variableEnvelopes: 'Enveloppes variables allouées',
    spentSuffix: 'dépensé',
    monthlySavings: 'Épargne du mois',
    remainingToLive: 'Reste à vivre',
    estimatedCheckingBalance: 'Solde estimé en compte (pointé)',
    zeroBasedRemaining: 'Restant à répartir (Base Zéro)',
    dailyBudget: 'Budget quotidien conseillé',
    daysRemaining: 'jours restants',
    serenityScore: 'Indice de Sérénité Budgétaire',
    allocationSection: 'Répartition des sorties',
    incomesSection: 'Revenus du mois',
    variableEnvelopesSection: 'Enveloppes budgétaires',
    monthlySavingsSection: 'Versements d’épargne du mois',
    fixedChargesSection: 'Dépenses fixes',
    memberBreakdownSection: 'Bilan par membre (Budget commun)',
    transactionsSection: 'Détail des dépenses variables',
    transactionsByEnvelopeSection: 'Dépenses regroupées par enveloppe',
    dateCol: 'Date',
    labelCol: 'Libellé',
    envelopeCol: 'Enveloppe',
    statusCol: 'Statut',
    noteCol: 'Note / Détails',
    allocatedCol: 'Alloué',
    spentCol: 'Dépensé',
    remainingCol: 'Restant',
    memberCol: 'Membre',
    contributionsCol: 'Apports',
    expensesCol: 'Dépenses',
    netBalanceCol: 'Solde net',
    paidStatus: 'Payée',
    receivedStatus: 'Reçu',
    upcomingStatus: 'À venir',
    rolloverShort: 'report',
    reimbursementExpected: 'Remb. attendu',
    reimbursementPartial: 'Remb. partiel',
    reimbursementDone: 'Remboursé',
    netLabel: 'net',
    splitTag: 'Partagé',
    subtotalLabel: 'Sous-total',
    kpiIncome: 'Revenus',
    kpiFixed: 'Fixes',
    kpiVariables: 'Variables',
    kpiRemaining: 'Reste à vivre',
    kpiAnnualIncome: 'Revenus annuels',
    kpiAnnualOutflows: 'Dépenses totales',
    kpiAnnualSavings: 'Épargne cumulée',
    kpiSavingsRate: 'Taux d’épargne',
    netWorthSection: 'Patrimoine Net',
    accountCol: 'Compte',
    categoryCol: 'Catégorie',
    balanceCol: 'Solde',
    annualBreakdownSection: 'Synthèse mois par mois',
    annualChartSection: 'Évolution mensuelle (Revenus vs Dépenses)',
    annualIncomeLegend: 'Revenus',
    annualOutflowsLegend: 'Dépenses (Fixes + Variables)',
    annualTopEnvelopesSection: 'Top enveloppes de l’année',
    annualTopTagsSection: 'Top tags de l’année',
    annualMemberSection: 'Bilan annuel par membre (Budget commun)',
    annualSubscriptionsSection: 'Abonnements récurrents (coût annualisé)',
    annualTotalRow: 'Total annuel',
    annualAverageRow: 'Moyenne mensuelle',
    monthCol: 'Mois',
    incomeCol: 'Revenus',
    fixedCol: 'Fixes',
    varCol: 'Variables',
    savingsCol: 'Épargne',
    balanceShortCol: 'Solde',
    shareCol: 'Part',
    countCol: 'Opérations',
    annualCostCol: 'Coût / an',
    goalsSection: 'Objectifs d’épargne',
    goalCol: 'Objectif',
    savedCol: 'Épargné',
    targetCol: 'Cible',
    progressCol: 'Avancement',
    footerLeft: 'Document généré localement par Eparnio',
    pageLabel: 'Page',
    categories: {
      cash: 'Liquidités',
      investment: 'Investissements',
      real_estate: 'Immobilier',
      crypto: 'Crypto',
      liability: 'Passif / Dette'
    } as Record<string, string>
  },
  en: {
    monthlyTitle: 'EPARNIO — Monthly Budget Report',
    annualTitle: 'EPARNIO — Annual Budget Report',
    spaceLabel: 'Space',
    generatedOn: 'Generated on',
    cashFlowSection: 'Cash flow summary',
    itemCol: 'Item',
    amountCol: 'Amount',
    plannedIncome: 'Planned income',
    fixedCharges: 'Fixed expenses',
    variableEnvelopes: 'Variable envelopes allocated',
    spentSuffix: 'spent',
    monthlySavings: 'Monthly savings',
    remainingToLive: 'Remaining to live',
    estimatedCheckingBalance: 'Estimated checking balance (cleared)',
    zeroBasedRemaining: 'Left to assign (Zero-Based)',
    dailyBudget: 'Suggested daily budget',
    daysRemaining: 'days left',
    serenityScore: 'Budget Serenity Index',
    allocationSection: 'Spending breakdown',
    incomesSection: 'Monthly income',
    variableEnvelopesSection: 'Budget envelopes',
    monthlySavingsSection: 'Monthly savings allocations',
    fixedChargesSection: 'Fixed expenses',
    memberBreakdownSection: 'Member breakdown (Shared budget)',
    transactionsSection: 'Variable expenses detail',
    transactionsByEnvelopeSection: 'Expenses grouped by envelope',
    dateCol: 'Date',
    labelCol: 'Label',
    envelopeCol: 'Envelope',
    statusCol: 'Status',
    noteCol: 'Note / Details',
    allocatedCol: 'Allocated',
    spentCol: 'Spent',
    remainingCol: 'Remaining',
    memberCol: 'Member',
    contributionsCol: 'Income',
    expensesCol: 'Expenses',
    netBalanceCol: 'Net balance',
    paidStatus: 'Paid',
    receivedStatus: 'Received',
    upcomingStatus: 'Upcoming',
    rolloverShort: 'rollover',
    reimbursementExpected: 'Reimb. pending',
    reimbursementPartial: 'Partial reimb.',
    reimbursementDone: 'Reimbursed',
    netLabel: 'net',
    splitTag: 'Split',
    subtotalLabel: 'Subtotal',
    kpiIncome: 'Income',
    kpiFixed: 'Fixed',
    kpiVariables: 'Variables',
    kpiRemaining: 'Remaining',
    kpiAnnualIncome: 'Annual income',
    kpiAnnualOutflows: 'Total expenses',
    kpiAnnualSavings: 'Total savings',
    kpiSavingsRate: 'Savings rate',
    netWorthSection: 'Net Worth',
    accountCol: 'Account',
    categoryCol: 'Category',
    balanceCol: 'Balance',
    annualBreakdownSection: 'Month-by-month breakdown',
    annualChartSection: 'Monthly trend (Income vs Expenses)',
    annualIncomeLegend: 'Income',
    annualOutflowsLegend: 'Expenses (Fixed + Variables)',
    annualTopEnvelopesSection: 'Top envelopes of the year',
    annualTopTagsSection: 'Top tags of the year',
    annualMemberSection: 'Annual member breakdown (Shared budget)',
    annualSubscriptionsSection: 'Recurring subscriptions (annualized)',
    annualTotalRow: 'Annual total',
    annualAverageRow: 'Monthly average',
    monthCol: 'Month',
    incomeCol: 'Income',
    fixedCol: 'Fixed',
    varCol: 'Variables',
    savingsCol: 'Savings',
    balanceShortCol: 'Net',
    shareCol: 'Share',
    countCol: 'Count',
    annualCostCol: 'Annual cost',
    goalsSection: 'Savings goals',
    goalCol: 'Goal',
    savedCol: 'Saved',
    targetCol: 'Target',
    progressCol: 'Progress',
    footerLeft: 'Generated locally by Eparnio',
    pageLabel: 'Page',
    categories: {
      cash: 'Cash',
      investment: 'Investments',
      real_estate: 'Real estate',
      crypto: 'Crypto',
      liability: 'Liability / Debt'
    } as Record<string, string>
  }
} as const;

const WIN_ANSI_EXTRAS: Record<number, number> = {
  0x20ac: 0x80, // €
  0x201a: 0x82,
  0x201e: 0x84,
  0x2026: 0x85, // …
  0x2018: 0x91,
  0x2019: 0x92, // ’
  0x201c: 0x93,
  0x201d: 0x94,
  0x2022: 0x95, // •
  0x2013: 0x96, // –
  0x2014: 0x97, // —
  0x0152: 0x8c, // Œ
  0x0153: 0x9c // œ
};

export function sanitizePdfText(raw: string): string {
  return raw
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/\u2192/g, '->')
    .replace(/\r?\n/g, ' ');
}

function encodeWinAnsiPdfLiteralBytes(raw: string): number[] {
  const cleaned = sanitizePdfText(raw);
  const bytes: number[] = [];

  for (const ch of cleaned) {
    const code = ch.codePointAt(0);
    if (code === undefined) continue;

    let byte: number | undefined;
    if (code >= 0x20 && code <= 0x7e) {
      byte = code;
    } else if (code >= 0xa0 && code <= 0xff) {
      byte = code;
    } else if (WIN_ANSI_EXTRAS[code] !== undefined) {
      byte = WIN_ANSI_EXTRAS[code];
    }

    if (byte === undefined) {
      // Ignore les emojis / symboles hors jeu WinAnsi sans casser le PDF
      continue;
    }

    if (byte === 0x28 || byte === 0x29 || byte === 0x5c) {
      bytes.push(0x5c); // '\'
    }
    bytes.push(byte);
  }

  // Supprimer les espaces superflus en début si un emoji ouvrait la chaîne
  while (bytes.length > 0 && bytes[0] === 0x20) {
    bytes.shift();
  }
  return bytes;
}

function appendAscii(target: number[], text: string): void {
  for (let i = 0; i < text.length; i++) {
    target.push(text.charCodeAt(i) & 0xff);
  }
}

export function formatPdfCurrency(value: number): string {
  return sanitizePdfText(formatCurrency(value));
}


export function sanitizeFilenamePart(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  return normalized || 'budget';
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof document === 'undefined') return;
  const canUseObjectUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
  const href = canUseObjectUrl ? URL.createObjectURL(blob) : '';
  if (!href) return;

  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(href);
  }, 100);
}

export interface PdfTableCell {
  text: string;
  x: number;
  align?: 'left' | 'right';
  bold?: boolean;
  colorRgb?: readonly [number, number, number];
}

export interface PdfBarChartItem {
  label: string;
  primary: number;
  secondary: number;
}

export interface PdfLineSpec {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  spacingAfter: number;
  colorRgb?: readonly [number, number, number];
  keepWithNext?: boolean;
  tableRow?: {
    cells: PdfTableCell[];
    isHeader?: boolean;
    isFooter?: boolean;
    isZebra?: boolean;
  };
  stackedBar?: Array<{
    ratio: number;
    colorRgb: readonly [number, number, number];
  }>;
  pieChart?: Array<{
    label: string;
    percentage: number;
    colorRgb: readonly [number, number, number];
  }>;
  barChart?: {
    items: PdfBarChartItem[];
    primaryLabel: string;
    secondaryLabel: string;
    primaryColor: readonly [number, number, number];
    secondaryColor: readonly [number, number, number];
  };
}

export function formatPdfDateFr(rawDate: string | undefined): string {
  if (!rawDate) return '';
  const isoDay = rawDate.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDay);
  if (!match) return isoDay;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function drawFilledRect(
  bytes: number[],
  x: number,
  y: number,
  w: number,
  h: number,
  rgb: readonly [number, number, number]
): void {
  appendAscii(
    bytes,
    `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg\n${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f\n`
  );
}

function estimateTextWidth(text: string, font: 'F1' | 'F2', size: number): number {
  const cleaned = sanitizePdfText(text);
  let units = 0;
  for (const ch of cleaned) {
    if ('ilI.,;:\' !|'.includes(ch)) {
      units += 0.28;
    } else if ('fjt()[]/\\-'.includes(ch)) {
      units += 0.34;
    } else if ('mwMW%€@'.includes(ch)) {
      units += 0.78;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.66;
    } else {
      units += 0.54;
    }
  }
  const boldFactor = font === 'F2' ? 1.04 : 1.0;
  return units * size * boldFactor;
}

function drawTextAt(
  bytes: number[],
  text: string,
  x: number,
  y: number,
  font: 'F1' | 'F2',
  size: number,
  rgb: readonly [number, number, number],
  align: 'left' | 'right' = 'left'
): void {
  const resolvedX = align === 'right' ? Math.max(48, x - estimateTextWidth(text, font, size)) : x;
  appendAscii(bytes, 'BT\n');
  appendAscii(bytes, `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg\n`);
  appendAscii(bytes, `/${font} ${size} Tf\n`);
  appendAscii(bytes, `1 0 0 1 ${resolvedX.toFixed(1)} ${y.toFixed(1)} Tm\n`);
  bytes.push(0x28);
  bytes.push(...encodeWinAnsiPdfLiteralBytes(text));
  appendAscii(bytes, ') Tj\nET\n');
}

function drawBarChart(
  bytes: number[],
  x: number,
  topY: number,
  width: number,
  height: number,
  chart: NonNullable<PdfLineSpec['barChart']>
): void {
  const { items, primaryLabel, secondaryLabel, primaryColor, secondaryColor } = chart;
  if (items.length === 0) return;

  const maxVal = Math.max(
    1,
    ...items.map((item) => Math.max(0, item.primary, item.secondary))
  );
  const chartBottom = topY - height;

  // Legend at top
  drawFilledRect(bytes, x, topY + 2, 8, 8, primaryColor);
  drawTextAt(bytes, primaryLabel, x + 12, topY + 2, 'F1', 8, [0.25, 0.31, 0.4]);
  drawFilledRect(bytes, x + 110, topY + 2, 8, 8, secondaryColor);
  drawTextAt(bytes, secondaryLabel, x + 122, topY + 2, 'F1', 8, [0.25, 0.31, 0.4]);

  // Baseline
  drawFilledRect(bytes, x, chartBottom, width, 0.8, [0.82, 0.85, 0.9]);

  const slotWidth = width / items.length;
  const barWidth = Math.min(12, Math.max(4, (slotWidth - 8) / 2));
  const usableHeight = Math.max(20, height - 16);

  items.forEach((item, idx) => {
    const slotCenter = x + slotWidth * idx + slotWidth / 2;
    const h1 = (Math.max(0, item.primary) / maxVal) * usableHeight;
    const h2 = (Math.max(0, item.secondary) / maxVal) * usableHeight;

    if (h1 > 0.5) {
      drawFilledRect(bytes, slotCenter - barWidth - 1, chartBottom + 1, barWidth, h1, primaryColor);
    }
    if (h2 > 0.5) {
      drawFilledRect(bytes, slotCenter + 1, chartBottom + 1, barWidth, h2, secondaryColor);
    }

    const shortLabel = truncatePdfText(item.label, 4);
    drawTextAt(
      bytes,
      shortLabel,
      slotCenter - estimateTextWidth(shortLabel, 'F1', 7) / 2,
      chartBottom - 10,
      'F1',
      7,
      [0.39, 0.45, 0.55]
    );
  });
}

function drawPieChart(
  bytes: number[],
  cx: number,
  cy: number,
  radius: number,
  slices: Array<{ label: string; percentage: number; colorRgb: readonly [number, number, number] }>
): void {
  const total = slices.reduce((sum, s) => sum + Math.max(0, s.percentage), 0);
  if (total <= 0) return;

  let startAngle = Math.PI / 2;
  const stepsPerFullCircle = 48;

  for (const slice of slices) {
    const ratio = Math.max(0, slice.percentage) / total;
    if (ratio <= 0.001) continue;
    const sweep = ratio * Math.PI * 2;
    const steps = Math.max(3, Math.ceil((sweep / (Math.PI * 2)) * stepsPerFullCircle));

    appendAscii(
      bytes,
      `${slice.colorRgb[0].toFixed(3)} ${slice.colorRgb[1].toFixed(3)} ${slice.colorRgb[2].toFixed(3)} rg\n`
    );
    appendAscii(bytes, `${cx.toFixed(1)} ${cy.toFixed(1)} m\n`);
    for (let i = 0; i <= steps; i += 1) {
      const angle = startAngle - (sweep * i) / steps;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      appendAscii(bytes, `${px.toFixed(1)} ${py.toFixed(1)} l\n`);
    }
    appendAscii(bytes, 'h f\n');
    startAngle -= sweep;
  }

  const innerR = radius * 0.52;
  appendAscii(bytes, '1.000 1.000 1.000 rg\n');
  appendAscii(bytes, `${(cx + innerR).toFixed(1)} ${cy.toFixed(1)} m\n`);
  for (let i = 1; i <= stepsPerFullCircle; i += 1) {
    const angle = (Math.PI * 2 * i) / stepsPerFullCircle;
    appendAscii(
      bytes,
      `${(cx + innerR * Math.cos(angle)).toFixed(1)} ${(cy + innerR * Math.sin(angle)).toFixed(1)} l\n`
    );
  }
  appendAscii(bytes, 'h f\n');

  slices.forEach((slice, idx) => {
    const ly = cy + radius - 10 - idx * 14;
    drawFilledRect(bytes, cx + radius + 16, ly - 1, 8, 8, slice.colorRgb);
    drawTextAt(
      bytes,
      `${slice.label} : ${slice.percentage.toFixed(1)} %`,
      cx + radius + 28,
      ly,
      'F1',
      9.5,
      [0.06, 0.09, 0.16]
    );
  });
}

export interface PdfBannerOptions {
  title: string;
  subtitle: string;
  language?: PdfLanguage;
  kpis: Array<{ label: string; value: string; accent: [number, number, number] }>;
}

function buildPdfPageContentBytes(
  lines: Array<{ spec: PdfLineSpec; y: number }>,
  banner?: PdfBannerOptions,
  isFirstPage = false,
  pageNumber?: number,
  totalPages?: number
): number[] {
  const bytes: number[] = [];

  if (isFirstPage && banner) {
    drawFilledRect(bytes, 0, 766, 595, 76, [0.486, 0.227, 0.929]);
    drawTextAt(bytes, banner.title, 48, 808, 'F2', 18, [1, 1, 1]);
    drawTextAt(bytes, banner.subtitle, 48, 784, 'F1', 11, [0.93, 0.9, 1]);

    banner.kpis.slice(0, 4).forEach((kpi, idx) => {
      const cardX = 48 + idx * 126;
      const cardY = 696;
      drawFilledRect(bytes, cardX, cardY, 118, 52, [0.97, 0.98, 0.99]);
      drawFilledRect(bytes, cardX, cardY + 49, 118, 3, kpi.accent);
      drawTextAt(bytes, kpi.label, cardX + 10, cardY + 32, 'F1', 8.5, [0.39, 0.45, 0.55]);
      drawTextAt(bytes, kpi.value, cardX + 10, cardY + 14, 'F2', 11, [0.06, 0.09, 0.16]);
    });
  }

  for (const { spec, y } of lines) {
    if (!spec.text) continue;
    if (spec.pieChart) {
      drawPieChart(bytes, 92, y - 34, 34, spec.pieChart);
      continue;
    }
    if (spec.barChart) {
      drawBarChart(bytes, 48, y - 4, 499, 76, spec.barChart);
      continue;
    }
    if (spec.stackedBar) {
      drawFilledRect(bytes, 48, y - 2, 499, 12, [0.92, 0.94, 0.96]);
      let barX = 48;
      for (const seg of spec.stackedBar) {
        const segW = Math.max(0, seg.ratio * 499);
        if (segW > 0.5) {
          drawFilledRect(bytes, barX, y - 2, segW, 12, seg.colorRgb);
          barX += segW;
        }
      }
      continue;
    }
    if (spec.tableRow) {
      if (spec.tableRow.isHeader) {
        drawFilledRect(bytes, 48, y - 4, 499, 16, [0.91, 0.93, 0.96]);
      } else if (spec.tableRow.isZebra) {
        drawFilledRect(bytes, 48, y - 4, 499, 15, [0.97, 0.98, 0.99]);
      }
      for (const cell of spec.tableRow.cells) {
        drawTextAt(
          bytes,
          cell.text,
          cell.x,
          y,
          cell.bold ? 'F2' : 'F1',
          spec.size,
          cell.colorRgb ?? [0.06, 0.09, 0.16],
          cell.align ?? 'left'
        );
      }
      continue;
    }
    if (spec.font === 'F2' && spec.size >= 12) {
      drawFilledRect(bytes, 48, y - 4, 499, 18, [0.95, 0.96, 0.98]);
      drawFilledRect(bytes, 48, y - 4, 3, 18, [0.486, 0.227, 0.929]);
      drawTextAt(bytes, spec.text, 56, y, spec.font, spec.size, [0.12, 0.16, 0.24]);
      continue;
    }
    const rgb = spec.colorRgb ?? [0.06, 0.09, 0.16];
    drawTextAt(bytes, spec.text, 48, y, spec.font, spec.size, rgb);
  }

  const lang = resolvePdfLanguage(banner?.language);
  const copy = PDF_COPY[lang];
  drawTextAt(bytes, copy.footerLeft, 48, 28, 'F1', 8, [0.58, 0.64, 0.72]);
  if (pageNumber && totalPages) {
    drawTextAt(
      bytes,
      `${copy.pageLabel} ${pageNumber} / ${totalPages}`,
      490,
      28,
      'F1',
      8,
      [0.58, 0.64, 0.72]
    );
  }

  return bytes;
}

export function assemblePdfDocument(specs: PdfLineSpec[], banner: PdfBannerOptions): Uint8Array {
  const pages: Array<Array<{ spec: PdfLineSpec; y: number }>> = [[]];
  let currentY = 668;
  const bottomMargin = 54;
  let activeTableHeader: PdfLineSpec | null = null;

  for (let i = 0; i < specs.length; i += 1) {
    const spec = specs[i]!;
    const isSectionTitle = !spec.tableRow && spec.font === 'F2' && spec.size >= 12;
    const isTableHeader = Boolean(spec.tableRow?.isHeader && !spec.tableRow?.isFooter);

    let requiredSpace = spec.spacingAfter;
    if (isSectionTitle || spec.keepWithNext) {
      const next1 = specs[i + 1];
      const next2 = specs[i + 2];
      if (next1) requiredSpace += next1.spacingAfter;
      if (isSectionTitle && next1?.tableRow?.isHeader && next2) {
        requiredSpace += next2.spacingAfter;
      }
    } else if (isTableHeader && specs[i + 1]) {
      requiredSpace += specs[i + 1]!.spacingAfter;
    }

    if (currentY - requiredSpace < bottomMargin && pages[pages.length - 1]!.length > 0) {
      pages.push([]);
      currentY = 790;
      if (spec.tableRow && !isTableHeader && activeTableHeader) {
        pages[pages.length - 1]!.push({ spec: activeTableHeader, y: currentY });
        currentY -= activeTableHeader.spacingAfter;
      }
    }

    if (isTableHeader) {
      activeTableHeader = spec;
    } else if (!spec.tableRow) {
      activeTableHeader = null;
    }

    pages[pages.length - 1]!.push({ spec, y: currentY });
    currentY -= spec.spacingAfter;
  }

  const objects: number[][] = [];
  const firstPageObjId = 5;
  const pageObjIds = pages.map((_, index) => firstPageObjId + index * 2);

  const catalogObj: number[] = [];
  appendAscii(catalogObj, '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(catalogObj);

  const pagesObj: number[] = [];
  appendAscii(
    pagesObj,
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`
  );
  objects.push(pagesObj);

  const fontRegularObj: number[] = [];
  appendAscii(
    fontRegularObj,
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(fontRegularObj);

  const fontBoldObj: number[] = [];
  appendAscii(
    fontBoldObj,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(fontBoldObj);

  pages.forEach((pageLines, index) => {
    const pageId = firstPageObjId + index * 2;
    const contentId = pageId + 1;

    const pageObj: number[] = [];
    appendAscii(
      pageObj,
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(pageObj);

    const streamBytes = buildPdfPageContentBytes(
      pageLines,
      banner,
      index === 0,
      index + 1,
      pages.length
    );
    const contentObj: number[] = [];
    appendAscii(contentObj, `${contentId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
    contentObj.push(...streamBytes);
    appendAscii(contentObj, 'endstream\nendobj\n');
    objects.push(contentObj);
  });

  const pdfBytes: number[] = [];
  appendAscii(pdfBytes, '%PDF-1.4\n');

  const offsets: number[] = [0];
  for (const objBytes of objects) {
    offsets.push(pdfBytes.length);
    pdfBytes.push(...objBytes);
  }

  const xrefOffset = pdfBytes.length;
  appendAscii(pdfBytes, `xref\n0 ${objects.length + 1}\n`);
  appendAscii(pdfBytes, '0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    const padded = String(offsets[i]).padStart(10, '0');
    appendAscii(pdfBytes, `${padded} 00000 n \n`);
  }

  appendAscii(
    pdfBytes,
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  return new Uint8Array(pdfBytes);
}
