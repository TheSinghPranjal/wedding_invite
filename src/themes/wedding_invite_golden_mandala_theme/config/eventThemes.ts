import type { ComponentType } from 'react';
import type { WeddingEvent } from '../../../data/weddingData';
import type { MandalaKind } from '../art/Mandala';
import {
  HaldiDecor, HaldiHero, MehendiDecor, MehendiHero, SangeetDecor, SangeetHero, WeddingDecor, WeddingHero,
  ReceptionDecor, ReceptionHero, EngagementDecor, EngagementHero, CustomDecor, CustomHero,
} from '../scenes/EventArt';

export interface EventStyle {
  title: string;
  tagline: string;
  /** card background */
  bg: string;
  /** stage background around the card (desktop) */
  stage: string;
  /** colours the radial transitions blend between */
  edgeTop: string;
  edgeBottom: string;
  ink: string;
  accent: string;
  heading: string;
  /** details panel fill */
  panel: string;
  /** dark cards use light buttons */
  dark: boolean;
  titleTop: string;
  wipe: MandalaKind;
  ring: string;
  Decor: ComponentType;
  Hero: ComponentType;
}

/** One entry per event type; unknown / custom events fall back to `custom`. The shared EventScene supplies layout, timeline and details. */
export const eventStyles: Record<WeddingEvent['theme'], EventStyle> = {
  haldi: { title: 'Haldi Celebration', tagline: 'A DAY FILLED WITH HAPPINESS AND BLESSINGS', bg: 'linear-gradient(180deg,#FFF6D8,#FBE09A 60%,#F4C35A)', stage: 'linear-gradient(180deg,#FBE6A8,#EE9B2A)', edgeTop: '#FFF6D8', edgeBottom: '#F4C35A', ink: '#5A3A0A', accent: '#C86A12', heading: '#B5650E', panel: 'rgba(255,250,232,.86)', dark: false, titleTop: '15%', wipe: 'sunburst', ring: '#DEA52F', Decor: HaldiDecor, Hero: HaldiHero },
  mehendi: { title: 'Mehendi', tagline: 'A BEAUTIFUL CELEBRATION OF TRADITION', bg: 'linear-gradient(180deg,#FBFAF2,#EEF0E2 60%,#DDE2CB)', stage: 'linear-gradient(180deg,#EEF0E2,#C9D2B4)', edgeTop: '#FBFAF2', edgeBottom: '#DDE2CB', ink: '#454A2C', accent: '#8C9876', heading: '#585B39', panel: 'rgba(253,252,245,.88)', dark: false, titleTop: '9%', wipe: 'paisley', ring: '#C6A052', Decor: MehendiDecor, Hero: MehendiHero },
  sangeet: { title: 'Sangeet Ceremony', tagline: 'AN EVENING OF MUSIC, DANCE & CELEBRATION', bg: 'radial-gradient(ellipse at 50% 30%, #8C1A3F, #790B32 55%, #4A1024)', stage: 'linear-gradient(180deg,#5A0B26,#2E0716)', edgeTop: '#8C1A3F', edgeBottom: '#4A1024', ink: '#F6DFC2', accent: '#DEA52F', heading: '#F7E2B8', panel: 'rgba(74,16,36,.78)', dark: true, titleTop: '19%', wipe: 'lotus', ring: '#DEA52F', Decor: SangeetDecor, Hero: SangeetHero },
  wedding: { title: 'The Wedding Ceremony', tagline: '', bg: '#FFFBF0', stage: 'radial-gradient(ellipse at 50% 30%, #FFF9EF, #F6E2D6)', edgeTop: '#FFFBF0', edgeBottom: '#FFFBF0', ink: '#5A0B26', accent: '#790B32', heading: '#790B32', panel: 'rgba(255,251,240,.9)', dark: false, titleTop: '13%', wipe: 'temple', ring: '#C6A052', Decor: WeddingDecor, Hero: WeddingHero },
  reception: { title: 'The Reception', tagline: 'A CELEBRATION OF LOVE AND TOGETHERNESS', bg: 'linear-gradient(180deg,#FDF4D8,#FBEFCF 70%,#E9C9A2)', stage: 'radial-gradient(ellipse at 50% 30%, #FFF6DA, #F2DDB2)', edgeTop: '#FDF4D8', edgeBottom: '#E9C9A2', ink: '#4A1024', accent: '#790B32', heading: '#6E1430', panel: 'rgba(253,246,226,.9)', dark: false, titleTop: '12%', wipe: 'medallion', ring: '#C6A052', Decor: ReceptionDecor, Hero: ReceptionHero },
  engagement: { title: 'The Engagement', tagline: 'A PROMISE OF FOREVER', bg: 'linear-gradient(180deg,#FFFDF7,#FBEDEA 60%,#F3DCD8)', stage: 'linear-gradient(180deg,#FBEDEA,#E9C3C3)', edgeTop: '#FFFDF7', edgeBottom: '#F3DCD8', ink: '#5A3A30', accent: '#B07A7E', heading: '#B8892E', panel: 'rgba(255,253,247,.88)', dark: false, titleTop: '10%', wipe: 'lotus', ring: '#C6A052', Decor: EngagementDecor, Hero: EngagementHero },
  custom: { title: 'Celebration', tagline: 'JOIN US FOR A SPECIAL OCCASION', bg: 'linear-gradient(180deg,#FFFDF7,#FBF1DE)', stage: 'linear-gradient(180deg,#FBF1DE,#F3E4C4)', edgeTop: '#FFFDF7', edgeBottom: '#FBF1DE', ink: '#6E5220', accent: '#B2862F', heading: '#B2862F', panel: 'rgba(255,253,247,.9)', dark: false, titleTop: '15%', wipe: 'paisley', ring: '#C6A052', Decor: CustomDecor, Hero: CustomHero },
};

export const styleFor = (ev: WeddingEvent): EventStyle => {
  const s = eventStyles[ev.theme] ?? eventStyles.custom;
  const c = ev.themeConfig;
  return { ...s, title: ev.title ?? s.title, tagline: ev.tagline ?? s.tagline, bg: c?.background ?? s.bg, ink: c?.ink ?? s.ink, accent: c?.accent ?? s.accent };
};
