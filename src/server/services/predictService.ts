import { generateContentWithFallback, safeParseJson } from '../lib/geminiClient';
import { PREDICT_SYSTEM, buildPredictPrompt } from '../lib/prompts';
import { CHANNELS } from '../../data';
import type { ForecastPoint, PredictResponse, PredictRequest } from '../../types';

function fallbackForecast(channelId: string, horizon: number): PredictResponse {
  const channel = CHANNELS.find((c) => c.id === channelId) || CHANNELS[0];
  const base = channel.liveRating;
  const now = new Date();
  // 起点对齐到当前整小时
  now.setMinutes(0, 0, 0);
  const points: ForecastPoint[] = [];
  for (let i = 1; i <= horizon; i++) {
    const ts = new Date(now.getTime() + i * 3600_000);
    const h = ts.getHours();
    // 黄金档曲线：19-22 高峰
    let factor: number;
    if (h >= 19 && h <= 22) factor = 1.4 + Math.sin((h - 19) * 0.8) * 0.2;
    else if (h >= 7 && h <= 9) factor = 1.1;
    else if (h >= 12 && h <= 14) factor = 1.0;
    else if (h >= 23 || h <= 2) factor = 0.55;
    else factor = 0.75;
    const noise = (Math.sin(i * 1.7) + Math.cos(i * 2.3)) * 0.05;
    const predicted = Math.max(0.05, base * factor + noise);
    const band = predicted * 0.12 + 0.08;
    points.push({
      ts: ts.toISOString(),
      predicted: Number(predicted.toFixed(3)),
      lower: Number((predicted - band).toFixed(3)),
      upper: Number((predicted + band).toFixed(3)),
    });
  }
  return {
    forecast: points,
    drivers: [
      `${channel.name} 当前直播收视 ${base.toFixed(2)}，预测期内受黄金档节目矩阵带动`,
      '新闻联播及多档头部剧集构成收视基本盘',
      '周末效应与晚间高峰时段叠加提升整体水位',
      '网络舆情对头部剧集正向讨论稳定，无明显负面冲击',
    ],
  };
}

export async function predict(req: PredictRequest): Promise<PredictResponse> {
  const channel = CHANNELS.find((c) => c.id === req.channelId);
  if (!channel) {
    return fallbackForecast(req.channelId, req.horizonHours);
  }
  const prompt = buildPredictPrompt(channel.name, channel.liveRating, req.horizonHours);
  const text = await generateContentWithFallback({
    system: PREDICT_SYSTEM,
    prompt,
    fallback: () => JSON.stringify(fallbackForecast(req.channelId, req.horizonHours)),
  });
  const parsed = safeParseJson<PredictResponse>(text);
  if (parsed && Array.isArray(parsed.forecast) && parsed.forecast.length === req.horizonHours) {
    return parsed;
  }
  return fallbackForecast(req.channelId, req.horizonHours);
}