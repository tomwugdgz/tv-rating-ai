import { useEffect, useRef, useState } from 'react';

// 轮询 hook，间隔可配
export function usePolling<T>(fn: () => Promise<T>, intervalMs: number, enabled = true): {
  data: T | null;
  tick: number;
} {
  const [data, setData] = useState<T | null>(null);
  const [tick, setTick] = useState(0);
  const running = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    const run = async () => {
      if (running.current) return;
      running.current = true;
      try {
        const result = await fn();
        if (!cancelled) setData(result);
      } catch {
        // 静默失败，由调用方处理
      } finally {
        running.current = false;
        setTick((t) => t + 1);
      }
    };

    run();
    const t = setInterval(run, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intervalMs, enabled]);

  return { data, tick };
}