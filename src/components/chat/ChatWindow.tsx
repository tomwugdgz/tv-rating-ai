import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

// 滚动容器
export function ChatWindow({ children }: Props) {
  return (
    <div className="flex-1 overflow-y-auto pr-2 mb-4 min-h-[400px] max-h-[calc(100vh-360px)]">
      {children}
    </div>
  );
}