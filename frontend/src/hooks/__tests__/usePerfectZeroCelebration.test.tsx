import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as haptics from '../../utils/haptics';
import { usePerfectZeroCelebration } from '../usePerfectZeroCelebration';

describe('usePerfectZeroCelebration', () => {
  const triggerHapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});

  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    triggerHapticSpy.mockClear();
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }))
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('triggers haptic success and celebration once per period when reaching 0.00', () => {
    const { result, unmount } = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-2026-12',
        remainingToAllocate: 0,
        plannedIncome: 2500,
        isPeriodClosed: false,
        durationMs: 2000
      })
    );

    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
    expect(triggerHapticSpy).toHaveBeenCalledWith('success');
    expect(result.current.isCelebrating).toBe(true);
    expect(result.current.showConfetti).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.isCelebrating).toBe(false);
    expect(result.current.showConfetti).toBe(false);

    unmount();

    // Remounting for the same period should not celebrate again
    const second = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-2026-12',
        remainingToAllocate: 0,
        plannedIncome: 2500,
        isPeriodClosed: false
      })
    );

    expect(triggerHapticSpy).toHaveBeenCalledTimes(1);
    expect(second.result.current.isCelebrating).toBe(false);
  });

  it('does not trigger when plannedIncome is 0 or period is closed', () => {
    const empty = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-empty',
        remainingToAllocate: 0,
        plannedIncome: 0,
        isPeriodClosed: false
      })
    );
    expect(empty.result.current.isCelebrating).toBe(false);

    const closed = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-closed',
        remainingToAllocate: 0,
        plannedIncome: 2000,
        isPeriodClosed: true
      })
    );
    expect(closed.result.current.isCelebrating).toBe(false);
    expect(triggerHapticSpy).not.toHaveBeenCalled();
  });

  it('disables confetti when prefers-reduced-motion is active', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }))
    });

    const { result } = renderHook(() =>
      usePerfectZeroCelebration({
        periodId: 'period-reduced',
        remainingToAllocate: 0,
        plannedIncome: 1800
      })
    );

    expect(triggerHapticSpy).toHaveBeenCalledWith('success');
    expect(result.current.isCelebrating).toBe(true);
    expect(result.current.showConfetti).toBe(false);
  });
});
