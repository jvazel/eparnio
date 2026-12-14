import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  ExpenseLabelSection,
  type ExpenseLabelSectionProps
} from '../features/transactions/add-expense/ExpenseLabelSection';

function buildProps(overrides: Partial<ExpenseLabelSectionProps> = {}): ExpenseLabelSectionProps {
  return {
    isSheetOpen: true,
    initialCaptureMode: null,
    label: '',
    onChangeLabel: vi.fn(),
    onFocusLabel: vi.fn(),
    isEditing: false,
    isRefund: false,
    isSubmitting: false,
    receiptScanner: {
      isScanning: false,
      progress: 0,
      error: null,
      lastResult: null,
      cancelScan: vi.fn()
    },
    onReceiptFileChange: vi.fn(),
    onSelectCandidateAmount: vi.fn(),
    speech: {
      isSupported: true,
      isListening: false,
      error: null,
      startListening: vi.fn(),
      stopListening: vi.fn()
    },
    suggestions: [],
    onSelectSuggestion: vi.fn(),
    ...overrides
  };
}

describe('ExpenseLabelSection — initialCaptureMode (Étape 174)', () => {
  it('déclenche startListening une seule fois à l’ouverture en mode voice et réarme après fermeture', () => {
    const startListening = vi.fn();
    const baseProps = buildProps({
      initialCaptureMode: 'voice',
      speech: {
        isSupported: true,
        isListening: false,
        error: null,
        startListening,
        stopListening: vi.fn()
      }
    });

    const { rerender } = render(<ExpenseLabelSection {...baseProps} />);
    expect(startListening).toHaveBeenCalledTimes(1);

    // Un re-rendu tant que le tiroir reste ouvert ne relance pas la dictée
    rerender(<ExpenseLabelSection {...baseProps} label="Courses" />);
    expect(startListening).toHaveBeenCalledTimes(1);

    // Fermeture puis réouverture : le déclenchement est réarmé
    rerender(<ExpenseLabelSection {...baseProps} isSheetOpen={false} />);
    rerender(<ExpenseLabelSection {...baseProps} isSheetOpen={true} />);
    expect(startListening).toHaveBeenCalledTimes(2);
  });

  it('affiche un message discret si la dictée vocale n’est pas supportée en mode voice', () => {
    const props = buildProps({
      initialCaptureMode: 'voice',
      speech: {
        isSupported: false,
        isListening: false,
        error: null,
        startListening: vi.fn(),
        stopListening: vi.fn()
      }
    });

    render(<ExpenseLabelSection {...props} />);
    expect(screen.getByRole('status')).toHaveTextContent(
      'La dictée vocale n’est pas disponible sur ce navigateur.'
    );
  });

  it('déclenche le sélecteur de fichier OCR une seule fois à l’ouverture en mode scan', () => {
    const clickSpy = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => {});
    const props = buildProps({ initialCaptureMode: 'scan' });

    const { rerender } = render(<ExpenseLabelSection {...props} />);
    expect(clickSpy).toHaveBeenCalledTimes(1);

    rerender(<ExpenseLabelSection {...props} label="Boulangerie" />);
    expect(clickSpy).toHaveBeenCalledTimes(1);

    clickSpy.mockRestore();
  });
});
