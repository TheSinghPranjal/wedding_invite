/** Date helpers for card text. Dates are 'YYYY-MM-DD' and read as local calendar days. */

export function parseDay(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

export interface DateParts {
  weekday: string;
  day: string;
  month: string;
  monthShort: string;
  year: string;
  /** e.g. 04 · 02 · 2027 */
  dotted: string;
  /** e.g. Thursday, 4 February 2027 */
  long: string;
}

export function dateParts(iso: string): DateParts | null {
  const d = parseDay(iso);
  if (!d) return null;
  const f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-IN', o);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return {
    weekday: f({ weekday: 'long' }),
    day: dd,
    month: f({ month: 'long' }),
    monthShort: f({ month: 'short' }).toUpperCase(),
    year: String(d.getFullYear()),
    dotted: `${dd} · ${mm} · ${d.getFullYear()}`,
    long: f({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

/** 'HH:mm' -> '7:30 PM'; free text passes through. */
export function formatTime(time: string): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!m) return time;
  const h = Number(m[1]);
  return `${h % 12 || 12}:${m[2]} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Month grid (weeks of day numbers, null for padding), Monday-first. */
export function monthGrid(iso: string): (number | null)[][] {
  const d = parseDay(iso);
  if (!d) return [];
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const cells: (number | null)[] = Array((first.getDay() + 6) % 7).fill(null);
  for (let i = 1; i <= days; i++) cells.push(i);
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

export const initial = (name: string) => name.trim().charAt(0).toUpperCase() || '·';
