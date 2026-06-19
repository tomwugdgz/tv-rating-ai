import { useCallback, useState } from 'react';
import { api } from '../lib/api';
import { uuid } from '../lib/format';
import type { ChatMessage } from '../types';

interface UseChatResult {
  sessionId: string;
  messages: ChatMessage[];
  sending: boolean;
  send: (text: string) => Promise<void>;
  clear: () => void;
}

export function useChat(): UseChatResult {
  const [sessionId] = useState(() => uuid());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sending) return;
      const userMsg: ChatMessage = { role: 'user', content: trimmed, ts: new Date().toISOString() };
      setMessages((prev) => [...prev, userMsg]);
      setSending(true);
      try {
        const res = await api.chat({ sessionId, message: trimmed });
        const modelMsg: ChatMessage = {
          role: 'model',
          content: res.reply,
          ts: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, modelMsg]);
      } catch (e) {
        const errMsg: ChatMessage = {
          role: 'model',
          content: `[系统] 请求失败：${e instanceof Error ? e.message : '未知错误'}`,
          ts: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, errMsg]);
      } finally {
        setSending(false);
      }
    },
    [sessionId, sending],
  );

  const clear = useCallback(() => setMessages([]), []);

  return { sessionId, messages, sending, send, clear };
}