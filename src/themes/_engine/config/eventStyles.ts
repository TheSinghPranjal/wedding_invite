import type { ComponentType } from 'react';
import type { WeddingEvent } from '../../../data/weddingData';
import type { MandalaKind } from '../art/Mandala';
import {
  HaldiDecor, HaldiHero, MehendiDecor, MehendiHero, SangeetDecor, SangeetHero, WeddingDecor, WeddingHero,
  ReceptionDecor, ReceptionHero, EngagementDecor, EngagementHero, CustomDecor, CustomHero,
} from '../scenes/EventArt';

/** Per-event identity layered on top of the theme palette. `surface` picks which theme colour the card uses. */
export interface EventStyle {
  title: string;
  tagline: string;
  surface: 'paper' | 'paper2' | 'feature';
  titleTop: string;
  wipe: MandalaKind;
  Decor: ComponentType;
  Hero: ComponentType;
}

export const eventStyles: Record<WeddingEvent['theme'], EventStyle> = {
  haldi: { title: 'Haldi Celebration', tagline: 'A DAY FILLED WITH HAPPINESS AND BLESSINGS', surface: 'paper', titleTop: 'max(15%, 26cqw)', wipe: 'sunburst', Decor: HaldiDecor, Hero: HaldiHero },
  mehendi: { title: 'Mehendi', tagline: 'A BEAUTIFUL CELEBRATION OF TRADITION', surface: 'paper2', titleTop: 'max(9%, 30cqw)', wipe: 'paisley', Decor: MehendiDecor, Hero: MehendiHero },
  sangeet: { title: 'Sangeet', tagline: 'AN EVENING OF MUSIC, DANCE & CELEBRATION', surface: 'feature', titleTop: 'max(19%, 34cqw)', wipe: 'lotus', Decor: SangeetDecor, Hero: SangeetHero },
  wedding: { title: 'The Wedding', tagline: '', surface: 'paper', titleTop: 'max(10%, 28cqw)', wipe: 'temple', Decor: WeddingDecor, Hero: WeddingHero },
  reception: { title: 'The Reception', tagline: 'A CELEBRATION OF LOVE AND TOGETHERNESS', surface: 'paper2', titleTop: 'max(12%, 34cqw)', wipe: 'medallion', Decor: ReceptionDecor, Hero: ReceptionHero },
  engagement: { title: 'The Engagement', tagline: 'A PROMISE OF FOREVER', surface: 'paper', titleTop: 'max(10%, 30cqw)', wipe: 'lotus', Decor: EngagementDecor, Hero: EngagementHero },
  custom: { title: 'Celebration', tagline: 'JOIN US FOR A SPECIAL OCCASION', surface: 'paper2', titleTop: 'max(15%, 34cqw)', wipe: 'paisley', Decor: CustomDecor, Hero: CustomHero },
};

export const styleFor = (ev: WeddingEvent): EventStyle => {
  const s = eventStyles[ev.theme] ?? eventStyles.custom;
  return { ...s, title: ev.title ?? s.title, tagline: ev.tagline ?? s.tagline };
};
/** Solid colour (CSS) of an event card, for the transitions between scenes. */
export const surfaceVar = (ev: WeddingEvent) => `var(--${styleFor(ev).surface === 'feature' ? 'feature' : styleFor(ev).surface})`;
