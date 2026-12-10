import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SectionErrorBoundary } from '../components/ui/SectionErrorBoundary';

function CrashingWidget({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Chart render failure');
  }
  return <div>Widget analytique opérationnel</div>;
}

describe('SectionErrorBoundary (Error Boundaries granulaires)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('isole un widget en erreur sans bloquer les éléments voisins et récupère via « Réessayer »', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const onRetry = vi.fn();
    let shouldThrow = true;

    const { rerender } = render(
      <div>
        <SectionErrorBoundary variant="widget" sectionLabel="Tendances" onRetry={onRetry}>
          <CrashingWidget shouldThrow={shouldThrow} />
        </SectionErrorBoundary>
        <button type="button">Saisir une dépense</button>
      </div>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Tendances/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Saisir une dépense' })).toBeInTheDocument();

    shouldThrow = false;
    rerender(
      <div>
        <SectionErrorBoundary variant="widget" sectionLabel="Tendances" onRetry={onRetry}>
          <CrashingWidget shouldThrow={shouldThrow} />
        </SectionErrorBoundary>
        <button type="button">Saisir une dépense</button>
      </div>
    );

    fireEvent.click(screen.getByRole('button', { name: /Réessayer/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Widget analytique opérationnel')).toBeInTheDocument();
  });

  it('se réinitialise automatiquement lorsque resetKey change (changement d’onglet ou de période)', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const { rerender } = render(
      <SectionErrorBoundary variant="tab" resetKey="budget-2026-12">
        <CrashingWidget shouldThrow={true} />
      </SectionErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();

    rerender(
      <SectionErrorBoundary variant="tab" resetKey="enveloppes-2026-12">
        <CrashingWidget shouldThrow={false} />
      </SectionErrorBoundary>
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Widget analytique opérationnel')).toBeInTheDocument();
  });
});
