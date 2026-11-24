import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 16 - Art Deco Noir (Gatsby Black & Gold).
 * Gatsby glamour in black and gold: geometric deco frames, a radiating fan, crystal pendants, a chandelier and a bold monogram.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "art-deco-gold",
  "name": "Art Deco Noir",
  "palette": {
    "stage": "#0D0D0D",
    "paper": "#141414",
    "paper2": "#1C1C1C",
    "ink": "#EDE3C8",
    "accent": "#D9B45A",
    "gold1": "#F8E6A8",
    "gold2": "#D4AF37",
    "gold3": "#8C6C1E",
    "feature": "#0B3B33",
    "featureInk": "#F8E6A8",
    "bloom": "#E9CFA0",
    "leaf": "#4F6B5A",
    "dark": true
  },
  "fonts": {
    "google": "family=Poiret+One&family=Monsieur+La+Doulaise&family=Cormorant+Garamond:ital@0;1&family=Josefin+Sans",
    "display": "'Poiret One', 'Cormorant Garamond', serif",
    "script": "'Monsieur La Doulaise', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Josefin Sans', system-ui, sans-serif"
  },
  "mandalas": [
    "sunburst",
    "temple",
    "medallion"
  ],
  "hanging": "crystal",
  "corner": "deco",
  "pattern": "deco",
  "frame": "deco",
  "signature": "decoFan",
  "emblem": "monogram",
  "couple": "reception",
  "scenes": [
    "hero",
    "invite",
    "monogram",
    "events",
    "feature",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "signature2": "chandelier",
  "copy": {
    "featureTitle": "A Grand Celebration"
  }
};

export default spec;
