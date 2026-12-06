import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ViewModePillBar } from '../features/analytics/ViewModePillBar';
import { BudgetToolsSheet } from '../features/budget/BudgetToolsSheet';

describe('BudgetToolsSheet & ViewModePillBar (Étape 119)', () => {
  it('renders all tool sections and triggers each callback while closing the sheet', () => {
    const onClose = vi.fn();
    const onOpenWhatIf = vi.fn();
    const onOpenMonthComparator = vi.fn();
    const onOpenWeeklyDigest = vi.fn();
    const onOpenWrapped = vi.fn();
    const onOpenMonthClosing = vi.fn();
    const onOpenCsvImport = vi.fn();
    const onExportCsv = vi.fn();
    const onExportPdf = vi.fn();
    const onExportAnnualPdf = vi.fn();
    const onExportJson = vi.fn();

    render(
      <BudgetToolsSheet
        isOpen
        onClose={onClose}
        hasWeeklyDigest
        onOpenWhatIf={onOpenWhatIf}
        onOpenMonthComparator={onOpenMonthComparator}
        onOpenWeeklyDigest={onOpenWeeklyDigest}
        onOpenWrapped={onOpenWrapped}
        onOpenMonthClosing={onOpenMonthClosing}
        onOpenCsvImport={onOpenCsvImport}
        onExportCsv={onExportCsv}
        onExportPdf={onExportPdf}
        onExportAnnualPdf={onExportAnnualPdf}
        onExportJson={onExportJson}
      />
    );

    expect(screen.getByText('Outils & Bilans')).toBeInTheDocument();
    expect(screen.getByText('Simuler & Comparer')).toBeInTheDocument();
    expect(screen.getByText('Bilans & Clôture')).toBeInTheDocument();
    expect(screen.getByText('Données & Import / Export')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Simulateur « Et si… ? »'));
    expect(onOpenWhatIf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Comparateur de mois'));
    expect(onOpenMonthComparator).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan hebdomadaire'));
    expect(onOpenWeeklyDigest).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan annuel (Wrapped)'));
    expect(onOpenWrapped).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Clôture du mois'));
    expect(onOpenMonthClosing).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Importer un relevé CSV'));
    expect(onOpenCsvImport).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Exporter CSV'));
    expect(onExportCsv).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('PDF du mois'));
    expect(onExportPdf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('PDF annuel'));
    expect(onExportAnnualPdf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Sauvegarde JSON'));
    expect(onExportJson).toHaveBeenCalledTimes(1);

    expect(onClose).toHaveBeenCalledTimes(10);
  });

  it('shows closed period description when isPeriodClosed is true', () => {
    render(
      <BudgetToolsSheet
        isOpen
        onClose={vi.fn()}
        isPeriodClosed
        onOpenMonthClosing={vi.fn()}
      />
    );

    expect(
      screen.getByText('Période clôturée — consultez ou rouvrez le bilan')
    ).toBeInTheDocument();
  });

  it('renders Outils & Bilans button in ViewModePillBar and calls onOpenTools', () => {
    const onOpenTools = vi.fn();
    render(
      <ViewModePillBar
        budgetViewMode="essential"
        onSwitchMode={vi.fn()}
        onOpenTools={onOpenTools}
      />
    );

    const toolsBtn = screen.getByRole('button', { name: 'Outils & Bilans' });
    fireEvent.click(toolsBtn);
    expect(onOpenTools).toHaveBeenCalledTimes(1);
  });
});
