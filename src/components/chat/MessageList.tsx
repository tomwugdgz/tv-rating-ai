import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import type { ChatMessage } from '../../types';
import { formatTimeHM } from '../../lib/format';

interface Props {
  messages: ChatMessage[];
}

export function MessageList({ messages }: Props) {
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  if (messages.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-text-secondary text-sm gap-2">
        <div className="font-display">您好，我是广电 AI 导师</div>
        <div className="text-xs">可以问我关于收视预测、排播策略、受众分析等问题</div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {messages.map((m, i) => (
        <div
          key={i}
          className={clsx('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}
        >
          <div
            className={clsx(
              'max-w-[80%] rounded-lg px-4 py-2.5',
              m.role === 'user'
                ? 'bg-brand-china-red text-white'
                : 'bg-bg-surface border border-border-subtle text-text-primary',
            )}
          >
            <div className="text-xs font-mono opacity-70 mb-1">
              {m.role === 'user' ? 'USER' : 'AI'} · {formatTimeHM(m.ts)}
            </div>
            <div className="text-sm whitespace-pre-wrap leading-relaxed">{m.content}</div>
          </div>
        </div>
      ))}
      <div ref={bottom} />
    </div>
  );
}