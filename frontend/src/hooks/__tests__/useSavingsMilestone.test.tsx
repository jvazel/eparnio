import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as haptics from '../../utils/haptics';
import { useSavingsMilestone } from '../useSavingsMilestone';

describe('useSavingsMilestone', () => {
  const triggerHapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});

  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    triggerHapticSpy.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('does not trigger on initial mount even if already above 50%', () => {
    const { result } = renderHook(() =>
      useSavingsMilestone({
        goalId: 'goal-1',
        currentAmount: 600,
        targetAmount: 1000
      })
    );

    expect(result.current).toBeNull();
    expect(triggerHapticSpy).not.toHaveBeenCalled();
  });

  it('triggers 25%, 50% and 75% milestones on upward progress and auto-dismisses', () => {
    const { result, rerender } = renderHook(
      ({ currentAmount }: { currentAmount: number }) =>
        useSavingsMilestone({
          goalId: 'goal-2',
          currentAmount,
          targetAmount: 1000,
          durationMs: 3000
        }),
      { initialProps: { currentAmount: 100 } }
    );

    expect(result.current).toBeNull();

    // Cross 25%
    rerender({ currentAmount: 260 });
    expect(result.current).toBe(25);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
    expect(triggerHapticSpy).toHaveBeenLastCalledWith('success');

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(result.current).toBeNull();

    // Cross 50%
    rerender({ currentAmount: 500 });
    expect(result.current).toBe(50);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(2);

    // Cross 75%
    rerender({ currentAmount: 780 });
    expect(result.current).toBe(75);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(3);

    // Reaching 100% does not trigger an intermediate milestone (handled separately)
    rerender({ currentAmount: 1000 });
    expect(triggerHapticSpy).toHaveBeenCalledTimes(3);
  });

  it('does not re-trigger an already celebrated milestone after withdrawal', () => {
    const { result, rerender } = renderHook(
      ({ currentAmount }: { currentAmount: number }) =>
        useSavingsMilestone({
          goalId: 'goal-3',
          currentAmount,
          targetAmount: 1000,
          durationMs: 2000
        }),
      { initialProps: { currentAmount: 200 } }
    );

    rerender({ currentAmount: 300 });
    expect(result.current).toBe(25);
    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current).toBeNull();

    // Withdraw below 25%, then re-cross 25%
    rerender({ currentAmount: 200 });
    rerender({ currentAmount: 300 });
    expect(result.current).toBeNull();
    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
  });
});
