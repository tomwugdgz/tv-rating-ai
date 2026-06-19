// 全局类型定义 - 中国电视收视智能跟踪与 AI 推荐系统

export interface TVChannel {
  id: string;
  name: string;
  logo: string;
  category: 'CCTV' | 'Satellite' | 'Local' | 'Variety' | 'Drama';
  liveRating: number;
  share: number;
}

export interface Program {
  id: string;
  channelId: string;
  title: string;
  startTime: string;
  endTime: string;
  genre: string;
  rating: number;
}

export interface RegionRating {
  region: string;
  province: string;
  rating: number;
  topChannel: string;
}

export interface SentimentSnapshot {
  topic: string;
  platform: 'weibo' | 'douyin' | 'xiaohongshu';
  positive: number;
  neutral: number;
  negative: number;
  mentions: number;
}

export interface AIRecommendation {
  id: string;
  channelId: string;
  programId: string;
  slot: string;
  score: number;
  rationale: string;
}

export interface ForecastPoint {
  ts: string;
  predicted: number;
  lower: number;
  upper: number;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  ts: string;
}

export interface ApiResponse<T> {
  code: 0 | number;
  data: T;
  message: string;
  timestamp: string;
}

export interface RecommendRequest {
  channelId?: string;
  tags?: string[];
  /** @deprecated use tags instead */
  audience?: string[];
  timeSlot?: 'prime' | 'day' | 'late';
  goals?: string[];
}

export interface PredictRequest {
  channelId: string;
  horizonHours: 6 | 12 | 24;
}

export interface ChatRequest {
  sessionId?: string;
  message: string;
}

export interface PredictResponse {
  forecast: ForecastPoint[];
  drivers: string[];
}

export interface DataBundle {
  channels: TVChannel[];
  programs: Program[];
  regions: RegionRating[];
  sentiment: SentimentSnapshot[];
  generatedAt: string;
}