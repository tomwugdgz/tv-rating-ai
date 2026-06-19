import { useMemo } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { sentimentLabel, formatMentions } from '../../lib/format';
import { KEYWORDS } from '../../data';
import type { SentimentSnapshot } from '../../types';

interface Props {
  sentiment: SentimentSnapshot[];
}

export function TopicStream({ sentiment }: Props) {
  const hot = useMemo(() => {
    return [...sentiment]
      .sort((a, b) => b.mentions - a.mentions)
      .slice(0, 8);
  }, [sentiment]);

  const maxWeight = Math.max(...KEYWORDS.map((k) => k.weight));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="热评流" subtitle="按提及量降序">
        <div className="space-y-2">
          {hot.map((h, i) => {
            const tone =
              h.positive >= 0.7 ? 'green' : h.negative >= 0.15 ? 'red' : 'default';
            return (
              <div
                key={`${h.topic}-${h.platform}-${i}`}
                className="flex items-center gap-3 p-2 bg-bg-surface border border-border-subtle rounded"
              >
                <span className="font-mono text-xs text-text-secondary w-6">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-text-primary truncate">{h.topic}</span>
                    <Badge variant={tone as 'green' | 'red'}>
                      {sentimentLabel(h.platform)}
                    </Badge>
                  </div>
                  <div className="font-mono text-xs text-text-secondary mt-0.5">
                    {(h.positive * 100).toFixed(0)}% 正 · {(h.negative * 100).toFixed(0)}% 负
                  </div>
                </div>
                <div className="font-mono text-sm text-text-primary">
                  {formatMentions(h.mentions)}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="关键词云" subtitle="AI 提取 · 字大小映射权重">
        <div className="flex flex-wrap gap-2 items-center justify-center min-h-[200px] py-4">
          {KEYWORDS.map((k) => {
            const size = 12 + (k.weight / maxWeight) * 24;
            const tone = k.weight >= 80 ? 'text-brand-china-red' : 'text-text-primary';
            return (
              <span
                key={k.text}
                className={`font-display ${tone} hover:text-brand-tech-green transition-colors cursor-default`}
                style={{ fontSize: `${size}px` }}
              >
                {k.text}
              </span>
            );
          })}
        </div>
      </Card>
    </div>
  );
}