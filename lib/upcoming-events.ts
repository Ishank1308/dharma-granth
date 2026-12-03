import { FESTIVAL_DATES } from '@/data/festival-dates';
import { EKADASHI_DATES } from '@/data/ekadashi-dates';

/**
 * The next few Hindu festivals and Ekadashis, merged from the two dated calendars the site
 * already publishes (data/festival-dates.ts and data/ekadashi-dates.ts). Shown beside the
 * chapter reader on wide screens (ReaderSideRails), loaded only there, after the page is idle.
 * Dates are the widely published ones for India; the panel asks readers to confirm locally.
 */
export interface UpcomingEvent {
  nameHi: string;
  nameEn: string;
  /** ISO date, local calendar day. */
  date: string;
  daysAway: number;
  href: string;
  kind: 'festival' | 'ekadashi';
}

function daysFrom(todayUtc: number, iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - todayUtc) / 86_400_000);
}

/** "उत्पन्ना एकादशी (Utpanna Ekadashi)" → Hindi and English halves. */
function splitName(name: string): { hi: string; en: string } {
  const m = /^(.*?)\s*\((.*)\)\s*$/.exec(name);
  return m ? { hi: m[1].trim(), en: m[2].trim() } : { hi: name, en: name };
}

export function upcomingEvents(count = 5, from: Date = new Date()): UpcomingEvent[] {
  const todayUtc = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const events: UpcomingEvent[] = [];
  for (const f of FESTIVAL_DATES) {
    const daysAway = daysFrom(todayUtc, f.date);
    if (daysAway < 0) continue;
    events.push({
      nameHi: f.nameHindi ?? f.name,
      nameEn: f.name,
      date: f.date,
      daysAway,
      href: f.festivalId ? `/festivals/${f.festivalId}/` : '/panchang/calendar/',
      kind: 'festival',
    });
  }
  for (const e of EKADASHI_DATES) {
    const daysAway = daysFrom(todayUtc, e.dateEn);
    if (daysAway < 0) continue;
    const { hi, en } = splitName(e.name);
    // A festival on the same day (Gita Jayanti falls on Mokshada Ekadashi): one row naming both.
    const sameDay = events.find((f) => f.kind === 'festival' && f.date === e.dateEn);
    if (sameDay) {
      const enShort = en.split('/')[0].trim();
      if (!sameDay.nameEn.includes(enShort)) sameDay.nameEn = `${sameDay.nameEn} · ${enShort.replace(/ Ekadashi$/, '')} Ekadashi`;
      continue;
    }
    events.push({ nameHi: hi, nameEn: en, date: e.dateEn, daysAway, href: '/panchang/ekadashi/', kind: 'ekadashi' });
  }
  events.sort((a, b) => a.daysAway - b.daysAway);
  return events.slice(0, count);
}
