import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 19 - Lavender Twilight (Lavender Evening Soirée).
 * A lavender soirée: crystal pendants, a candle-lit chandelier, rose corners, embossed swirls and a draped welcome under a rose arch.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "lavender-twilight",
  "name": "Lavender Twilight",
  "palette": {
    "stage": "#E6DDF3",
    "paper": "#FCFAFF",
    "paper2": "#F1EBFA",
    "ink": "#4A3A66",
    "accent": "#6E4FA3",
    "gold1": "#EADDB8",
    "gold2": "#BFA46A",
    "gold3": "#85703E",
    "feature": "#4A3A66",
    "featureInk": "#F4EBFF",
    "bloom": "#C9A8E8",
    "leaf": "#7E9A8A"
  },
  "fonts": {
    "google": "family=Bellefair&family=Parisienne&family=Cormorant+Garamond:ital@0;1&family=Mulish",
    "display": "'Bellefair', 'Cormorant Garamond', serif",
    "script": "'Parisienne', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Mulish', system-ui, sans-serif"
  },
  "mandalas": [
    "lotus",
    "paisley",
    "medallion"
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
    "welcome",
    "invite",
    "events",
    "monogram",
    "saveDate",
    "countdown",
    "rsvp"
  ]
};

export default spec;
