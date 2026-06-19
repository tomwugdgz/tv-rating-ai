import { useMemo } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Sparkline } from '../ui/Sparkline';
import type { TVChannel } from '../../types';

interface Props {
  channels: TVChannel[];
}

export function ChannelRanking({ channels }: Props) {
  const ranked = useMemo(
    () => [...channels].sort((a, b) => b.liveRating - a.liveRating).slice(0, 14),
    [channels],
  );

  return (
    <Card title="频道实时排名" subtitle="按直播收视率降序 · TOP 14">
      <div className="space-y-2">
        {ranked.map((ch, idx) => (
          <div
            key={ch.id}
            className="grid grid-cols-[2rem_1fr_4rem_4rem_5rem] items-center gap-3 py-1.5 border-b border-border-subtle last:border-0"
          >
            <span className="font-mono text-xs text-text-secondary">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded bg-bg-surface border border-border-subtle flex items-center justify-center font-mono text-[10px] text-text-primary shrink-0">
                {ch.logo}
              </div>
              <span className="text-sm text-text-primary truncate">{ch.name}</span>
            </div>
            <span className="font-mono text-sm text-text-primary text-right">
              {ch.liveRating.toFixed(2)}
            </span>
            <span className="font-mono text-xs text-text-secondary text-right">
              {ch.share.toFixed(1)}%
            </span>
            <Sparkline
              data={Array.from({ length: 12 }, (_, i) => ch.liveRating + Math.sin(i + idx) * 0.15)}
              width={70}
              height={20}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}