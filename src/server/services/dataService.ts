import { CHANNELS, PROGRAMS, REGIONS, SENTIMENT } from '../../data';
import type { DataBundle } from '../../types';

// 静态数据加载与返回（预留运行时增强位）
export function loadData(): DataBundle {
  return {
    channels: CHANNELS,
    programs: PROGRAMS,
    regions: REGIONS,
    sentiment: SENTIMENT,
    generatedAt: new Date().toISOString(),
  };
}