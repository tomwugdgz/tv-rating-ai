import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { sentimentLabel } from '../../lib/format';

interface Props {
  data: { name: string; positive: number; neutral: number; negative: number };
}

const COLORS = { positive: '#10B981', neutral: '#A1A1AA', negative: '#DC2626' };

export function EmotionPie({ data }: Props) {
  const chart = [
    { key: 'positive', label: '正向', value: data.positive, color: COLORS.positive },
    { key: 'neutral', label: '中性', value: data.neutral, color: COLORS.neutral },
    { key: 'negative', label: '负向', value: data.negative, color: COLORS.negative },
  ];

  return (
    <div>
      <div className="font-display text-sm text-text-primary mb-2">
        {sentimentLabel(data.name as 'weibo' | 'douyin' | 'xiaohongshu')}
      </div>
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chart}
              dataKey="value"
              nameKey="label"
              innerRadius={42}
              outerRadius={66}
              stroke="#0F0F11"
              strokeWidth={2}
            >
              {chart.map((c) => (
                <Cell key={c.key} fill={c.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs mt-2">
        {chart.map((c) => (
          <div key={c.key} className="text-center">
            <div className="font-mono" style={{ color: c.color }}>
              {c.value.toFixed(1)}
            </div>
            <div className="text-text-secondary">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}