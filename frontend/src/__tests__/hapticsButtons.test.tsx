import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { QuickAddButton } from '../components/layout/QuickAddButton';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';

const triggerHapticMock = vi.fn();

vi.mock('../utils/haptics', () => ({
  triggerHaptic: (...args: unknown[]) => triggerHapticMock(...args)
}));

describe('Retour haptique généralisé sur les boutons (Étape 123)', () => {
  beforeEach(() => {
    triggerHapticMock.mockClear();
  });

  it('déclenche le bon niveau haptique sur Button selon la variante et respecte haptic={false} / disabled', () => {
    render(
      <div>
        <Button variant="primary">Enregistrer</Button>
        <Button variant="secondary">Annuler</Button>
        <Button variant="danger">Supprimer</Button>
        <Button variant="primary" haptic={false}>
          Silencieux
        </Button>
        <Button variant="primary" disabled>
          Désactivé
        </Button>
      </div>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('medium');

    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');

    fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('warning');

    triggerHapticMock.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Silencieux' }));
    fireEvent.click(screen.getByRole('button', { name: 'Désactivé' }));
    expect(triggerHapticMock).not.toHaveBeenCalled();
  });

  it('déclenche un retour haptique sur le FAB QuickAddButton et ses actions', () => {
    const onAction = vi.fn();
    render(
      <QuickAddButton
        onClick={vi.fn()}
        ariaLabel="Ajouter"
        menuActions={[{ label: 'Nouvelle dépense', primary: true, onClick: onAction }]}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');

    fireEvent.click(screen.getByRole('menuitem', { name: /Nouvelle dépense/i }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('medium');
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('déclenche un retour haptique léger sur la fermeture de BottomSheet et les flèches de PeriodSelector', () => {
    const onClose = vi.fn();
    const onPrev = vi.fn();
    const onNext = vi.fn();

    render(
      <>
        <BottomSheet isOpen onClose={onClose} title="Test">
          <p>Contenu</p>
        </BottomSheet>
        <PeriodSelector label="Décembre 2026" onPrevious={onPrev} onNext={onNext} />
      </>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Fermer le tiroir' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /mois précédent/i }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');
    expect(onPrev).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /mois suivant/i }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
