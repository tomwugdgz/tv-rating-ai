import { ChatWindow } from '../components/chat/ChatWindow';
import { MessageList } from '../components/chat/MessageList';
import { InputBox } from '../components/chat/InputBox';
import { Card } from '../components/ui/Card';
import { useChat } from '../hooks/useChat';

export function Chat() {
  const { messages, sending, send, clear } = useChat();

  return (
    <div className="h-full flex flex-col gap-4">
      <div>
        <h1 className="font-display text-2xl text-text-primary tracking-tightish">广电 AI 导师</h1>
        <p className="text-xs text-text-secondary mt-1">
          行业洞察 · 排播建议 · 受众分析 · 多轮上下文（滑动窗口 20 条）
        </p>
      </div>

      <Card
        title="对话"
        subtitle={`消息数 ${messages.length} / 20`}
        action={
          <button onClick={clear} className="btn-secondary text-xs font-mono">
            清空
          </button>
        }
        className="flex-1 flex flex-col min-h-0"
      >
        <ChatWindow>
          <MessageList messages={messages} />
        </ChatWindow>
        <InputBox onSend={send} disabled={sending} />
      </Card>
    </div>
  );
}