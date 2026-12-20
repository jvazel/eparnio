import { Download, FileSpreadsheet, FileText, ShieldCheck, Upload } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../../../components/ui/Card';
import { useTranslation } from '../../../i18n';
import { getApiErrorMessage } from '../../../services/api';

type ExportKind = 'csv' | 'pdf' | 'annualPdf' | 'json';

export interface ExportActionsCardProps {
  variant?: 'card' | 'embedded';
  title?: string;
  subtitle?: string;
  onExportCsv?: () => Promise<string | void> | string | void;
  onExportPdf?: () => Promise<string | void> | string | void;
  onExportAnnualPdf?: () => Promise<string | void> | string | void;
  onExportJson?: () => Promise<string | void> | string | void;
  onImportJson?: () => void;
}

/**
 * Carte sobre regroupant les actions d'export CSV (Excel), Bilan PDF mensuel/annuel
 * et Sauvegarde complète JSON, compatible modes clair et sombre.
 */
export function ExportActionsCard({
  variant = 'card',
  title,
  subtitle,
  onExportCsv,
  onExportPdf,
  onExportAnnualPdf,
  onExportJson,
  onImportJson
}: ExportActionsCardProps) {
  const { t } = useTranslation('budgetToolsDomain');
  const resolvedTitle = title ?? t('exportDefaultTitle');
  const resolvedSubtitle = subtitle ?? t('exportDefaultSubtitle');
  const [busyKind, setBusyKind] = useState<ExportKind | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!onExportCsv && !onExportPdf && !onExportAnnualPdf && !onExportJson && !onImportJson) {
    return null;
  }

  const handleRun = async (
    kind: ExportKind,
    defaultSuccessLabel: string,
    handler?: () => Promise<string | void> | string | void
  ) => {
    if (!handler || busyKind !== null) return;
    setBusyKind(kind);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const filename = await handler();
      setStatusMessage(
        typeof filename === 'string' && filename
          ? t('exportFileDownloaded', { filename })
          : defaultSuccessLabel
      );
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, t('exportErrorFallback')));
    } finally {
      setBusyKind(null);
    }
  };

  const hasReports = Boolean(onExportCsv || onExportPdf || onExportAnnualPdf);
  const hasBackup = Boolean(onExportJson || onImportJson);

  const content = (
    <div className="space-y-3.5">
      <div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">{resolvedTitle}</h3>
        </div>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{resolvedSubtitle}</p>
      </div>

      {hasReports ? (
        <div className="space-y-2">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {t('exportReportsHeading')}
          </p>
        {onExportCsv ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('csv', t('exportCsvReady'), onExportCsv);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <FileSpreadsheet
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'csv' ? t('exportCsvBusy') : t('exportCsvButton')}
              </span>
            </span>
          </button>
        ) : null}

        {onExportPdf ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('pdf', t('exportPdfReady'), onExportPdf);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <FileText
                className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'pdf' ? t('exportPdfBusy') : t('exportPdfButton')}
              </span>
            </span>
          </button>
        ) : null}

        {onExportAnnualPdf ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('annualPdf', t('exportAnnualPdfReady'), onExportAnnualPdf);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <FileText
                className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'annualPdf' ? t('exportAnnualPdfBusy') : t('exportAnnualPdfButton')}
              </span>
            </span>
          </button>
        ) : null}
        </div>
      ) : null}

      {hasBackup ? (
        <div className="space-y-2">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {t('exportBackupHeading')}
          </p>
          {onExportJson ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={() => {
              void handleRun('json', t('exportJsonReady'), onExportJson);
            }}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <Download
                className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <span>
                {busyKind === 'json' ? t('exportJsonBusy') : t('exportJsonButton')}
              </span>
            </span>
          </button>
        ) : null}

        {onImportJson ? (
          <button
            type="button"
            disabled={busyKind !== null}
            onClick={onImportJson}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <Upload
                className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                aria-hidden="true"
              />
              <span>{t('exportImportJsonButton')}</span>
            </span>
          </button>
        ) : null}
        </div>
      ) : null}

      {statusMessage ? (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          {statusMessage}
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
  );

  if (variant === 'embedded') {
    return (
      <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        {content}
      </div>
    );
  }

  return <Card>{content}</Card>;
}
