import { Card } from '../ui/Card';

interface Props {
  drivers: string[];
}

export function DriverList({ drivers }: Props) {
  return (
    <Card title="AI 驱动因素" subtitle="影响该时段收视的关键变量">
      <ol className="space-y-2">
        {drivers.map((d, i) => (
          <li
            key={i}
            className="flex items-start gap-3 p-3 bg-bg-surface border border-border-subtle rounded-md"
          >
            <span className="font-mono text-xs text-brand-china-red shrink-0 mt-0.5">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="text-sm text-text-primary leading-relaxed">{d}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}