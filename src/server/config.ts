// 服务器配置

export const config = {
  port: parseInt(process.env.PORT || '5200', 10),
  host: process.env.HOST || '0.0.0.0',
  // MiniMax (MiniMax) 配置：兼容 Anthropic + OpenAI 两套协议
  minimaxKey: process.env.ANTHROPIC_API_KEY || process.env.MINIMAX_API_KEY || '',
  anthropicBaseUrl:
    process.env.ANTHROPIC_BASE_URL || 'https://api.minimaxi.com/anthropic',
  openaiBaseUrl: process.env.OPENAI_BASE_URL || 'https://api.minimaxi.com/v1',
  nodeEnv: process.env.NODE_ENV || 'development',
  chatWindowSize: 20,
};

// 内存会话存储 - sessionId -> ChatMessage[]
const sessions = new Map<string, import('../types').ChatMessage[]>();

export function getSession(sessionId: string): import('../types').ChatMessage[] {
  let arr = sessions.get(sessionId);
  if (!arr) {
    arr = [];
    sessions.set(sessionId, arr);
  }
  return arr;
}

export function trimSession(arr: import('../types').ChatMessage[]): void {
  while (arr.length > config.chatWindowSize) {
    arr.shift();
  }
}
