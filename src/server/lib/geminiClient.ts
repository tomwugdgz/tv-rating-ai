// MiniMax (MiniMax) 多协议多模型降级客户端
//
// 降级链：anthropic/<旗舰> → openai/<旗舰> → anthropic/<备用> → openai/<备用>
//       → anthropic/<轻量> → openai/<轻量> → 本地 mock
//
// 兼容层：
//   - Anthropic Messages API（推荐）：ANTHROPIC_BASE_URL
//   - OpenAI Chat Completions API：OPENAI_BASE_URL
//
// 当 ANTHROPIC_API_KEY 未设置时，直接走 mock 兜底，不发起任何网络请求。

import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { config } from '../config';

const MODEL_PRIORITY = [
  'MiniMax-Text-01', // 旗舰
  'MiniMax-Text-01', // 备用（同名热备，留作后续替换）
  'abab6.5s-chat',   // 轻量
] as const;

const PROTOCOL_ORDER = ['anthropic', 'openai'] as const;
type Protocol = (typeof PROTOCOL_ORDER)[number];

const RETRY_ERRORS = [
  503,
  '503',
  429,
  '429',
  'high demand',
  'ECONNRESET',
  'ETIMEDOUT',
  'fetch failed',
];

function shouldRetry(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err)) || '';
  return RETRY_ERRORS.some((k) => String(err) === String(k) || msg.includes(String(k)));
}

function getAnthropicClient(): Anthropic {
  return new Anthropic({
    apiKey: config.minimaxKey,
    baseURL: config.anthropicBaseUrl,
  });
}

function getOpenAIClient(): OpenAI {
  return new OpenAI({
    apiKey: config.minimaxKey,
    baseURL: config.openaiBaseUrl,
  });
}

async function callAnthropic(model: string, opts: GenerateOptions): Promise<string> {
  const client = getAnthropicClient();
  const res = await client.messages.create({
    model,
    max_tokens: 2048,
    system: opts.system,
    messages: [{ role: 'user', content: opts.prompt }],
  });
  const block = res.content?.[0];
  if (block && block.type === 'text') return block.text.trim();
  return '';
}

async function callOpenAI(model: string, opts: GenerateOptions): Promise<string> {
  const client = getOpenAIClient();
  const res = await client.chat.completions.create({
    model,
    max_tokens: 2048,
    messages: [
      { role: 'system', content: opts.system },
      { role: 'user', content: opts.prompt },
    ],
  });
  return res.choices[0]?.message?.content?.trim() || '';
}

async function tryOnce(protocol: Protocol, model: string, opts: GenerateOptions): Promise<string> {
  if (protocol === 'anthropic') return callAnthropic(model, opts);
  return callOpenAI(model, opts);
}

// 核心降级调用：双协议 × 3 模型 = 6 次尝试 + 全失败 mock
export interface GenerateOptions {
  system: string;
  prompt: string;
  fallback: () => string;
}

export async function generateContentWithFallback(opts: GenerateOptions): Promise<string> {
  if (!config.minimaxKey) {
    console.warn('[minimax] ANTHROPIC_API_KEY not set, using local mock');
    return opts.fallback();
  }

  let lastErr: unknown = null;
  for (const model of MODEL_PRIORITY) {
    for (const protocol of PROTOCOL_ORDER) {
      try {
        console.log(`[minimax] using ${protocol}/${model}`);
        const text = await tryOnce(protocol, model, opts);
        if (text && text.length > 0) return text;
        lastErr = new Error('empty response');
        console.warn(`[minimax] ${protocol}/${model} returned empty, trying next`);
      } catch (err) {
        lastErr = err;
        if (shouldRetry(err)) {
          console.warn(`[minimax] ${protocol}/${model} failed (retryable), trying next`);
          continue;
        }
        console.error(`[minimax] ${protocol}/${model} non-retryable error:`, err);
        // 非可重试错误：也跳到下一组合，避免单一协议/模型硬卡住
        continue;
      }
    }
  }
  console.warn('[minimax] all protocols × models failed, using local mock. last error:', lastErr);
  return opts.fallback();
}

// JSON 解析助手：剥离 Markdown 代码块围栏
export function safeParseJson<T = unknown>(text: string): T | null {
  if (!text) return null;
  let s = text.trim();
  if (s.startsWith('```')) {
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  }
  try {
    return JSON.parse(s) as T;
  } catch {
    return null;
  }
}
