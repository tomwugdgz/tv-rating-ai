import { useEffect, useState } from 'react';

export function Header() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="h-14 px-6 border-b border-border-subtle bg-bg-elevated flex items-center justify-between">
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
          Broadcast Intelligence
        </span>
        <span className="chip chip-green">LIVE</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="font-mono text-sm text-text-primary">
          {now.toLocaleDateString('zh-CN')} {now.toLocaleTimeString('zh-CN')}
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-tech-green animate-pulse" />
          <span className="font-mono text-xs text-text-secondary">System OK</span>
        </div>
      </div>
    </header>
  );
}