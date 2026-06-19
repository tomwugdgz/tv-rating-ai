// 数字/时间格式化工具

export function formatRating(value: number, digits = 2): string {
  return value.toFixed(digits);
}

export function formatShare(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatMentions(value: number): string {
  if (value >= 10000) return `${(value / 10000).toFixed(1)}万`;
  return value.toString();
}

export function formatTimeHM(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const h = d.getHours().toString().padStart(2, '0');
  const m = d.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return `${d.getMonth() + 1}/${d.getDate()} ${formatTimeHM(d)}`;
}

export function clampPercent(value: number): string {
  const v = Math.max(0, Math.min(100, value));
  return `${v.toFixed(1)}%`;
}

export function sentimentLabel(platform: 'weibo' | 'douyin' | 'xiaohongshu'): string {
  return { weibo: '微博', douyin: '抖音', xiaohongshu: '小红书' }[platform];
}

export function categoryLabel(cat: string): string {
  const map: Record<string, string> = {
    CCTV: '央视',
    Satellite: '卫视',
    Local: '地方',
    Variety: '综艺',
    Drama: '剧集',
  };
  return map[cat] ?? cat;
}

export function uuid(): string {
  return 's_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}