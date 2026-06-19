import { generateContentWithFallback, safeParseJson } from '../lib/geminiClient';
import { RECOMMEND_SYSTEM, buildRecommendPrompt } from '../lib/prompts';
import { PROGRAMS, CHANNELS } from '../../data';
import type { AIRecommendation, RecommendRequest } from '../../types';

function fallbackRecommend(req: RecommendRequest): AIRecommendation[] {
  const tags = req.tags ?? req.audience ?? [];
  // 根据时段挑选候选节目
  const slotRange: Record<string, [string, string]> = {
    day: ['08:00', '18:00'],
    prime: ['19:00', '22:30'],
    late: ['22:30', '02:00'],
  };
  const [s, e] = slotRange[req.timeSlot ?? 'prime'];
  const candidates = PROGRAMS.filter((p) => p.startTime >= s && p.startTime <= e);
  const filtered = candidates.length ? candidates : PROGRAMS.slice(0, 12);

  // 按频道类型 / 受众标签打分
  const scoreFor = (tags: string[], genre: string, channelCategory: string): number => {
    let s = 0.5;
    if (tags.includes('Z世代') && (genre.includes('综艺') || genre.includes('音乐'))) s += 0.25;
    if (tags.includes('家庭主妇') && (genre.includes('剧') || genre.includes('生活'))) s += 0.2;
    if (tags.includes('银发族') && (genre.includes('新闻') || genre.includes('法治'))) s += 0.25;
    if (tags.includes('都市白领') && (genre.includes('财经') || genre.includes('益智'))) s += 0.18;
    if (tags.includes('下沉市场') && channelCategory === 'Satellite') s += 0.12;
    if (tags.includes('学生群体') && genre.includes('纪录')) s += 0.18;
    if (tags.includes('合家欢') && (genre.includes('剧') || genre.includes('综艺'))) s += 0.2;
    if (tags.includes('高能烧脑') && (genre.includes('悬疑') || genre.includes('犯罪'))) s += 0.2;
    return Math.min(0.98, s);
  };

  const out: AIRecommendation[] = filtered.slice(0, 5).map((p, idx) => {
    const ch = CHANNELS.find((c) => c.id === p.channelId);
    const score = scoreFor(tags, p.genre, ch?.category ?? 'CCTV');
    return {
      id: `rec-${Date.now()}-${idx}`,
      channelId: p.channelId,
      programId: p.id,
      slot: `${p.startTime}-${p.endTime}`,
      score: Number(score.toFixed(3)),
      rationale: `匹配受众「${tags.join('、')}」偏好，节目 ${p.title}（${p.genre}）所在频道 ${ch?.name ?? p.channelId} 命中时段 ${req.timeSlot ?? 'prime'}，目标 ${(req.goals ?? []).join('、')} 综合得分 ${(score * 100).toFixed(0)}`,
    };
  });
  return out.sort((a, b) => b.score - a.score);
}

export async function recommend(req: RecommendRequest): Promise<AIRecommendation[]> {
  const tags = req.tags ?? req.audience ?? [];
  const fallback = () => JSON.stringify(fallbackRecommend(req));
  const prompt = buildRecommendPrompt(tags, req.timeSlot ?? 'prime', req.goals ?? []);
  const text = await generateContentWithFallback({
    system: RECOMMEND_SYSTEM,
    prompt,
    fallback,
  });
  const parsed = safeParseJson<AIRecommendation[]>(text);
  if (Array.isArray(parsed) && parsed.length > 0) {
    return parsed.slice(0, 5);
  }
  return fallbackRecommend(req);
}