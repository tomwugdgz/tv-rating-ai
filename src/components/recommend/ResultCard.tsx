import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { AIRecommendation } from '../../types';

interface Props {
  rec: AIRecommendation;
}

export function ResultCard({ rec }: Props) {
  return (
    <Card className="hover:border-brand-china-red transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="font-display text-base text-text-primary">{rec.slot}</div>
          <div className="font-mono text-xs text-text-secondary mt-1">
            频道 {rec.channelId} · 节目 {rec.programId}
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-2xl text-brand-tech-green">
            {(rec.score * 100).toFixed(0)}
          </div>
          <div className="font-mono text-[10px] text-text-secondary uppercase">Score</div>
        </div>
      </div>
      <p className="text-xs text-text-secondary leading-relaxed">{rec.rationale}</p>
      <div className="mt-3 pt-3 border-t border-border-subtle flex gap-2">
        <Badge variant="green">高匹配</Badge>
        <Badge>AI 推荐</Badge>
      </div>
    </Card>
  );
}