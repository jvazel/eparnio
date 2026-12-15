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
    expect(screen.getByText('Exporter & Rapports')).toBeInTheDocument();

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

    fireEvent.click(screen.getByText('Bilan PDF du mois'));
    expect(onExportPdf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan PDF annuel'));
    expect(onExportAnnualPdf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Export CSV (Excel)'));
    expect(onExportCsv).toHaveBeenCalledTimes(1);

    expect(onClose).toHaveBeenCalledTimes(8);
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

  it('renders Display section in BudgetToolsSheet (Essentiel/Détaillé + Personnaliser) — Étape 128', () => {
    const onClose = vi.fn();
    const onSwitchViewMode = vi.fn();
    const onOpenCustomize = vi.fn();

    render(
      <BudgetToolsSheet
        isOpen
        onClose={onClose}
        budgetViewMode="essential"
        isCustomLayout
        onSwitchViewMode={onSwitchViewMode}
        onOpenCustomize={onOpenCustomize}
      />
    );

    expect(screen.getByText('Affichage')).toBeInTheDocument();
    const essentialBtn = screen.getByRole('button', { name: /Essentiel/i });
    const detailedBtn = screen.getByRole('button', { name: /Détaillé/i });
    expect(essentialBtn).toHaveAttribute('aria-pressed', 'true');
    expect(detailedBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(detailedBtn);
    expect(onSwitchViewMode).toHaveBeenCalledWith('advanced');

    fireEvent.click(screen.getByText('Personnaliser le dashboard'));
    expect(onOpenCustomize).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('affiche les badges contextuels (Nouveau, Annuel, Recommandé) selon la période — Étape 164', () => {
    render(
      <BudgetToolsSheet
        isOpen
        onClose={vi.fn()}
        hasWeeklyDigest
        daysRemaining={3}
        isWrappedSeason
        onOpenWeeklyDigest={vi.fn()}
        onOpenWrapped={vi.fn()}
        onOpenMonthClosing={vi.fn()}
      />
    );

    expect(screen.getByText('Nouveau')).toBeInTheDocument();
    expect(screen.getByText('Annuel')).toBeInTheDocument();
    expect(screen.getByText('Recommandé')).toBeInTheDocument();
  });
});
