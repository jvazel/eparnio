import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatDateKeyDDMMYYYY } from '../../../services/calendar.service';

export interface NetWorthHistoryPoint {
  dateKey: string;
  netWorth: number;
}

interface PatrimoineNetWorthChartProps {
  history: NetWorthHistoryPoint[];
  title: string;
  seriesLabel: string;
}

/**
 * Courbe d'évolution du patrimoine net.
 */
export function PatrimoineNetWorthChart({
  history,
  title,
  seriesLabel,
}: PatrimoineNetWorthChartProps) {
  if (history.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] p-4">
      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">{title}</h4>
      <div className="h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={history.map((pt) => ({
              ...pt,
              formattedDate: formatDateKeyDDMMYYYY(pt.dateKey),
            }))}
            margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
            <XAxis dataKey="formattedDate" tick={{ fontSize: 10, fill: '#94A3B8' }} />
            <YAxis
              tick={{ fontSize: 10, fill: '#94A3B8' }}
              tickFormatter={(v: number) => `${Math.round(v)}€`}
            />
            <Tooltip
              formatter={(value: unknown) => [
                `${Number(value).toLocaleString('fr-FR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })} €`,
                seriesLabel,
              ]}
              contentStyle={{
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 4px 20px rgba(15,23,42,0.12)',
                fontSize: '12px',
              }}
            />
            <Line
              type="monotone"
              dataKey="netWorth"
              name={seriesLabel}
              stroke="#7C3AED"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
