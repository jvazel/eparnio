import { type CSSProperties, type TouchEvent, useRef } from 'react';
import { EPARNIO_COLORS } from '../../styles/designTokens';
import { useTranslation } from '../../i18n';
import type { EnvelopeItem } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';
import { triggerHaptic } from '../../utils/haptics';

const LONG_PRESS_DELAY_MS = 450;

export interface PastelTheme {
  background: string;
  darkBackground: string;
  darkBorder: string;
  ring: string;
}

const PASTEL_THEME_MAP: Record<string, PastelTheme> = {
  '#16A34A': {
    background: '#CBEAD6',
    darkBackground: '#132A22',
    darkBorder: 'rgba(52, 211, 153, 0.22)',
    ring: '#16A34A'
  },
  '#34D399': {
    background: '#CBEAD6',
    darkBackground: '#132A22',
    darkBorder: 'rgba(52, 211, 153, 0.22)',
    ring: '#15803D'
  },
  '#6EE7B7': {
    background: '#CBEAD6',
    darkBackground: '#132A22',
    darkBorder: 'rgba(52, 211, 153, 0.22)',
    ring: '#16A34A'
  },
  '#38BDF8': {
    background: '#D6F0F3',
    darkBackground: '#0F2733',
    darkBorder: 'rgba(56, 189, 248, 0.24)',
    ring: '#0EA5E9'
  },
  '#075985': {
    background: '#D6F0F3',
    darkBackground: '#0F2733',
    darkBorder: 'rgba(56, 189, 248, 0.24)',
    ring: '#0284C7'
  },
  '#F472B6': {
    background: '#F8D4E6',
    darkBackground: '#2F1927',
    darkBorder: 'rgba(244, 114, 182, 0.24)',
    ring: '#EC4899'
  },
  '#F87171': {
    background: '#F8D4E6',
    darkBackground: '#2F1927',
    darkBorder: 'rgba(244, 114, 182, 0.24)',
    ring: '#EC4899'
  },
  '#FCE96A': {
    background: '#FEF0C7',
    darkBackground: '#2E2412',
    darkBorder: 'rgba(245, 158, 11, 0.25)',
    ring: '#F59E0B'
  },
  '#FB923C': {
    background: '#FEF0C7',
    darkBackground: '#2E2412',
    darkBorder: 'rgba(245, 158, 11, 0.25)',
    ring: '#F59E0B'
  },
  '#4F46E5': {
    background: '#EDE9FE',
    darkBackground: '#221B3A',
    darkBorder: 'rgba(139, 92, 246, 0.26)',
    ring: '#7C3AED'
  },
  '#E879F9': {
    background: '#EDE9FE',
    darkBackground: '#221B3A',
    darkBorder: 'rgba(139, 92, 246, 0.26)',
    ring: '#7C3AED'
  }
};

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return {
    h,
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * Associe une couleur d'enveloppe à son thème pastel Finzee (Menthe, Glacier, Rose, Vanille, Lavande),
 * avec variante nocturne apaisée pour le mode sombre.
 * Pour les couleurs hexadécimales personnalisées hors palette, normalise la saturation et la
 * luminosité en HSL afin de garantir un contraste lisible en modes clair et sombre.
 */
export function resolvePastelTheme(color: string): PastelTheme {
  const normalized = color.trim().toUpperCase();
  if (PASTEL_THEME_MAP[normalized]) {
    return PASTEL_THEME_MAP[normalized];
  }
  if (/^#[0-9A-F]{6}$/.test(normalized)) {
    const { h, s } = hexToHsl(normalized);
    const isNeutral = s < 8;
    const bgS = isNeutral ? 10 : Math.min(55, Math.max(35, s));
    const darkS = isNeutral ? 10 : Math.min(45, Math.max(30, s));
    const ringS = isNeutral ? 12 : Math.min(75, Math.max(55, s));
    return {
      background: `hsl(${h}, ${bgS}%, 90%)`,
      darkBackground: `hsl(${h}, ${darkS}%, 15%)`,
      darkBorder: `hsla(${h}, ${Math.min(60, Math.max(20, ringS))}%, 60%, 0.25)`,
      ring: `hsl(${h}, ${ringS}%, 45%)`
    };
  }
  return {
    background: '#D6F0F3',
    darkBackground: '#0F2733',
    darkBorder: 'rgba(56, 189, 248, 0.24)',
    ring: '#0EA5E9'
  };
}

export interface PastelEnvelopeCardProps {
  envelope: EnvelopeItem;
  onSelect: (envelope: EnvelopeItem) => void;
  onQuickAddExpense?: (envelope: EnvelopeItem) => void;
  onCoverOverspend?: (envelope: EnvelopeItem) => void;
}

/**
 * Tuile pastel 2 colonnes d'une enveloppe variable (calibrée sur Finzee)
 * avec mini anneau de progression SVG autour de l'emoji et lignes Montant / Restant.
 */
export function PastelEnvelopeCard({
  envelope,
  onSelect,
  onQuickAddExpense,
  onCoverOverspend
}: PastelEnvelopeCardProps) {
  const { t } = useTranslation('envelopes');
  const longPressTimerRef = useRef<number | null>(null);
  const longPressTriggeredRef = useRef(false);
  const touchStartPosRef = useRef<{ x: number; y: number } | null>(null);

  const clearLongPress = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    touchStartPosRef.current = null;
  };

  const handleTouchStart = (event: TouchEvent<HTMLButtonElement>) => {
    if (!onQuickAddExpense || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touch) return;
    longPressTriggeredRef.current = false;
    touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      longPressTimerRef.current = null;
      triggerHaptic('medium');
      onQuickAddExpense(envelope);
    }, LONG_PRESS_DELAY_MS);
  };

  const handleTouchMove = (event: TouchEvent<HTMLButtonElement>) => {
    const start = touchStartPosRef.current;
    const touch = event.touches[0];
    if (!start || !touch) return;
    if (Math.hypot(touch.clientX - start.x, touch.clientY - start.y) > 10) {
      clearLongPress();
    }
  };

  const handleCardClick = () => {
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false;
      return;
    }
    onSelect(envelope);
  };
  const theme = resolvePastelTheme(envelope.color);
  const rollover = envelope.rolloverAmount ?? 0;
  const available = Math.round((envelope.allocatedAmount + rollover) * 100) / 100;
  const remaining = Math.round((available - envelope.spentOrPaidAmount) * 100) / 100;

  const usageRatio =
    available > 0
      ? envelope.spentOrPaidAmount / available
      : envelope.spentOrPaidAmount > 0
        ? 1
        : 0;

  const clampedProgress = Math.min(1, Math.max(0, usageRatio));
  const isOverBudget = remaining < 0;
  const isWarning = !isOverBudget && usageRatio >= 0.7;
  const isAlert = isOverBudget || usageRatio >= 0.95;

  const ringStrokeColor = isAlert
    ? EPARNIO_COLORS.danger
    : isWarning
      ? EPARNIO_COLORS.warning
      : theme.ring;

  const ringSize = 44;
  const strokeWidth = 4;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedProgress);

  return (
    <div
      style={
        {
          '--eparnio-pastel-bg': theme.background,
          '--eparnio-pastel-dark-bg': theme.darkBackground,
          '--eparnio-pastel-dark-border': theme.darkBorder
        } as CSSProperties
      }
      className="relative flex min-h-11 w-full flex-col justify-between gap-2.5 rounded-2xl border border-transparent [background-color:var(--eparnio-pastel-bg)] p-3.5 text-left shadow-card transition-transform dark:[background-color:var(--eparnio-pastel-dark-bg)] dark:[border-color:var(--eparnio-pastel-dark-border)]"
    >
      <button
        type="button"
        onClick={handleCardClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={clearLongPress}
        onTouchCancel={clearLongPress}
        aria-label={t('openEnvelopeAria', { name: envelope.name })}
        className="flex w-full flex-col justify-between gap-3 text-left active:scale-[0.98]"
      >
      <div className="flex items-center gap-2.5">
        <div
          className="relative flex shrink-0 items-center justify-center"
          style={{ width: ringSize, height: ringSize }}
          aria-hidden="true"
        >
          <svg
            width={ringSize}
            height={ringSize}
            viewBox={`0 0 ${ringSize} ${ringSize}`}
            className="-rotate-90"
          >
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.75)"
              className="dark:opacity-25"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke={ringStrokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg shadow-sm dark:bg-slate-900/90">
            {envelope.icon}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-sm font-bold leading-tight text-slate-900 dark:text-slate-100">
            {envelope.name}
          </p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1">
            <span
              className={`inline-block rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                isOverBudget
                  ? 'bg-red-500/15 text-red-700 dark:bg-red-500/25 dark:text-red-300'
                  : usageRatio >= 0.85
                    ? 'bg-amber-500/20 text-amber-800 dark:bg-amber-500/25 dark:text-amber-300'
                    : 'bg-white/65 text-slate-700 dark:bg-slate-900/45 dark:text-slate-200'
              }`}
            >
              {Math.round(usageRatio * 100)} %
            </span>
            {isOverBudget ? (
              <span className="inline-block rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-500/25 dark:text-red-300">
                {t('overBudgetBadge')}
              </span>
            ) : available > 0 && Math.round(usageRatio * 100) >= 100 ? (
              <span className="inline-block rounded-full bg-slate-500/20 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-500/30 dark:text-slate-200">
                {t('emptyBadge')}
              </span>
            ) : usageRatio >= 0.95 && available > 0 ? (
              <span className="inline-block rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-500/25 dark:text-amber-300">
                {t('almostEmptyBadge')}
              </span>
            ) : null}
          </div>
          {rollover !== 0 ? (
            <span
              className={`mt-0.5 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                rollover > 0
                  ? 'bg-emerald-500/15 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-300'
                  : 'bg-red-500/15 text-red-700 dark:bg-red-500/25 dark:text-red-300'
              }`}
            >
              {t('rolloverAmount', {
                sign: rollover > 0 ? '+' : '',
                amount: formatCurrency(rollover)
              })}
            </span>
          ) : null}
        </div>
      </div>

      <div className="space-y-1 text-xs">
        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-eparnio-info" aria-hidden="true" />
          <span className="truncate">{t('amount')} :</span>
          <span className="ml-auto font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {formatCurrency(envelope.allocatedAmount)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-eparnio-danger" aria-hidden="true" />
          <span className="truncate">{t('remaining')} :</span>
          <span
            className={`ml-auto font-bold tabular-nums ${
              isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            {formatCurrency(remaining)}
          </span>
        </div>
      </div>
      </button>

      {isOverBudget && onCoverOverspend && (
        <button
          type="button"
          onClick={() => onCoverOverspend(envelope)}
          className="w-full rounded-xl bg-rose-600 px-2.5 py-1.5 text-center text-[11px] font-bold text-white shadow-xs transition active:scale-95"
        >
          {t('coverOverspendCta')}
        </button>
      )}
    </div>
  );
}
