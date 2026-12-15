export type TimePhase = 'morning' | 'day' | 'night';

export function detectLocalTimePhase(date: Date = new Date()): TimePhase {
  const hour = date.getHours();
  if (hour >= 6 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'day';
  return 'night';
}

export function formatLocalTimeBadge(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const PHASE_META: Record<
  TimePhase,
  {
    labelTh: string;
    labelEn: string;
    timeRange: string;
    isDarkText: boolean;
  }
> = {
  morning: {
    labelTh: 'เช้า',
    labelEn: 'Morning',
    timeRange: '06:00 – 11:59',
    isDarkText: true,
  },
  day: {
    labelTh: 'กลางวัน',
    labelEn: 'Daylight',
    timeRange: '12:00 – 17:59',
    isDarkText: true,
  },
  night: {
    labelTh: 'กลางคืน',
    labelEn: 'Midnight',
    timeRange: '18:00 – 05:59',
    isDarkText: false,
  },
};
