import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../ui/Card';
import type { ForecastPoint } from '../../types';

interface Props {
  forecast: ForecastPoint[];
}

const CHART_COLORS = {
  predicted: '#DC2626',
  lower: '#10B981',
  upper: '#10B981',
  grid: '#27272A',
};

export function ForecastChart({ forecast }: Props) {
  return (
    <Card
      title="收视预测曲线"
      subtitle={`共 ${forecast.length} 个采样点 · 中位线为预测值 · 阴影为置信区间`}
    >
      <div className="h-72 w-full">
        {forecast.length === 0 ? (
          <div className="h-full flex items-center justify-center text-sm text-text-secondary">
            暂无预测数据，请先点击"运行预测"
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecast} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.predicted} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={CHART_COLORS.predicted} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="ts"
                stroke="#A1A1AA"
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                tickFormatter={(v) => (typeof v === 'string' ? v.slice(11, 16) : v)}
              />
              <YAxis
                stroke="#A1A1AA"
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F0F11',
                  border: '1px solid #27272A',
                  borderRadius: 6,
                  fontSize: 12,
                }}
                labelStyle={{ color: '#FAFAFA' }}
                itemStyle={{ color: '#FAFAFA' }}
              />
              <Area
                type="monotone"
                dataKey="upper"
                stroke={CHART_COLORS.upper}
                fill="transparent"
                strokeDasharray="2 2"
                strokeWidth={1}
              />
              <Area
                type="monotone"
                dataKey="lower"
                stroke={CHART_COLORS.lower}
                fill="transparent"
                strokeDasharray="2 2"
                strokeWidth={1}
              />
              <Area
                type="monotone"
                dataKey="predicted"
                stroke={CHART_COLORS.predicted}
                fill="url(#predGrad)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke={CHART_COLORS.predicted}
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}