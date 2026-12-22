import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OfflineBanner } from '../components/pwa/OfflineBanner';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import {
  clearOfflineQueue,
  enqueueOfflineAction,
  getOfflineQueue
} from '../utils/offlineQueue';

describe('Étape 15 & 157 — Mode Hors-Ligne, File résiliente & Conflits (PWA)', () => {
  beforeEach(() => {
    clearOfflineQueue();
    useAuthStore.setState({
      token: null,
      user: null,
      isAuthenticated: false,
      lastRecoveryKey: null
    });
    vi.restoreAllMocks();
    Object.defineProperty(window.navigator, 'onLine', {
      value: true,
      configurable: true
    });
  });

  it('ne rend rien quand on est en ligne et sans action en attente', () => {
    const queryClient = new QueryClient();
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('affiche le bandeau hors-ligne et synchronise la file avec X-Idempotency-Key au retour du réseau', async () => {
    const requestSpy = vi.spyOn(apiClient, 'request').mockResolvedValue({ data: {} });
    const action = enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      payload: { label: 'Pain', amount: 2.5 },
      label: 'Dépense Pain — 2,50 €'
    });

    Object.defineProperty(window.navigator, 'onLine', {
      value: false,
      configurable: true
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    act(() => {
      window.dispatchEvent(new Event('offline'));
    });

    expect(screen.getByText(/Mode hors-ligne — 1 action\(s\) en attente/i)).toBeInTheDocument();

    Object.defineProperty(window.navigator, 'onLine', {
      value: true,
      configurable: true
    });

    act(() => {
      window.dispatchEvent(new Event('online'));
    });

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledWith({
        method: 'POST',
        url: '/periods/p-1/transactions',
        data: { label: 'Pain', amount: 2.5 },
        headers: { 'X-Idempotency-Key': action.id }
      });
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });

  it('permet de déclencher la synchronisation manuellement via le bouton Synchroniser', async () => {
    const requestSpy = vi.spyOn(apiClient, 'request').mockResolvedValue({ data: {} });
    enqueueOfflineAction({
      method: 'PATCH',
      url: '/periods/p-1/envelopes/e-1',
      payload: { isPaid: true }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /synchroniser/i }));

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledTimes(1);
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });

  it('isole la file par userId et la purge lors de clearSession', () => {
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      userId: 'user-a',
      label: 'Action A'
    });
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-2/transactions',
      userId: 'user-b',
      label: 'Action B'
    });

    expect(getOfflineQueue('user-a')).toHaveLength(1);
    expect(getOfflineQueue('user-a')[0].label).toBe('Action A');
    expect(getOfflineQueue('user-b')).toHaveLength(1);

    useAuthStore.getState().clearSession();
    expect(getOfflineQueue()).toHaveLength(0);
  });

  it('ne bloque pas la file sur un conflit 423/409 (pas de head-of-line blocking) et permet de gérer le conflit dans le tiroir', async () => {
    const requestSpy = vi
      .spyOn(apiClient, 'request')
      .mockRejectedValueOnce({
        response: { status: 423, data: { message: 'Période clôturée' } }
      })
      .mockResolvedValueOnce({ data: {} });

    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-closed/transactions',
      payload: { label: 'Dépense bloquée', amount: 15 },
      label: 'Dépense bloquée — 15,00 €'
    });
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-open/transactions',
      payload: { label: 'Dépense valide', amount: 8 },
      label: 'Dépense valide — 8,00 €'
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /synchroniser/i }));

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledTimes(2);
      const remaining = getOfflineQueue();
      expect(remaining).toHaveLength(1);
      expect(remaining[0].status).toBe('conflict');
      expect(remaining[0].httpStatus).toBe(423);
      expect(remaining[0].lastError).toBe('Période clôturée');
    });

    expect(screen.getByText(/1 conflit\(s\) de synchronisation/i)).toBeInTheDocument();

    // Ouvrir le tiroir OfflineQueueSheet et supprimer le conflit
    fireEvent.click(screen.getByRole('button', { name: /voir le détail de la file/i }));
    expect(screen.getByText('Dépense bloquée — 15,00 €')).toBeInTheDocument();
    expect(screen.getByText('Période clôturée')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /supprimer/i }));
    fireEvent.click(screen.getByRole('button', { name: /confirmer \?/i }));
    await waitFor(() => {
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });

  it('déclenche automatiquement la synchronisation lorsque le token JWT est restauré après un démarrage à froid', async () => {
    const requestSpy = vi.spyOn(apiClient, 'request').mockResolvedValue({ data: {} });
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      userId: 'u-1',
      payload: { label: 'Café', amount: 3 }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    expect(requestSpy).not.toHaveBeenCalled();

    act(() => {
      useAuthStore.setState({
        token: 'restored-jwt-token',
        isAuthenticated: true,
        user: {
          id: 'u-1',
          email: 'test@eparnio.fr',
          displayName: 'Test',
          avatarEmoji: '🧑',
          hasCompletedOnboarding: true,
          preferences: {
            currency: 'EUR',
            budgetStartDay: 1,
            theme: 'light'
          }
        }
      });
    });

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledTimes(1);
      expect(getOfflineQueue('u-1')).toHaveLength(0);
    });
  });

  it('empêche les exécutions concurrentes via le verrou anti-doublon', async () => {
    let resolveFirst!: (value: unknown) => void;
    const pendingPromise = new Promise((resolve) => {
      resolveFirst = resolve;
    });
    const requestSpy = vi.spyOn(apiClient, 'request').mockReturnValue(pendingPromise as never);

    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      payload: { label: 'Unique', amount: 12 }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    act(() => {
      window.dispatchEvent(new Event('online'));
      window.dispatchEvent(new Event('online'));
    });

    expect(requestSpy).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveFirst({ data: {} });
      await pendingPromise;
    });

    await waitFor(() => {
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });
});
