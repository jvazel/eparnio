export interface MilestoneProgressBarProps {
  value: number;
  max: number;
  color?: string;
  label?: string;
  className?: string;
  segments?: readonly number[];
}

const DEFAULT_SEGMENTS = [25, 50, 75, 100] as const;

export interface NextMilestoneInfo {
  percent: number;
  remainingAmount: number;
}

/**
 * Calcule le prochain palier à franchir (25 / 50 / 75 / 100 %) et le montant restant.
 * Retourne null si l'objectif est invalide (max <= 0) ou déjà atteint (>= 100 %).
 */
export function getNextMilestone(
  value: number,
  max: number,
  segments: readonly number[] = DEFAULT_SEGMENTS
): NextMilestoneInfo | null {
  if (max <= 0 || value >= max) {
    return null;
  }

  const safeValue = Math.max(0, value);
  const currentPercent = (safeValue / max) * 100;

  for (const milestone of segments) {
    if (currentPercent < milestone) {
      const targetAtMilestone = (max * milestone) / 100;
      const remainingAmount = Math.max(0, Math.round((targetAtMilestone - safeValue) * 100) / 100);
      if (remainingAmount > 0) {
        return { percent: milestone, remainingAmount };
      }
    }
  }

  return null;
}

/**
 * Barre de progression segmentée en 4 paliers (25 %, 50 %, 75 %, 100 %)
 * pour matérialiser l'avancement d'un sinking fund / objectif d'épargne étape par étape.
 */
export function MilestoneProgressBar({
  value,
  max,
  color = '#7C3AED',
  label,
  className = '',
  segments = DEFAULT_SEGMENTS
}: MilestoneProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={`flex h-2 w-full items-center gap-1.5 ${className}`.trim()}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {segments.map((endPercent, index) => {
        const startPercent = index === 0 ? 0 : segments[index - 1];
        const span = Math.max(1, endPercent - startPercent);
        const segmentFill = Math.min(100, Math.max(0, ((percentage - startPercent) / span) * 100));
        const isReached = percentage >= endPercent;

        return (
          <div
            key={endPercent}
            data-testid={`milestone-segment-${endPercent}`}
            data-reached={isReached ? 'true' : 'false'}
            className="h-full flex-1 overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-slate-700"
          >
            <div
              className="h-full rounded-full transition-[width,background-color] duration-500 ease-out motion-reduce:transition-none"
              style={{
                width: `${segmentFill}%`,
                backgroundColor: color
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
