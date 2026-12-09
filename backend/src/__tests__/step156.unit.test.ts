import { describe, expect, it } from 'vitest';
import { normalizeTags } from '../controllers/transaction.controller';
import { invalidateTokenVersionCache } from '../middlewares/auth.middleware';
import { withOptionalTransaction } from '../utils/dbTransaction';

describe('Étape 156 — Tests unitaires Backend (normalizeTags, cache tokenVersion, withOptionalTransaction)', () => {
  describe('normalizeTags', () => {
    it('normalise la casse, retire les # initiaux, remplace les espaces par des tirets et déduplique', () => {
      const result = normalizeTags([
        '  #Vacances Été  ',
        'vacances   été',
        '##Courses Bio',
        '',
        '   ',
        'Resto'
      ]);
      expect(result).toEqual(['vacances-été', 'courses-bio', 'resto']);
    });

    it('limite la liste à 5 tags maximum', () => {
      const result = normalizeTags(['t1', 't2', 't3', 't4', 't5', 't6', 't7']);
      expect(result).toHaveLength(5);
      expect(result).toEqual(['t1', 't2', 't3', 't4', 't5']);
    });
  });

  describe('invalidateTokenVersionCache', () => {
    it('invalide un utilisateur ou tout le cache sans erreur', () => {
      expect(() => invalidateTokenVersionCache('507f1f77bcf86cd799439011')).not.toThrow();
      expect(() => invalidateTokenVersionCache()).not.toThrow();
    });
  });

  describe('withOptionalTransaction', () => {
    it('exécute la fonction de travail sans session lorsque MongoDB n’est pas connecté', async () => {
      let receivedSession: unknown = 'not-called';
      const value = await withOptionalTransaction(async (session) => {
        receivedSession = session;
        return 42;
      });
      expect(value).toBe(42);
      expect(receivedSession).toBeUndefined();
    });
  });
});
