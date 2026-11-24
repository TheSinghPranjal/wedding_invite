import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 10 - Rose Quartz Garden (Blush Romantic Florals).
 * Soft rose-quartz romance: rose-cluster corners, crystal pendants catching the light, embossed swirls and a draped welcome under a rose arch.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "rose-quartz-garden",
  "name": "Rose Quartz Garden",
  "palette": {
    "stage": "#F6DDE0",
    "paper": "#FFF7F6",
    "paper2": "#FBE9EA",
    "ink": "#6B3A44",
    "accent": "#B4536A",
    "gold1": "#F3D6A4",
    "gold2": "#D3A25E",
    "gold3": "#9E7038",
    "feature": "#B4536A",
    "featureInk": "#FFF1F1",
    "bloom": "#E8A0B0",
    "leaf": "#7C9A72"
  },
  "fonts": {
    "google": "family=Playfair+Display&family=Allura&family=EB+Garamond:ital@0;1&family=Raleway",
    "display": "'Playfair Display', 'Cormorant Garamond', serif",
    "script": "'Allura', cursive",
    "body": "'EB Garamond', Georgia, serif",
    "sans": "'Raleway', system-ui, sans-serif"
  },
  "mandalas": [
    "medallion",
    "lotus",
    "paisley"
  ],
  "hanging": "crystal",
  "corner": "roses",
  "pattern": "swirl",
  "frame": "gold",
  "signature": "chandelier",
  "emblem": "monogram",
  "couple": "engagement",
  "scenes": [
    "hero",
    "invite",
    "welcome",
    "events",
    "saveDate",
    "monogram",
    "finale",
    "countdown",
    "rsvp"
  ],
  "copy": {
    "featureTitle": "Forever Begins"
  }
};

export default spec;
