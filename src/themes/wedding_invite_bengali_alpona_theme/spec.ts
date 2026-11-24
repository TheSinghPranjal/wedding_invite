import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 22 - Bengali Alpona (Lal-Paar Bengali).
 * Lal-paar red and white: alpona drawn around every card, temple bells, lotus corners and a kalash, for a Bengali biye.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "bengali-alpona",
  "name": "Bengali Alpona",
  "palette": {
    "stage": "#B71C1C",
    "paper": "#FFFBF5",
    "paper2": "#FDEFE6",
    "ink": "#5A1010",
    "accent": "#B71C1C",
    "gold1": "#F8D98A",
    "gold2": "#D4A23A",
    "gold3": "#8E6A1E",
    "feature": "#B71C1C",
    "featureInk": "#FFFFFF",
    "bloom": "#F06A6A",
    "leaf": "#3F6B3A"
  },
  "fonts": {
    "google": "family=Rozha+One&family=Kaushan+Script&family=Noto+Serif:ital@0;1&family=Hind",
    "display": "'Rozha One', 'Cormorant Garamond', serif",
    "script": "'Kaushan Script', cursive",
    "body": "'Noto Serif', Georgia, serif",
    "sans": "'Hind', system-ui, sans-serif"
  },
  "mandalas": [
    "lotus",
    "sunburst",
    "temple"
  ],
  "hanging": "bells",
  "corner": "lotus",
  "pattern": "dots",
  "frame": "double",
  "signature": "alpona",
  "emblem": "om",
  "couple": "wedding",
  "scenes": [
    "hero",
    "feature",
    "family",
    "events",
    "couple",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "signature2": "kalash",
  "copy": {
    "featureTitle": "Shubho Bibaho"
  }
};

export default spec;
