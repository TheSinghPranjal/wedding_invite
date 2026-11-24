import weddingData, { type WeddingEvent } from '../../../data/weddingData';
import { dateParts, formatLongDate, formatTime, formatWeekday } from '../lib/dates';

/** All scene copy derives from weddingData; anything missing reads "to be announced" — nothing is invented. */
export const couple = () => {
  const { bride, groom } = weddingData;
  const full = (p: { firstName: string; lastName: string }) => [p.firstName, p.lastName].filter(Boolean).join(' ');
  return { bride: bride.firstName, groom: groom.firstName, brideFull: full(bride), groomFull: full(groom) };
};

/** "Mr. A & Mrs. B" from family entries, or '' when none are configured. */
export const parentsOf = (side: 'bride' | 'groom') => weddingData[side].family.map((f) => f.name).filter(Boolean).join(' & ');

export const timeOf = () => (/^\d{2}:\d{2}$/.test(weddingData.ceremonyTime) ? formatTime(weddingData.ceremonyTime) : '');

export const venueOf = () => {
  const { venue } = weddingData;
  return { name: venue.name, addr: [venue.address, venue.city].filter(Boolean).join(', '), maps: venue.mapsUrl };
};

export const weddingDate = () => {
  const p = dateParts(weddingData.weddingDate);
  return p ? { ...p, caps: `${p.day} ${p.month} ${p.year}`, weekdayCap: p.weekday.charAt(0) + p.weekday.slice(1).toLowerCase() } : null;
};

export const eventDate = (ev: WeddingEvent) => (ev.date ? `${formatWeekday(ev.date)}, ${formatLongDate(ev.date)}` : 'Date to be announced');
export const eventDateShort = (ev: WeddingEvent) => (ev.date ? formatLongDate(ev.date).toUpperCase() : 'DATE TO BE ANNOUNCED');
export const eventPlace = (ev: WeddingEvent) => {
  const { venue } = weddingData;
  const name = ev.venue || venue.name;
  const addr = ev.address || (ev.venue ? '' : [venue.address, venue.city].filter(Boolean).join(', '));
  return [name, addr].filter(Boolean).join(', ') || 'Venue to be announced';
};
export const eventTime = (ev: WeddingEvent) => {
  const start = ev.time || (ev.theme === 'wedding' ? weddingData.ceremonyTime : '');
  if (!start) return 'Time to be announced';
  return ev.endTime ? `${formatTime(start)} – ${formatTime(ev.endTime)}` : formatTime(start);
};
export const findEvent = (theme: WeddingEvent['theme']) => weddingData.events.find((e) => e.theme === theme);
