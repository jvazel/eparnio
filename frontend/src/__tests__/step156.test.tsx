import { QueryClient } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  BudgetActionsProvider,
  useBudgetActionsContext,
  useOptionalBudgetActionsContext,
  type BudgetActionsContextValue
} from '../contexts/BudgetActionsContext';
import {
  attachQueryCachePersister,
  clearPersistedQueryCache,
  hydrateQueryCache
} from '../lib/queryCachePersister';

describe('Étape 156 — Tests unitaires Frontend (queryCachePersister & BudgetActionsContext)', () => {
  describe('queryCachePersister', () => {
    it('reste sans effet (no-op sécurisé) lorsque IndexedDB n’est pas disponible', async () => {
      const queryClient = new QueryClient();
      await expect(hydrateQueryCache(queryClient)).resolves.toBeUndefined();
      await expect(clearPersistedQueryCache()).resolves.toBeUndefined();
      const unsubscribe = attachQueryCachePersister(queryClient);
      expect(typeof unsubscribe).toBe('function');
      unsubscribe();
    });
  });

  describe('BudgetActionsContext', () => {
    function OptionalConsumer() {
      const ctx = useOptionalBudgetActionsContext();
      return <span data-testid="optional-ctx">{ctx ? 'present' : 'absent'}</span>;
    }

    function RequiredConsumer() {
      const ctx = useBudgetActionsContext();
      return (
        <button type="button" onClick={() => ctx.showToastMessage('ok')}>
          trigger
        </button>
      );
    }

    it('retourne null avec useOptionalBudgetActionsContext hors provider', () => {
      render(<OptionalConsumer />);
      expect(screen.getByTestId('optional-ctx').textContent).toBe('absent');
    });

    it('fournit les actions via BudgetActionsProvider', () => {
      const showToastMessage = vi.fn();
      const mockValue = {
        actions: {} as BudgetActionsContextValue['actions'],
        mutations: {} as BudgetActionsContextValue['mutations'],
        modals: {} as BudgetActionsContextValue['modals'],
        exportHandlers: {} as BudgetActionsContextValue['exportHandlers'],
        showToastMessage,
        onCoverOverspend: vi.fn()
      } satisfies BudgetActionsContextValue;

      render(
        <BudgetActionsProvider value={mockValue}>
          <OptionalConsumer />
          <RequiredConsumer />
        </BudgetActionsProvider>
      );

      expect(screen.getByTestId('optional-ctx').textContent).toBe('present');
      screen.getByRole('button', { name: 'trigger' }).click();
      expect(showToastMessage).toHaveBeenCalledWith('ok');
    });
  });
});
