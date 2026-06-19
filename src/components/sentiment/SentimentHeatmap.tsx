import clsx from 'clsx';
import { Card } from '../ui/Card';
import { sentimentLabel } from '../../lib/format';
import type { SentimentSnapshot } from '../../types';

interface Props {
  sentiment: SentimentSnapshot[];
}

export function SentimentHeatmap({ sentiment }: Props) {
  const topics = Array.from(new Set(sentiment.map((s) => s.topic)));
  const platforms = ['weibo', 'douyin', 'xiaohongshu'] as const;

  const cellColor = (value: number): string => {
    if (value >= 0.8) return 'bg-brand-tech-green/40 text-brand-tech-green';
    if (value >= 0.6) return 'bg-brand-tech-green/20 text-brand-tech-green';
    if (value >= 0.4) return 'bg-bg-surface text-text-primary';
    if (value >= 0.2) return 'bg-brand-china-red/20 text-brand-china-red';
    return 'bg-brand-china-red/40 text-brand-china-red';
  };

  return (
    <Card title="话题 × 平台 热力图" subtitle="正向比例可视化">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left py-2 px-3 text-text-secondary font-normal">话题 / 平台</th>
              {platforms.map((p) => (
                <th key={p} className="py-2 px-3 text-text-secondary font-normal">
                  {sentimentLabel(p)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topics.map((t) => (
              <tr key={t} className="border-t border-border-subtle">
                <td className="py-2 px-3 text-text-primary">{t}</td>
                {platforms.map((p) => {
                  const item = sentiment.find((s) => s.topic === t && s.platform === p);
                  const v = item?.positive ?? 0;
                  return (
                    <td key={p} className="py-1 px-1">
                      <div className={clsx('rounded px-3 py-2 font-mono text-center', cellColor(v))}>
                        {(v * 100).toFixed(0)}%
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}