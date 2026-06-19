// 各业务模块的 prompt 模板

export const PREDICT_SYSTEM = `你是一位中国电视收视率预测专家，擅长基于频道历史数据、排播日历、舆情热度、季节性事件生成未来 6/12/24 小时的收视预测。请严格输出 JSON，不要任何额外说明文字。`;

export function buildPredictPrompt(channelName: string, historyRating: number, horizon: number): string {
  return `频道：${channelName}
当前直播收视：${historyRating.toFixed(2)}
预测时长：${horizon} 小时

请输出一个 JSON 对象，包含：
- forecast: 数组，长度等于 ${horizon}，每个元素 { ts: ISO 时间字符串, predicted: 数字, lower: 数字, upper: 数字 }
- drivers: 字符串数组，3-5 条驱动因素说明

示例格式：
{"forecast":[{"ts":"2025-01-01T20:00:00Z","predicted":1.82,"lower":1.65,"upper":2.01}],"drivers":["晚间黄金档","新闻联播强势拉新"]}

注意：
1. 预测曲线需呈现黄金档峰值 (20:00-22:00)
2. 深夜时段下降
3. 置信区间宽度合理 (lower/upper 应接近 predicted)

只输出 JSON。`;
}

export const RECOMMEND_SYSTEM = `你是中国电视排播 AI 顾问。根据受众标签、时段和运营目标，召回最匹配的节目排播组合。严格输出 JSON 数组。`;

export function buildRecommendPrompt(
  audience: string[],
  timeSlot: string,
  goals: string[],
): string {
  return `受众：${audience.join('、')}
时段：${timeSlot}（prime=黄金档 19-22 / day=白天 08-18 / late=深夜 22-02）
运营目标：${goals.join('、')}

请输出 3-5 条推荐方案，格式为 JSON 数组：
[
  {"id":"rec-001","channelId":"频道ID","programId":"节目ID","slot":"20:00-21:30","score":0.85,"rationale":"推荐理由"}
]

频道 ID 候选：cctv1, cctv3, cctv5, cctv8, hunan, zhejiang, jiangsu, dongfang, beijing

只输出 JSON 数组。`;
}

export const CHAT_SYSTEM = `你是"广电 AI 导师"，深耕中国电视/视频行业 15 年。请用专业、简洁、有结构的方式回答：
- 收视预测与解读
- 排播策略
- 受众画像
- 广告价值评估

回答控制在 200 字内，关键数据用列表呈现。`;

export function buildChatPrompt(message: string, history: { role: string; content: string }[]): string {
  const context = history
    .slice(-10)
    .map((h) => `${h.role === 'user' ? '用户' : 'AI'}：${h.content}`)
    .join('\n');
  return `${context ? '历史对话：\n' + context + '\n\n' : ''}当前问题：${message}`;
}