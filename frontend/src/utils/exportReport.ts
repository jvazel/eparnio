import { apiClient } from "../services/api";
import { sanitizeFilenamePart, triggerBlobDownload } from "./pdf/pdfEngine";

export { sanitizeFilenamePart, triggerBlobDownload, type PdfLanguage } from "./pdf/pdfEngine";
export {
  downloadPeriodPdfReport,
  generatePeriodPdfBytes,
  type PeriodPdfReportInput
} from "./pdf/periodPdfReport";
export {
  downloadAnnualPdfReport,
  generateAnnualPdfBytes,
  type AnnualPdfMonthRow,
  type AnnualPdfReportInput
} from "./pdf/annualPdfReport";

export async function downloadBudgetCsv(
  budgetId: string,
  options: { budgetName: string; periodId?: string; year?: number; periodLabel?: string }
): Promise<string> {
  const params: Record<string, string | number> = {};
  if (options.periodId) {
    params.periodId = options.periodId;
  } else if (options.year) {
    params.year = options.year;
  }

  const { data } = await apiClient.get<string>(`/budgets/${budgetId}/export/csv`, {
    params: Object.keys(params).length > 0 ? params : undefined,
    responseType: 'text',
    transformResponse: [(raw) => raw]
  });

  const rawText = typeof data === 'string' ? data : String(data ?? '');
  const contentWithBom = rawText.startsWith('\uFEFF') ? rawText : `\uFEFF${rawText}`;
  const blob = new Blob([contentWithBom], { type: 'text/csv;charset=utf-8;' });
  const scope = options.periodLabel
    ? sanitizeFilenamePart(options.periodLabel)
    : options.year
      ? String(options.year)
      : 'complet';
  const filename = `eparnio-${sanitizeFilenamePart(options.budgetName)}-${scope}.csv`;
  triggerBlobDownload(blob, filename);
  return filename;
}

/**
 * Télécharge la sauvegarde JSON complète de l'espace budgétaire depuis le backend.
 */
export async function downloadBudgetJsonBackup(
  budgetId: string,
  budgetName: string
): Promise<string> {
  const { data } = await apiClient.get<unknown>(`/budgets/${budgetId}/export/json`);
  const content = JSON.stringify(data, null, 2);
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const filename = `eparnio-backup-${sanitizeFilenamePart(budgetName)}.json`;
  triggerBlobDownload(blob, filename);
  return filename;
}

