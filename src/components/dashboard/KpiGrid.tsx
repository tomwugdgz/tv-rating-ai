import { useMemo } from 'react';
import { Stat } from '../ui/Stat';
import type { DataBundle } from '../../types';
import { formatMentions } from '../../lib/format';

interface KpiGridProps {
  bundle: DataBundle | null;
}

export function KpiGrid({ bundle }: KpiGridProps) {
  const stats = useMemo(() => {
    if (!bundle) {
      return [
        { label: '在线频道', value: '—' },
        { label: '节目总数', value: '—' },
        { label: '省级覆盖', value: '—' },
        { label: '舆情提及', value: '—' },
        { label: '黄金档收视', value: '—' },
        { label: '市场份额', value: '—' },
      ];
    }
    const totalLiveRating = bundle.channels.reduce((s, c) => s + c.liveRating, 0);
    const totalShare = bundle.channels.reduce((s, c) => s + c.share, 0);
    const primePrograms = bundle.programs.filter(
      (p) => p.startTime >= '19:00' && p.startTime <= '22:30',
    );
    const primeAvg = primePrograms.length
      ? primePrograms.reduce((s, p) => s + p.rating, 0) / primePrograms.length
      : 0;
    const totalMentions = bundle.sentiment.reduce((s, x) => s + x.mentions, 0);
    return [
      { label: '在线频道', value: bundle.channels.length, unit: '个' },
      { label: '节目总数', value: bundle.programs.length, unit: '档' },
      { label: '省级覆盖', value: bundle.regions.length, unit: '省级' },
      { label: '舆情提及', value: formatMentions(totalMentions), unit: '次' },
      { label: '黄金档均收视', value: primeAvg.toFixed(2) },
      { label: '总市场份额', value: totalShare.toFixed(1), unit: '%' },
    ];
  }, [bundle]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((s, i) => (
        <Stat key={i} label={s.label} value={s.value} unit={s.unit} />
      ))}
    </div>
  );
}