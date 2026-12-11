import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  getNextSplashTipIndex,
  getSplashTips,
  saveLastSplashTipIndex,
  SPLASH_CATEGORY_META,
  SPLASH_COPY
} from './splashTips';

const SHOW_DETAILS_DELAY_MS = 1500;
const WAKEUP_STATUS_DELAY_MS = 6000;
const TIP_ROTATION_INTERVAL_MS = 5500;

function EparnioLogoMark() {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      data-testid="eparnio-splash-logo"
      className="h-16 w-16 rounded-2xl shadow-lg shadow-eparnio-violet/20 dark:shadow-black/40"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="512"
          y2="512"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#1D7DFA" />
        </linearGradient>
      </defs>

      <rect width="512" height="512" rx="112" fill={`url(#${gradientId})`} />

      <g>
        <rect x="96" y="156" width="320" height="220" rx="36" fill="#FFFFFF" />
        <path
          d="M114 176L256 278L398 176"
          stroke="#CBD5E1"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className="animate-eparnio-splash-badge">
        <circle cx="384" cy="156" r="54" fill="#22C55E" stroke="#FFFFFF" strokeWidth="10" />
        <path
          d="M360 156L376 172L408 140"
          stroke="#FFFFFF"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function AuthSplashFallback() {
  const { language } = useTranslation();
  const tips = useMemo(() => getSplashTips(language), [language]);
  const copy = SPLASH_COPY[language];

  const [showDetails, setShowDetails] = useState(false);
  const [isWakingUp, setIsWakingUp] = useState(false);
  const [tipIndex, setTipIndex] = useState<number>(() => {
    const initial = getNextSplashTipIndex(tips.length);
    saveLastSplashTipIndex(initial);
    return initial;
  });

  useEffect(() => {
    const detailsTimer = window.setTimeout(() => {
      setShowDetails(true);
    }, SHOW_DETAILS_DELAY_MS);

    const wakeupTimer = window.setTimeout(() => {
      setIsWakingUp(true);
    }, WAKEUP_STATUS_DELAY_MS);

    return () => {
      window.clearTimeout(detailsTimer);
      window.clearTimeout(wakeupTimer);
    };
  }, []);

  const advanceTip = useCallback(() => {
    setTipIndex((prev) => {
      const next = (prev + 1) % tips.length;
      saveLastSplashTipIndex(next);
      return next;
    });
  }, [tips.length]);

  useEffect(() => {
    if (!showDetails) return undefined;
    const intervalId = window.setInterval(advanceTip, TIP_ROTATION_INTERVAL_MS);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [showDetails, advanceTip, tipIndex]);

  const currentTip = tips[tipIndex % tips.length];
  const categoryMeta = SPLASH_CATEGORY_META[currentTip.category];

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={copy.ariaLoading}
      className="flex min-h-dvh flex-col items-center justify-center bg-eparnio-bg px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-50"
    >
      <div className="flex w-full max-w-sm flex-col items-center">
        <EparnioLogoMark />

        <p className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Eparnio
        </p>

        <div
          aria-hidden="true"
          className="mt-3 h-1.5 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
        >
          <div className="animate-eparnio-splash-bar h-full w-1/2 rounded-full bg-gradient-to-r from-eparnio-violet to-eparnio-blue" />
        </div>

        {showDetails && (
          <div className="animate-eparnio-fade-in mt-5 flex w-full flex-col items-center">
            <p
              aria-live="polite"
              className="text-center text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              {isWakingUp ? copy.wakingUp : copy.connecting}
            </p>

            <button
              type="button"
              onClick={advanceTip}
              data-testid="splash-tip-card"
              className="mt-5 w-full rounded-2xl border border-slate-200/80 bg-white/90 p-4 text-left shadow-sm transition-colors hover:border-eparnio-violet/40 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-eparnio-violet/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryMeta.badgeClassName}`}
                >
                  <span aria-hidden="true">{categoryMeta.emoji}</span>
                  <span>{categoryMeta.label[language]}</span>
                </span>
                <span className="tabular-nums text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  {tipIndex + 1}/{tips.length}
                </span>
              </div>

              <p className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {currentTip.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {currentTip.body}
              </p>

              <p className="mt-3 text-[11px] font-medium text-eparnio-violet dark:text-violet-400">
                {copy.tapForNext}
              </p>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
