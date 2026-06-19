import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';
import type { DataBundle } from '../types';
import { SentimentHeatmap } from '../components/sentiment/SentimentHeatmap';
import { EmotionPie } from '../components/sentiment/EmotionPie';
import { TopicStream } from '../components/sentiment/TopicStream';
import { Card } from '../components/ui/Card';

export function Sentiment() {
  const { data } = useApi<DataBundle>(() => api.getData(), []);

  const sentiment = data?.sentiment ?? [];
  const platforms = ['weibo', 'douyin', 'xiaohongshu'] as const;
  const platformData = platforms.map((p) => {
    const items = sentiment.filter((s) => s.platform === p);
    const pos = items.reduce((s, x) => s + x.positive, 0);
    const neu = items.reduce((s, x) => s + x.neutral, 0);
    const neg = items.reduce((s, x) => s + x.negative, 0);
    return { name: p, positive: pos, neutral: neu, negative: neg };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-text-primary tracking-tightish">舆情快照</h1>
        <p className="text-xs text-text-secondary mt-1">
          微博 · 抖音 · 小红书 三平台情绪分布 · 热度提及 · 关键词云
        </p>
      </div>

      <Card title="情绪三色对比" subtitle="按平台聚合正向 / 中性 / 负向占比">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platformData.map((p) => (
            <EmotionPie key={p.name} data={p} />
          ))}
        </div>
      </Card>

      <SentimentHeatmap sentiment={sentiment} />

      <TopicStream sentiment={sentiment} />
    </div>
  );
}