/** Shared types for printable / shareable wedding card invitations. */

export type CardLayout =
  | 'classic' | 'arch' | 'photoTop' | 'photoFull' | 'monogram'
  | 'editorial' | 'ticket' | 'calendar' | 'polaroid' | 'itinerary';

export type CardFrame = 'none' | 'thin' | 'double' | 'deco' | 'ornate' | 'scallop' | 'jharokha';

export type CardMotif =
  | 'none' | 'mandala' | 'lotus' | 'peacock' | 'florals' | 'toran' | 'palace'
  | 'moon' | 'leaves' | 'paisley' | 'diyas' | 'kalash' | 'rings' | 'bells';

export type CardPattern = 'none' | 'jaali' | 'dots' | 'stripes' | 'silk' | 'grid' | 'damask';

export type CardParticles = 'none' | 'petals' | 'sparkles' | 'stars' | 'confetti' | 'hearts' | 'marigold' | 'lanterns';

export type FontPreset = 'royal' | 'classic' | 'modern' | 'romantic' | 'desi' | 'poster';

export type CardCategory =
  | 'Traditional' | 'Royal' | 'Floral' | 'Minimal' | 'Photo' | 'Save the Date' | 'Regional' | 'Playful';

export interface CardPalette {
  /** Background gradient start / end */
  bg1: string;
  bg2: string;
  /** Main text colour */
  ink: string;
  /** Ornaments, frames, highlights */
  accent: string;
  /** Secondary text */
  muted: string;
}

export interface CardDesign {
  id: string;
  name: string;
  category: CardCategory;
  layout: CardLayout;
  frame: CardFrame;
  motif: CardMotif;
  pattern: CardPattern;
  particles: CardParticles;
  palette: CardPalette;
  fonts: FontPreset;
  /** Unsplash photo id for photo-led layouts */
  photo?: string;
  /** Moving gold-foil sheen across the card */
  shimmer?: boolean;
  /** Small label on the gallery tile, e.g. 'Bestseller' */
  badge?: string;
}

export interface CardEvent {
  name: string;
  date: string;
  time: string;
}

/** Everything a guest reads on the card - edited in the Card Studio. */
export interface CardDetails {
  bride: string;
  groom: string;
  /** YYYY-MM-DD */
  date: string;
  time: string;
  venue: string;
  city: string;
  blessing: string;
  hosts: string;
  message: string;
  events: CardEvent[];
}

/** Studio-only overrides of a design's look. */
export interface CardStyleOverrides {
  palette?: CardPalette;
  fonts?: FontPreset;
  particles?: CardParticles;
}
