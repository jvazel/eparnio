import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { type HapticPattern, triggerHaptic } from '../../utils/haptics';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'violet' | 'ghost' | 'danger';
  fullWidth?: boolean;
  haptic?: HapticPattern | false;
}

const DEFAULT_HAPTIC_BY_VARIANT: Record<NonNullable<ButtonProps['variant']>, HapticPattern> = {
  primary: 'medium',
  violet: 'medium',
  secondary: 'light',
  ghost: 'light',
  danger: 'warning'
};

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-eparnio-blue text-white hover:bg-blue-600 active:bg-blue-700 shadow-sm',
  secondary:
    'bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
  violet: 'bg-eparnio-violet text-white hover:bg-violet-700 active:bg-violet-800 shadow-sm',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
  danger:
    'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/60 dark:text-red-400 dark:hover:bg-red-900/60'
};

/**
 * Bouton tactile Mobile-First garantissant une zone de tap minimale de 44px
 * avec retour haptique sémantique intégré.
 */
export function Button({
  children,
  className = '',
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  haptic,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!disabled && haptic !== false) {
      triggerHaptic(haptic ?? DEFAULT_HAPTIC_BY_VARIANT[variant]);
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
