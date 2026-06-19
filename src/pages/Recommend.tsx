import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { RecommendForm } from '../components/recommend/RecommendForm';
import { ResultCard } from '../components/recommend/ResultCard';
import { ScheduleTimeline } from '../components/recommend/ScheduleTimeline';
import { api } from '../lib/api';
import type { AIRecommendation, RecommendRequest } from '../types';

export function Recommend() {
  const [results, setResults] = useState<AIRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastRequest, setLastRequest] = useState<RecommendRequest | null>(null);

  const submit = async (req: RecommendRequest) => {
    setLoading(true);
    setLastRequest(req);
    try {
      const data = await api.recommend(req);
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-text-primary tracking-tightish">AI 排播推荐</h1>
        <p className="text-xs text-text-secondary mt-1">
          受众标签 + 时段 + 目标 → AI 召回排播方案 · 评分排序
        </p>
      </div>

      <RecommendForm onSubmit={submit} loading={loading} />

      {lastRequest && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-text-secondary">本次输入：</span>
          {lastRequest.audience.map((a) => (
            <Badge key={a} variant="green">{a}</Badge>
          ))}
          <Badge variant="default">时段 {lastRequest.timeSlot}</Badge>
          {lastRequest.goals.map((g) => (
            <Badge key={g}>{g}</Badge>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((r) => (
          <ResultCard key={r.id} rec={r} />
        ))}
        {results.length === 0 && !loading && (
          <Card className="md:col-span-2">
            <div className="text-center text-sm text-text-secondary py-12">
              请在上方选择受众标签并提交，获取 AI 排播方案
            </div>
          </Card>
        )}
      </div>

      {results.length > 0 && <ScheduleTimeline recs={results} />}
    </div>
  );
}