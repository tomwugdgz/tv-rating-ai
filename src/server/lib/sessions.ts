import { getSession, trimSession } from '../config';
import type { ChatMessage } from '../../types';

// 简化会话工具（已并入 config.ts 中的 getSession / trimSession）
export function appendMessage(sessionId: string, msg: ChatMessage): ChatMessage[] {
  const arr = getSession(sessionId);
  arr.push(msg);
  trimSession(arr);
  return arr;
}

export function getHistory(sessionId: string): ChatMessage[] {
  return [...getSession(sessionId)];
}