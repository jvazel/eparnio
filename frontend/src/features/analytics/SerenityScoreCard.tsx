import { ChevronRight, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTranslation } from '../../i18n';
import type { SerenityLevelKey, SerenityScoreAnalytics } from '../../types/budget.types';

export interface SerenityScoreCardProps {
  serenityScore: SerenityScoreAnalytics;
  onOpenDetail: () => void;
}

const LEVEL_STYLES: Record<
  SerenityLevelKey,
  { badgeCls: string; strokeColor: string }
> = {
  serein: {
    badgeCls:
      'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
    strokeColor: '#10B981'
  },
  solide: {
    badgeCls: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
    strokeColor: '#3B82F6'
  },
  en_construction: {
    badgeCls:
      'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
    strokeColor: '#7C3AED'
  },
  nouveau_depart: {
    badgeCls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
    strokeColor: '#F59E0B'
  }
};

/**
 * Carte compacte « Indice de Sérénité Budgétaire » (0–100) dans l'onglet Budget.
 * Affiche une jauge circulaire bienveillante, le delta mensuel et le conseil n°1.
 */
export function SerenityScoreCard({
  serenityScore,
  onOpenDetail
}: SerenityScoreCardProps) {
  const { t } = useTranslation('analyticsDomain');
  const isReady = serenityScore.status === 'ready' && serenityScore.score !== null;
  const score = serenityScore.score ?? 0;
  const style = serenityScore.level
    ? LEVEL_STYLES[serenityScore.level]
    : {
        badgeCls: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
        strokeColor: '#94A3B8'
      };

  const size = 76;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = isReady
    ? circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference
    : circumference;

  const firstTip = serenityScore.tips[0];

  return (
    <Card className="p-0 overflow-hidden">
      <button
        type="button"
        onClick={onOpenDetail}
        aria-label={t('serenityOpenDetailAria')}
        className="flex w-full items-center gap-3.5 p-4 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
      >
        {/* Mini jauge circulaire */}
        <div className="relative flex shrink-0 items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-slate-200 dark:text-slate-700"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={style.strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold leading-none tabular-nums text-slate-900 dark:text-slate-50">
              {isReady ? score : '—'}
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-slate-400">/100</span>
          </div>
        </div>

        {/* Détails & conseil n°1 */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {t('serenityTitle')}
            </h3>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${style.badgeCls}`}
            >
              {serenityScore.levelLabel}
            </span>
          </div>

          {isReady && serenityScore.deltaFromPreviousMonth !== null ? (
            <p className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {serenityScore.deltaFromPreviousMonth >= 0 ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              )}
              <span className="tabular-nums">
                {t('serenityDeltaVsLastMonth', {
                  sign: serenityScore.deltaFromPreviousMonth >= 0 ? '+' : '',
                  delta: serenityScore.deltaFromPreviousMonth
                })}
              </span>
            </p>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {serenityScore.levelDescription}
            </p>
          )}

          {firstTip ? (
            <p className="flex items-start gap-1 text-xs font-medium text-violet-700 dark:text-violet-300">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="line-clamp-2">{firstTip.message}</span>
            </p>
          ) : null}
        </div>

        <ChevronRight
          className="h-4 w-4 shrink-0 text-slate-400"
          aria-hidden="true"
        />
      </button>
    </Card>
  );
}
