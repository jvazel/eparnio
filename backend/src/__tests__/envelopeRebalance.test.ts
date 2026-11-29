import { describe, expect, it } from 'vitest';
import { validateTransferAmounts } from '../services/envelopeRebalance.service';

describe('envelopeRebalance.service — validateTransferAmounts (Étape 79)', () => {
  it('normalise et arrondit correctement un transfert valide mono- ou multi-sources', () => {
    const result = validateTransferAmounts('target-1', [
      { sourceEnvelopeId: 'src-1', amount: 12.345 },
      { sourceEnvelopeId: 'src-2', amount: 8.65 }
    ]);

    expect(result).toEqual([
      { sourceEnvelopeId: 'src-1', amount: 12.35 },
      { sourceEnvelopeId: 'src-2', amount: 8.65 }
    ]);
  });

  it('rejette un tableau de transferts vide', () => {
    expect(() => validateTransferAmounts('target-1', [])).toThrow(
      'Au moins une enveloppe source est requise'
    );
  });

  it('rejette un transfert où source === cible', () => {
    expect(() =>
      validateTransferAmounts('target-1', [{ sourceEnvelopeId: 'target-1', amount: 10 }])
    ).toThrow('différentes');
  });

  it('rejette les enveloppes sources en doublon', () => {
    expect(() =>
      validateTransferAmounts('target-1', [
        { sourceEnvelopeId: 'src-1', amount: 10 },
        { sourceEnvelopeId: 'src-1', amount: 5 }
      ])
    ).toThrow('une seule fois');
  });

  it('rejette un montant nul ou négatif', () => {
    expect(() =>
      validateTransferAmounts('target-1', [{ sourceEnvelopeId: 'src-1', amount: 0 }])
    ).toThrow('strictement positif');
    expect(() =>
      validateTransferAmounts('target-1', [{ sourceEnvelopeId: 'src-1', amount: -15 }])
    ).toThrow('strictement positif');
  });
});
