import { useMemo } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { RegionRating } from '../../types';
import clsx from 'clsx';

interface Props {
  regions: RegionRating[];
}

const REGION_GROUPS = ['华北', '东北', '华东', '华中', '华南', '西南', '西北'];

export function RegionMap({ regions }: Props) {
  const grouped = useMemo(() => {
    const m: Record<string, RegionRating[]> = {};
    REGION_GROUPS.forEach((g) => (m[g] = []));
    regions.forEach((r) => {
      if (!m[r.region]) m[r.region] = [];
      m[r.region].push(r);
    });
    return m;
  }, [regions]);

  const ratingClass = (r: number): string =>
    r >= 1
      ? 'text-brand-tech-green'
      : r >= 0.7
      ? 'text-text-primary'
      : 'text-text-secondary';

  return (
    <Card title="地区收视分布" subtitle="按地理大区聚合 · 颜色越深收视越高">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {REGION_GROUPS.map((g) => {
          const items = grouped[g] ?? [];
          const avg = items.length ? items.reduce((s, x) => s + x.rating, 0) / items.length : 0;
          return (
            <div key={g} className="panel-soft p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-sm text-text-primary">{g}</span>
                <Badge variant="green">{avg.toFixed(2)} 均</Badge>
              </div>
              <div className="space-y-1.5">
                {items.map((r) => (
                  <div
                    key={r.province}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-text-secondary">{r.province}</span>
                    <span className={clsx('font-mono', ratingClass(r.rating))}>
                      {r.rating.toFixed(2)}
                    </span>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="text-xs text-text-secondary">无数据</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}