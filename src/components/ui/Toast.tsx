import { useToast } from '../../contexts/ToastContext';
import clsx from 'clsx';

export function ToastHost() {
  const { items, remove } = useToast();
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {items.map((it) => (
        <div
          key={it.id}
          className={clsx(
            'pointer-events-auto px-4 py-3 rounded-md border font-mono text-xs min-w-[260px] max-w-md shadow-lg',
            it.kind === 'error' && 'bg-brand-china-red/15 border-brand-china-red text-brand-china-red',
            it.kind === 'success' && 'bg-brand-tech-green/15 border-brand-tech-green text-brand-tech-green',
            it.kind === 'info' && 'bg-bg-elevated border-border-subtle text-text-primary',
          )}
          onClick={() => remove(it.id)}
        >
          {it.message}
        </div>
      ))}
    </div>
  );
}