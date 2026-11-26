import weddingData from '../data/weddingData';
import type { CardDetails } from './types';

/** Card text seeded from the single wedding configuration. */
export const defaultCardDetails: CardDetails = {
  bride: weddingData.bride.firstName,
  groom: weddingData.groom.firstName,
  date: weddingData.weddingDate,
  time: weddingData.ceremonyTime,
  venue: weddingData.venue.name,
  city: weddingData.venue.city,
  blessing: weddingData.blessings.line1,
  hosts: weddingData.blessings.line2,
  message: 'request the pleasure of your company to celebrate their wedding',
  events: weddingData.events.slice(0, 4).map((e) => ({ name: e.name, date: e.date, time: e.time })),
};
