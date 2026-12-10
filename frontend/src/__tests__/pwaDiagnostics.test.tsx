import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PwaDiagnosticsSheet } from '../components/pwa/PwaDiagnosticsSheet';
import {
  buildAnonymizedDiagnosticReport,
  collectPwaDiagnostics,
  formatBytes,
  LAST_SYNC_STORAGE_KEY,
  recordLastSyncTimestamp,
  refreshAppCacheSafely
} from '../utils/pwaDiagnostics';

describe('Diagnostics & Stockage PWA (pwaDiagnostics)', () => {
  afterEach(() => {
    window.localStorage.removeItem(LAST_SYNC_STORAGE_KEY);
    vi.restoreAllMocks();
  });

  it('formate correctement les tailles en octets, Ko, Mo et Go', () => {
    expect(formatBytes(null)).toBe('—');
    expect(formatBytes(512)).toBe('512 o');
    expect(formatBytes(2048)).toBe('2,0 Ko');
    expect(formatBytes(4.5 * 1024 * 1024)).toBe('4,5 Mo');
    expect(formatBytes(2.25 * 1024 * 1024 * 1024)).toBe('2,25 Go');
  });

  it('collecte les diagnostics de stockage, SW et dernière synchro et génère un rapport anonymisé', async () => {
    recordLastSyncTimestamp('2026-12-10T12:30:00.000Z');
    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: {
        estimate: vi.fn().mockResolvedValue({
          usage: 5 * 1024 * 1024,
          quota: 100 * 1024 * 1024,
          usageDetails: { indexedDB: 3 * 1024 * 1024, caches: 2 * 1024 * 1024 }
        }),
        persisted: vi.fn().mockResolvedValue(true)
      }
    });

    const snapshot = await collectPwaDiagnostics({
      isOnline: true,
      pendingCount: 2,
      conflictCount: 0
    });

    expect(snapshot.storage.supported).toBe(true);
    expect(snapshot.storage.percentUsed).toBe(5);
    expect(snapshot.storage.indexedDbBytes).toBe(3 * 1024 * 1024);
    expect(snapshot.storage.persisted).toBe(true);
    expect(snapshot.lastSyncedAt).toBe('2026-12-10T12:30:00.000Z');
    expect(snapshot.pendingCount).toBe(2);

    const report = JSON.parse(buildAnonymizedDiagnosticReport(snapshot));
    expect(report.app).toBe('Eparnio');
    expect(report.offlineQueue.pendingCount).toBe(2);
  });

  it('vide uniquement Cache Storage et le cache mémoire sans toucher à localStorage', async () => {
    window.localStorage.setItem('eparnio_keep_me', 'ok');
    const deleteSpy = vi.fn().mockResolvedValue(true);
    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: {
        keys: vi.fn().mockResolvedValue(['workbox-precache-v2', 'runtime-cache']),
        delete: deleteSpy
      }
    });
    const clearQueryCache = vi.fn();

    const deleted = await refreshAppCacheSafely(clearQueryCache);

    expect(deleted).toBe(2);
    expect(deleteSpy).toHaveBeenCalledTimes(2);
    expect(clearQueryCache).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem('eparnio_keep_me')).toBe('ok');
    window.localStorage.removeItem('eparnio_keep_me');
  });

  it('affiche PwaDiagnosticsSheet et permet de rafraîchir le cache applicatif', async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();
    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: {
        keys: vi.fn().mockResolvedValue(['assets-v1']),
        delete: vi.fn().mockResolvedValue(true)
      }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <PwaDiagnosticsSheet isOpen onClose={() => {}} />
      </QueryClientProvider>
    );

    expect(screen.getByText('Diagnostics & Stockage')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/Service Worker & PWA/i)).toBeInTheDocument();
    });

    await user.click(
      screen.getByRole('button', { name: /Rafraîchir le cache applicatif/i })
    );

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Vos données sont intactes/i);
    });
  });
});
