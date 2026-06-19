import type { ApiResponse, DataBundle, PredictRequest, PredictResponse, RecommendRequest, AIRecommendation, ChatRequest } from '../types';

// 统一 fetch 封装
const BASE = '';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new ApiClientError(res.status, text || res.statusText);
  }
  const json: ApiResponse<T> = await res.json();
  if (json.code !== 0) {
    throw new ApiClientError(json.code, json.message || '接口返回错误');
  }
  return json.data;
}

export class ApiClientError extends Error {
  code: number;
  constructor(code: number, message: string) {
    super(message);
    this.code = code;
    this.name = 'ApiClientError';
  }
}

export const api = {
  getData: () => request<DataBundle>('/api/data'),
  predict: (body: PredictRequest) =>
    request<PredictResponse>('/api/predict', { method: 'POST', body: JSON.stringify(body) }),
  recommend: (body: RecommendRequest) =>
    request<AIRecommendation[]>('/api/recommend', { method: 'POST', body: JSON.stringify(body) }),
  chat: (body: ChatRequest) =>
    request<{ reply: string; sessionId: string }>('/api/chat', { method: 'POST', body: JSON.stringify(body) }),
};