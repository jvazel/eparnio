import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import type { EnvelopeHistoryResponse } from '../../services/envelope.service';
import { formatCurrency } from '../../utils/format';

export interface EnvelopeTrendCardProps {
  history: EnvelopeHistoryResponse | null;
  months: 6 | 12;
  onChangeMonths?: (months: 6 | 12) => void;
  accentColor?: string;
}

/**
 * Carte compacte affichant la tendance des dépenses d'une enveloppe sur 6 ou 12 mois
 * (sparkline SVG native + ligne de moyenne mensuelle + détail au tap sur un mois).
 */
export function EnvelopeTrendCard({
  history,
  months,
  onChangeMonths,
  accentColor = '#7C3AED'
}: EnvelopeTrendCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(null);
  }, [history?.points.length, months]);

  if (!history || history.monthsWithData < 2 || history.points.length < 2) {
    return null;
  }

  const { points, averageSpent, maxSpent } = history;
  const activeIndex =
    selectedIndex !== null && selectedIndex < points.length ? selectedIndex : points.length - 1;
  const activePoint = points[activeIndex];

  const width = 280;
  const height = 76;
  const padX = 12;
  const padY = 10;
  const usableWidth = width - padX * 2;
  const usableHeight = height - padY * 2;
  const scaleMax = Math.max(maxSpent, averageSpent, 1);

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * usableWidth;
    const y = padY + usableHeight - (Math.max(0, pt.spentAmount) / scaleMax) * usableHeight;
    return { x, y, pt };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const avgY = padY + usableHeight - (Math.max(0, averageSpent) / scaleMax) * usableHeight;

  return (
    <Card className="p-4" data-testid="envelope-trend-card">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Tendance ({months} mois)
          </p>
          <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
            Moy. :{' '}
            <span className="privacy-amount tabular-nums" style={{ color: accentColor }}>
              {formatCurrency(averageSpent)}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/mois</span>
          </p>
        </div>

        {onChangeMonths ? (
          <div
            role="group"
            aria-label="Période de tendance"
            className="inline-flex rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800"
          >
            {([6, 12] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={months === option}
                onClick={() => onChangeMonths(option)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  months === option
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {option}M
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-20 w-full overflow-visible"
          role="img"
          aria-label={`Évolution des dépenses sur ${months} mois`}
        >
          <line
            x1={padX}
            y1={avgY}
            x2={width - padX}
            y2={avgY}
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeWidth="1.25"
            className="text-slate-300 dark:text-slate-600"
          />
          <polyline
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />
          {coords.map(({ x, y, pt }, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <circle
                key={`${pt.year}-${pt.month}`}
                cx={x}
                cy={y}
                r={isSelected ? 5 : 3}
                fill={isSelected ? accentColor : '#FFFFFF'}
                stroke={accentColor}
                strokeWidth="2"
                className="cursor-pointer transition-all"
                onClick={() => setSelectedIndex(idx)}
              />
            );
          })}
        </svg>

        <div
          className="mt-1 grid gap-1"
          style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}
        >
          {points.map((pt, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${pt.year}-${pt.month}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isSelected}
                className={`rounded-lg py-0.5 text-center text-[10px] font-semibold transition-colors ${
                  isSelected
                    ? 'bg-eparnio-violet text-white shadow-xs dark:bg-violet-500 dark:text-white'
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {pt.label}
              </button>
            );
          })}
        </div>
      </div>

      {activePoint ? (
        <div
          data-testid="envelope-trend-selected"
          className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/70"
        >
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {activePoint.label} {activePoint.year}
            {activePoint.isCurrent ? ' (en cours)' : ''}
          </span>
          <span className="privacy-amount font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {formatCurrency(activePoint.spentAmount)}{' '}
            <span className="font-normal text-slate-500 dark:text-slate-400">
              / {formatCurrency(activePoint.allocatedAmount)}
            </span>
          </span>
        </div>
      ) : null}
    </Card>
  );
}
