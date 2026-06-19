import { useState } from 'react';

interface Props {
  onSend: (text: string) => Promise<void>;
  disabled: boolean;
}

export function InputBox({ onSend, disabled }: Props) {
  const [text, setText] = useState('');

  const submit = async () => {
    const t = text.trim();
    if (!t || disabled) return;
    setText('');
    await onSend(t);
  };

  return (
    <div className="border-t border-border-subtle pt-4 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        disabled={disabled}
        placeholder="问点什么，比如：'今晚黄金档收视策略' 或 'Z世代偏好分析'"
        className="flex-1 bg-bg-surface border border-border-subtle rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-brand-tech-green"
      />
      <button onClick={submit} disabled={disabled || !text.trim()} className="btn-primary">
        {disabled ? '发送中…' : '发送'}
      </button>
    </div>
  );
}