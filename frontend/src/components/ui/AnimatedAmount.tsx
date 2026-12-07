import { useEffect, useRef, useState } from 'react';
import { formatCurrency } from '../../utils/format';

export interface AnimatedAmountProps {
  value: number;
  durationMs?: number;
  formatter?: (val: number) => string;
  className?: string;
  sensitive?: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Affiche un montant monétaire avec interpolation douce lors des changements de valeur.
 * Respecte `tabular-nums`, le mode discret (`data-sensitive-amount`) et `prefers-reduced-motion`.
 */
export function AnimatedAmount({
  value,
  durationMs = 280,
  formatter = formatCurrency,
  className = '',
  sensitive = true
}: AnimatedAmountProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValueRef = useRef(value);

  useEffect(() => {
    const startValue = previousValueRef.current;
    const endValue = value;

    if (
      Math.abs(endValue - startValue) < 0.005 ||
      prefersReducedMotion() ||
      durationMs <= 0 ||
      import.meta.env.MODE === 'test'
    ) {
      previousValueRef.current = endValue;
      setDisplayValue(endValue);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * eased;

      if (progress < 1) {
        setDisplayValue(current);
        frameId = window.requestAnimationFrame(tick);
      } else {
        previousValueRef.current = endValue;
        setDisplayValue(endValue);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      previousValueRef.current = endValue;
    };
  }, [value, durationMs]);

  return (
    <span
      data-sensitive-amount={sensitive ? 'true' : undefined}
      className={`tabular-nums ${className}`.trim()}
    >
      {formatter(displayValue)}
    </span>
  );
}
