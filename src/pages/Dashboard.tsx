import { useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';
import { usePolling } from '../hooks/usePolling';
import { KpiGrid } from '../components/dashboard/KpiGrid';
import { ChannelRanking } from '../components/dashboard/ChannelRanking';
import { RegionMap } from '../components/dashboard/RegionMap';
import { Card } from '../components/ui/Card';
import type { DataBundle } from '../types';

export function Dashboard() {
  const { data } = usePolling<DataBundle>(() => api.getData(), 5000);
  const [, force] = useState(0);

  useEffect(() => {
    const t = setInterval(() => force((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const bundle = data;
  const liveChannels = useMemo(() => bundle?.channels ?? [], [bundle]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-text-primary tracking-tightish">实时收视总览</h1>
          <p className="text-xs text-text-secondary mt-1">
            数据每 5 秒刷新，覆盖全国 34 频道 · 22 省级行政区
          </p>
        </div>
        <span className="chip chip-green">LIVE · POLLING 5s</span>
      </div>

      <KpiGrid bundle={bundle} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChannelRanking channels={liveChannels} />
        </div>
        <Card title="排播时间轴" subtitle="今晚黄金档 TOP 8">
          <ul className="space-y-2">
            {(bundle?.programs ?? [])
              .filter((p) => p.startTime >= '19:00' && p.startTime <= '22:30')
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 8)
              .map((p) => (
                <li key={p.id} className="flex items-center gap-3 text-xs">
                  <span className="font-mono text-text-secondary w-16">{p.startTime}</span>
                  <span className="flex-1 text-text-primary truncate">{p.title}</span>
                  <span className="font-mono text-brand-tech-green">{p.rating.toFixed(2)}</span>
                </li>
              ))}
          </ul>
        </Card>
      </div>

      <RegionMap regions={bundle?.regions ?? []} />
    </div>
  );
}