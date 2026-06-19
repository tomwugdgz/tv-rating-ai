import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ForecastChart } from '../components/predict/ForecastChart';
import { DriverList } from '../components/predict/DriverList';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';
import { CHANNELS } from '../data';
import type { PredictResponse } from '../types';

export function Predict() {
  const [channelId, setChannelId] = useState('cctv1');
  const [horizon, setHorizon] = useState<6 | 12 | 24>(24);
  const [params, setParams] = useState({ channelId, horizonHours: horizon });

  const { data, loading, refresh } = useApi<PredictResponse>(
    () => api.predict(params),
    [params.channelId, params.horizonHours],
  );

  const submit = () => {
    setParams({ channelId, horizonHours: horizon });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-text-primary tracking-tightish">24h 收视趋势预测</h1>
        <p className="text-xs text-text-secondary mt-1">
          基于历史收视与排播数据 · 含 95% 置信区间 · AI 驱动因素归因
        </p>
      </div>

      <Card title="预测参数" subtitle="选择频道与预测时长">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[240px]">
            <div className="stat-label mb-2">频道</div>
            <select
              value={channelId}
              onChange={(e) => setChannelId(e.target.value)}
              className="w-full bg-bg-surface border border-border-subtle text-text-primary rounded-md px-3 py-2 text-sm font-mono"
            >
              {CHANNELS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="stat-label mb-2">时长</div>
            <div className="flex gap-2">
              {([6, 12, 24] as const).map((h) => (
                <button
                  key={h}
                  onClick={() => setHorizon(h)}
                  className={
                    horizon === h
                      ? 'btn-primary font-mono text-xs'
                      : 'btn-secondary font-mono text-xs'
                  }
                >
                  {h}h
                </button>
              ))}
            </div>
          </div>
          <button onClick={submit} className="btn-primary font-mono text-xs">
            运行预测
          </button>
          <button onClick={() => refresh()} className="btn-secondary font-mono text-xs">
            刷新
          </button>
          {loading && <Badge variant="green">计算中…</Badge>}
        </div>
      </Card>

      <ForecastChart forecast={data?.forecast ?? []} />

      {data && <DriverList drivers={data.drivers} />}
    </div>
  );
}