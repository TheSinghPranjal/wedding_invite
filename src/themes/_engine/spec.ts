import type { MandalaKind } from './art/Mandala';

/** Colours become CSS custom properties on the theme root, so every SVG and scene adapts without code changes. */
export interface Palette {
  /** stage background around the card (desktop) and transition base */
  stage: string;
  /** main card paper */
  paper: string;
  /** secondary card paper (alternate scenes, panels) */
  paper2: string;
  /** body text */
  ink: string;
  /** headings / names */
  accent: string;
  /** metallic gradient stops: light → mid → deep */
  gold1: string;
  gold2: string;
  gold3: string;
  /** a bold contrast colour used for the "feature" card (like Theme 6's maroon Sangeet panel) */
  feature: string;
  /** text colour on the feature colour */
  featureInk: string;
  /** soft flower tint (plumes, petals) */
  bloom: string;
  /** leaf green (or any foliage tone) */
  leaf: string;
  /** true when paper is dark: lighter grain, light buttons */
  dark?: boolean;
}

export interface Fonts {
  /** Google Fonts css2 query, e.g. 'family=Marcellus&family=Parisienne' */
  google: string;
  display: string;
  script: string;
  body: string;
  sans: string;
}

export type HangingKind = 'lantern' | 'pendant' | 'bells' | 'marigold' | 'crystal' | 'stars' | 'diya' | 'none';
export type CornerKind = 'whiteFloral' | 'roses' | 'marigold' | 'lotus' | 'leaves' | 'deco' | 'none';
export type PatternKind = 'scale' | 'lattice' | 'swirl' | 'dots' | 'paisley' | 'stripes' | 'brocade' | 'deco' | 'kolam' | 'none';
export type FrameKind = 'gold' | 'double' | 'deco' | 'kasavu' | 'none';
export type Signature =
  | 'lotusPond' | 'elephants' | 'gopuram' | 'palms' | 'cypress' | 'moonStars' | 'decoFan' | 'alpona'
  | 'kolam' | 'jaali' | 'peacockFeather' | 'chandelier' | 'snowflakes' | 'kalash' | 'palace' | 'drapes';
export type CoupleStyle = 'wedding' | 'welcome' | 'champagne' | 'haldi' | 'mehendi' | 'sangeet' | 'engagement' | 'reception' | 'custom';

/** Scenes the engine can play, in any order. Events expand to one scene per weddingData event. */
export type SceneId = 'hero' | 'functions' | 'family' | 'invite' | 'blessing' | 'feature' | 'list' | 'events' | 'saveDate' | 'couple' | 'monogram' | 'welcome' | 'finale' | 'countdown' | 'rsvp';

export interface ThemeSpec {
  /** CSS-safe short key; also the scroll-progress / data attribute key */
  key: string;
  name: string;
  palette: Palette;
  fonts: Fonts;
  /** two or three mandala families used for side ornaments and crops */
  mandalas: [MandalaKind, MandalaKind, MandalaKind?];
  hanging: HangingKind;
  corner: CornerKind;
  pattern: PatternKind;
  frame: FrameKind;
  /** signature artwork placed in the hero / couple / feature scenes */
  signature: Signature;
  /** secondary motif for variety */
  signature2?: Signature;
  /** hero centre-piece */
  emblem: 'ganesha' | 'ganeshaMark' | 'om' | 'monogram' | 'kalash' | 'lotus';
  couple: CoupleStyle;
  /** story order */
  scenes: SceneId[];
  /** optional copy overrides (never facts: dates, venues etc. always come from weddingData) */
  copy?: { heroLine?: string; featureTitle?: string; featureLine?: string; welcome?: string };
  /** background music override */
  music?: string;
}

const pv = (k: string, v: string) => [`--${k}`, v] as const;
export const cssVars = (s: ThemeSpec): Record<string, string> => Object.fromEntries([
  pv('stage', s.palette.stage), pv('paper', s.palette.paper), pv('paper2', s.palette.paper2), pv('ink', s.palette.ink), pv('accent', s.palette.accent),
  pv('gold1', s.palette.gold1), pv('gold2', s.palette.gold2), pv('gold3', s.palette.gold3), pv('feature', s.palette.feature), pv('feature-ink', s.palette.featureInk),
  pv('bloom', s.palette.bloom), pv('leaf', s.palette.leaf),
  pv('f-display', s.fonts.display), pv('f-script', s.fonts.script), pv('f-body', s.fonts.body), pv('f-sans', s.fonts.sans),
  pv('grain', s.palette.dark ? '.18' : '.45'),
]);
