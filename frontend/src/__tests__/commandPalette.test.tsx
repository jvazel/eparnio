import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GlobalSearchModal } from '../features/budget/GlobalSearchModal';
import {
  filterQuickActions,
  type QuickPaletteAction
} from '../features/budget/search/quickActions';
import * as searchService from '../services/search.service';

describe('Étape 158 — Palette de Recherche & Actions Rapides Unifiée', () => {
  const createSampleActions = (): QuickPaletteAction[] => [
    {
      id: 'add-expense',
      title: 'Ajouter une dépense',
      description: 'Saisie rapide au pouce',
      keywords: ['depense', 'expense', 'achat'],
      category: 'action',
      icon: 'plus',
      isAvailable: true,
      onRun: vi.fn()
    },
    {
      id: 'export-pdf',
      title: 'Exporter le bilan PDF',
      description: 'Télécharger le rapport de la période',
      keywords: ['pdf', 'export', 'bilan'],
      category: 'export',
      icon: 'file-text',
      isAvailable: true,
      onRun: vi.fn()
    },
    {
      id: 'calculator',
      title: 'Calculateur 50/50 & Prorata',
      description: 'Répartir les apports',
      keywords: ['50/50', 'prorata', 'couple'],
      category: 'tool',
      icon: 'users',
      isAvailable: false,
      onRun: vi.fn()
    },
    {
      id: 'month-closing',
      title: 'Clôturer le mois',
      description: 'Bilan de fin de période',
      keywords: ['cloture', 'close', 'rollover'],
      category: 'tool',
      icon: 'lock',
      isAvailable: true,
      onRun: vi.fn()
    }
  ];

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('filtre les actions de façon insensible aux accents/casse et masque les actions indisponibles', () => {
    const actions = createSampleActions();

    // Sans requête : retourne uniquement les actions disponibles
    const idle = filterQuickActions(actions, '', 4);
    expect(idle.map((a) => a.id)).toEqual(['add-expense', 'export-pdf', 'month-closing']);

    // Requête sans accent sur un titre accentué
    const closing = filterQuickActions(actions, 'CLOTURER');
    expect(closing.map((a) => a.id)).toEqual(['month-closing']);

    // Requête par mot-clé anglais
    const pdf = filterQuickActions(actions, 'pdf');
    expect(pdf.map((a) => a.id)).toEqual(['export-pdf']);

    // Action indisponible (budget perso) jamais retournée
    const calc = filterQuickActions(actions, 'prorata');
    expect(calc).toHaveLength(0);
  });

  it('affiche les raccourcis à l’état vide et exécute une action en fermant la modale', () => {
    const actions = createSampleActions();
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="b-1"
        quickActions={actions}
        onClose={onClose}
        onSelectResult={vi.fn()}
      />
    );

    expect(screen.getByText('Actions rapides')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Exporter le bilan PDF/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(actions[1].onRun).toHaveBeenCalledTimes(1);
  });

  it('affiche les actions correspondantes lors de la saisie et supporte la navigation clavier (ArrowDown + Enter)', async () => {
    vi.spyOn(searchService, 'searchBudgetItems').mockResolvedValue({
      items: [],
      totalCount: 0,
      summary: { count: 0, totalAmount: 0, expensesTotal: 0, incomesTotal: 0 }
    });

    const actions = createSampleActions();
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="b-1"
        quickActions={actions}
        onClose={onClose}
        onSelectResult={vi.fn()}
      />
    );

    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'pdf' } });

    await waitFor(() => {
      expect(screen.getByText('Actions & Outils')).toBeInTheDocument();
      expect(screen.getByText('Exporter le bilan PDF')).toBeInTheDocument();
    });

    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(actions[1].onRun).toHaveBeenCalledTimes(1);
  });

  it('ferme la palette avec la touche Escape', () => {
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="b-1"
        quickActions={createSampleActions()}
        onClose={onClose}
        onSelectResult={vi.fn()}
      />
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
