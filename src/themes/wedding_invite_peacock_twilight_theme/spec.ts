import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 13 - Peacock Twilight (Twilight Teal & Feathers).
 * Twilight teal and violet with peacock feathers fanning across the cards, star charms that twinkle, paisley paper and a glowing Om medallion.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "peacock-twilight",
  "name": "Peacock Twilight",
  "palette": {
    "stage": "#0F2A3A",
    "paper": "#123447",
    "paper2": "#0E2B3B",
    "ink": "#E3EEEA",
    "accent": "#7FD1C3",
    "gold1": "#F2E1A6",
    "gold2": "#CFAE5A",
    "gold3": "#8E7030",
    "feature": "#3B1F5C",
    "featureInk": "#F2E1A6",
    "bloom": "#9BC9E3",
    "leaf": "#2F8A7A",
    "dark": true
  },
  "fonts": {
    "google": "family=Cormorant+SC&family=Mrs+Saint+Delafield&family=Cormorant+Garamond:ital@0;1&family=Quicksand",
    "display": "'Cormorant SC', 'Cormorant Garamond', serif",
    "script": "'Mrs Saint Delafield', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Quicksand', system-ui, sans-serif"
  },
  "mandalas": [
    "paisley",
    "lotus",
    "medallion"
  ],
  "hanging": "stars",
  "corner": "none",
  "pattern": "paisley",
  "frame": "gold",
  "signature": "peacockFeather",
  "emblem": "om",
  "couple": "sangeet",
  "scenes": [
    "hero",
    "invite",
    "events",
    "feature",
    "couple",
    "list",
    "countdown",
    "rsvp"
  ],
  "signature2": "moonStars"
};

export default spec;
