import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 25 - Frosted Silver Winter (Winter Ice & Silver).
 * A winter wedding in ice blue and silver: drifting snowflakes, crystal pendants, ivory rose corners, a chandelier and a frosted monogram.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "frosted-silver",
  "name": "Frosted Silver Winter",
  "palette": {
    "stage": "#DDE7F0",
    "paper": "#FAFCFF",
    "paper2": "#EEF4FA",
    "ink": "#33475B",
    "accent": "#4A6D8C",
    "gold1": "#FFFFFF",
    "gold2": "#B8C4D0",
    "gold3": "#7A8A9A",
    "feature": "#2E4A66",
    "featureInk": "#EAF2FA",
    "bloom": "#CFE0F0",
    "leaf": "#8AA6A0"
  },
  "fonts": {
    "google": "family=Forum&family=Rouge+Script&family=Cormorant+Garamond:ital@0;1&family=Work+Sans",
    "display": "'Forum', 'Cormorant Garamond', serif",
    "script": "'Rouge Script', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Work Sans', system-ui, sans-serif"
  },
  "mandalas": [
    "medallion",
    "sunburst",
    "lotus"
  ],
  "hanging": "crystal",
  "corner": "roses",
  "pattern": "swirl",
  "frame": "gold",
  "signature": "snowflakes",
  "emblem": "monogram",
  "couple": "champagne",
  "scenes": [
    "hero",
    "invite",
    "welcome",
    "events",
    "saveDate",
    "monogram",
    "countdown",
    "rsvp"
  ],
  "signature2": "chandelier",
  "copy": {
    "featureTitle": "Winter Vows"
  }
};

export default spec;
