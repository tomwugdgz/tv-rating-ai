import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { uuid } from '../lib/format';

export interface ToastItem {
  id: string;
  kind: 'info' | 'error' | 'success';
  message: string;
}

interface ToastCtx {
  items: ToastItem[];
  push: (kind: ToastItem['kind'], message: string) => void;
  remove: (id: string) => void;
}

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const push = useCallback((kind: ToastItem['kind'], message: string) => {
    const id = uuid();
    setItems((prev) => [...prev, { id, kind, message }]);
    setTimeout(() => setItems((prev) => prev.filter((it) => it.id !== id)), 4200);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  return (
    <Ctx.Provider value={{ items, push, remove }}>{children}</Ctx.Provider>
  );
}

export function useToast(): ToastCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}