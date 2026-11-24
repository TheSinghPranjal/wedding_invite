import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 24 - Vintage Sepia Heritage (Old-World Letterpress).
 * An heirloom letterpress invitation in sepia ink on aged paper: old-world type, paisley paper, a palace etching and lanterns in burnished brass.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "vintage-sepia",
  "name": "Vintage Sepia Heritage",
  "palette": {
    "stage": "#D9C7A8",
    "paper": "#F4EAD5",
    "paper2": "#EADBC0",
    "ink": "#4A3622",
    "accent": "#6B4A2A",
    "gold1": "#E2CFA0",
    "gold2": "#A88A55",
    "gold3": "#6E5530",
    "feature": "#4A3622",
    "featureInk": "#F4EAD5",
    "bloom": "#C9A08A",
    "leaf": "#7A7A52"
  },
  "fonts": {
    "google": "family=IM+Fell+English+SC&family=Pinyon+Script&family=IM+Fell+English:ital@0;1&family=Courier+Prime",
    "display": "'IM Fell English SC', 'Cormorant Garamond', serif",
    "script": "'Pinyon Script', cursive",
    "body": "'IM Fell English', Georgia, serif",
    "sans": "'Courier Prime', system-ui, sans-serif"
  },
  "mandalas": [
    "medallion",
    "paisley",
    "temple"
  ],
  "hanging": "lantern",
  "corner": "leaves",
  "pattern": "paisley",
  "frame": "double",
  "signature": "palace",
  "emblem": "ganesha",
  "couple": "champagne",
  "scenes": [
    "hero",
    "family",
    "invite",
    "events",
    "saveDate",
    "couple",
    "countdown",
    "rsvp"
  ]
};

export default spec;
