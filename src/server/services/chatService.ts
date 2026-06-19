import { generateContentWithFallback } from '../lib/geminiClient';
import { CHAT_SYSTEM, buildChatPrompt } from '../lib/prompts';
import { appendMessage, getHistory } from '../lib/sessions';
import { uuid } from '../../lib/format';
import type { ChatRequest } from '../../types';

function fallbackReply(message: string): string {
  const text = message.toLowerCase();
  if (text.includes('黄金档') || text.includes('prime')) {
    return '黄金档（19:00-22:30）建议矩阵：①新闻联播做基本盘 ②头部剧集扛收视 ③综艺补粘性。建议关注 CCTV-1、CCTV-8、湖南卫视、浙江卫视的 20:00-21:30 黄金时段。';
  }
  if (text.includes('z世代') || text.includes('年轻人')) {
    return 'Z 世代偏好画像：①短视频反哺长视频 ②重 IP、强话题 ③音乐/真人秀 > 传统剧集。建议关注《歌手》《奔跑吧》《向往的生活》类强情绪节目。';
  }
  if (text.includes('收视') || text.includes('预测')) {
    return '收视预测核心变量：①历史基线 ②排播日历 ③舆情热度 ④季节性事件 ⑤竞品分流。本系统综合前 4 项给出 6/12/24h 预测及置信区间。';
  }
  if (text.includes('广告') || text.includes('招商')) {
    return '广告价值评估三维度：①收视硬指标 (CPRP、OTS) ②受众匹配度 (TA% × 权重) ③品牌安全舆情。建议优先投放头部剧 + 新闻联播前贴片。';
  }
  return '我是广电 AI 导师，可以聊：收视预测 / 排播策略 / 受众画像 / 广告价值。告诉我你的场景。';
}

export async function chat(req: ChatRequest): Promise<{ reply: string; sessionId: string }> {
  const sessionId = req.sessionId ?? uuid();
  // 写入用户消息
  appendMessage(sessionId, {
    role: 'user',
    content: req.message,
    ts: new Date().toISOString(),
  });
  const history = getHistory(sessionId);
  const prompt = buildChatPrompt(
    req.message,
    history.map((h) => ({ role: h.role, content: h.content })),
  );
  const reply = await generateContentWithFallback({
    system: CHAT_SYSTEM,
    prompt,
    fallback: () => fallbackReply(req.message),
  });
  appendMessage(sessionId, {
    role: 'model',
    content: reply,
    ts: new Date().toISOString(),
  });
  return { reply, sessionId };
}