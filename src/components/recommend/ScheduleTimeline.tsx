import { Card } from '../ui/Card';
import type { AIRecommendation } from '../../types';

interface Props {
  recs: AIRecommendation[];
}

export function ScheduleTimeline({ recs }: Props) {
  // 按 slot 排序（slot 形如 "20:00-21:30"）
  const sorted = [...recs].sort((a, b) => a.slot.localeCompare(b.slot));

  return (
    <Card title="排播时间轴" subtitle="按时间顺序排列 · 颜色越深评分越高">
      <div className="relative pl-6">
        <div className="absolute left-2 top-0 bottom-0 w-px bg-border-subtle" />
        <ul className="space-y-3">
          {sorted.map((r) => {
            const intensity = Math.min(1, r.score);
            return (
              <li key={r.id} className="relative">
                <span
                  className="absolute -left-[18px] top-2 w-3 h-3 rounded-full border-2 border-bg-elevated"
                  style={{ backgroundColor: `rgba(220, 38, 38, ${intensity})` }}
                />
                <div className="flex items-center justify-between bg-bg-surface border border-border-subtle rounded p-3">
                  <div>
                    <div className="font-mono text-xs text-text-secondary">{r.slot}</div>
                    <div className="text-sm text-text-primary mt-0.5">{r.programId}</div>
                    <div className="text-xs text-text-secondary mt-1">频道 {r.channelId}</div>
                  </div>
                  <div className="font-mono text-sm text-brand-tech-green">
                    {(r.score * 100).toFixed(0)} 分
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
}