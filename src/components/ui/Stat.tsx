import clsx from 'clsx';

interface StatProps {
  label: string;
  value: string | number;
  delta?: number;
  unit?: string;
  className?: string;
}

export function Stat({ label, value, delta, unit, className }: StatProps) {
  return (
    <div className={clsx('panel p-4', className)}>
      <div className="stat-label">{label}</div>
      <div className="flex items-baseline gap-2 mt-2">
        <div className="font-mono text-2xl text-text-primary">{value}</div>
        {unit && <div className="font-mono text-xs text-text-secondary">{unit}</div>}
      </div>
      {typeof delta === 'number' && (
        <div
          className={clsx(
            'font-mono text-xs mt-1',
            delta >= 0 ? 'text-brand-tech-green' : 'text-brand-china-red',
          )}
        >
          {delta >= 0 ? '+' : ''}
          {delta.toFixed(2)}
        </div>
      )}
    </div>
  );
}