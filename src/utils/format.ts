import type { DurationMeta } from '../types';

export function formatRuDate(isoDate: string | null): string {
  if (!isoDate) return 'Не опубликовано';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatDuration(duration: DurationMeta): string {
  const action = duration.kind === 'watch' ? 'просмотр' : 'чтение';
  return `${duration.minutes} мин · ${action}`;
}

export function pluralizeRu(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}
