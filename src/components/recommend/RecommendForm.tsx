import { useState } from 'react';
import clsx from 'clsx';
import { Card } from '../ui/Card';
import type { RecommendRequest } from '../../types';

interface Props {
  onSubmit: (req: RecommendRequest) => void;
  loading: boolean;
}

const AUDIENCE_OPTIONS = [
  'Z世代',
  '家庭主妇',
  '银发族',
  '都市白领',
  '学生群体',
  '下沉市场',
  '男性观众',
  '女性观众',
];

const GOAL_OPTIONS = [
  '拉新',
  '留存',
  '提升收视',
  '广告价值',
  '品牌曝光',
  '情感共鸣',
];

export function RecommendForm({ onSubmit, loading }: Props) {
  const [tags, setTags] = useState<string[]>(['Z世代', '都市白领']);
  const [timeSlot, setTimeSlot] = useState<'prime' | 'day' | 'late'>('prime');
  const [goals, setGoals] = useState<string[]>(['提升收视']);

  const toggle = (list: string[], setter: (v: string[]) => void, val: string): void => {
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const submit = () => {
    if (tags.length === 0) return;
    onSubmit({ tags, timeSlot, goals });
  };

  return (
    <Card title="受众与目标" subtitle="多选组合 · 越多越精准">
      <div className="space-y-4">
        <div>
          <div className="stat-label mb-2">受众标签（多选）</div>
          <div className="flex flex-wrap gap-2">
            {AUDIENCE_OPTIONS.map((a) => (
              <button
                key={a}
                onClick={() => toggle(tags, setTags, a)}
                className={clsx(
                  'px-3 py-1 rounded text-xs border transition-colors',
                  tags.includes(a)
                    ? 'bg-brand-china-red/20 border-brand-china-red text-brand-china-red'
                    : 'bg-bg-surface border-border-subtle text-text-secondary hover:text-text-primary',
                )}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="stat-label mb-2">时段</div>
          <div className="flex gap-2">
            {(['day', 'prime', 'late'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setTimeSlot(s)}
                className={clsx(
                  'px-4 py-2 rounded text-xs font-mono',
                  timeSlot === s
                    ? 'bg-brand-tech-green/20 border border-brand-tech-green text-brand-tech-green'
                    : 'bg-bg-surface border border-border-subtle text-text-secondary',
                )}
              >
                {s === 'day' ? '白天 (08-18)' : s === 'prime' ? '黄金档 (19-22)' : '深夜 (22-02)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="stat-label mb-2">运营目标（多选）</div>
          <div className="flex flex-wrap gap-2">
            {GOAL_OPTIONS.map((g) => (
              <button
                key={g}
                onClick={() => toggle(goals, setGoals, g)}
                className={clsx(
                  'px-3 py-1 rounded text-xs border transition-colors',
                  goals.includes(g)
                    ? 'bg-brand-tech-green/20 border-brand-tech-green text-brand-tech-green'
                    : 'bg-bg-surface border-border-subtle text-text-secondary hover:text-text-primary',
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={submit}
            disabled={loading || tags.length === 0}
            className="btn-primary"
          >
            {loading ? 'AI 召回中…' : '生成排播方案'}
          </button>
        </div>
      </div>
    </Card>
  );
}