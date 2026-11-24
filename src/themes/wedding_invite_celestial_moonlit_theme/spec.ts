import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 26 - Celestial Moonlit (Starry Night Celestial).
 * Written in the stars: deep indigo cards, a crescent moon over twinkling constellations, hanging star charms, a moonlit lotus pond and a glowing Om.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "celestial-moonlit",
  "name": "Celestial Moonlit",
  "palette": {
    "stage": "#0A0F2A",
    "paper": "#111842",
    "paper2": "#0D1335",
    "ink": "#E3E6F5",
    "accent": "#C9C2F0",
    "gold1": "#F2EED8",
    "gold2": "#C9C2A0",
    "gold3": "#8A8468",
    "feature": "#2A1A5E",
    "featureInk": "#F2EED8",
    "bloom": "#A8B4F0",
    "leaf": "#4A6B7A",
    "dark": true
  },
  "fonts": {
    "google": "family=Cinzel&family=Petit+Formal+Script&family=Cormorant+Garamond:ital@0;1&family=Raleway",
    "display": "'Cinzel', 'Cormorant Garamond', serif",
    "script": "'Petit Formal Script', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Raleway', system-ui, sans-serif"
  },
  "mandalas": [
    "sunburst",
    "lotus",
    "paisley"
  ],
  "hanging": "stars",
  "corner": "none",
  "pattern": "dots",
  "frame": "gold",
  "signature": "moonStars",
  "emblem": "om",
  "couple": "reception",
  "scenes": [
    "hero",
    "saveDate",
    "invite",
    "events",
    "couple",
    "monogram",
    "countdown",
    "rsvp"
  ],
  "signature2": "lotusPond",
  "copy": {
    "featureTitle": "Written in the Stars"
  }
};

export default spec;
