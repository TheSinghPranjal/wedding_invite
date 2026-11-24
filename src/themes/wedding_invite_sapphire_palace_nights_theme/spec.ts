import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 09 - Sapphire Palace Nights (Midnight Navy & Gold).
 * A midnight-sapphire evening invitation in antique gold: lattice-patterned cards, glowing lanterns, a palace skyline and a crystal chandelier over the couple.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "sapphire-palace-nights",
  "name": "Sapphire Palace Nights",
  "palette": {
    "stage": "#0B1530",
    "paper": "#13214A",
    "paper2": "#0F1B3D",
    "ink": "#E8E1CC",
    "accent": "#E6C66E",
    "gold1": "#F6E3A1",
    "gold2": "#D4AF37",
    "gold3": "#9C7A2A",
    "feature": "#6E1430",
    "featureInk": "#F6E3A1",
    "bloom": "#E8B4C0",
    "leaf": "#4C7A6A",
    "dark": true
  },
  "fonts": {
    "google": "family=Cinzel&family=Pinyon+Script&family=Cormorant+Garamond:ital@0;1&family=Montserrat",
    "display": "'Cinzel', 'Cormorant Garamond', serif",
    "script": "'Pinyon Script', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Montserrat', system-ui, sans-serif"
  },
  "mandalas": [
    "lotus",
    "sunburst",
    "temple"
  ],
  "hanging": "lantern",
  "corner": "none",
  "pattern": "lattice",
  "frame": "double",
  "signature": "palace",
  "emblem": "ganesha",
  "couple": "reception",
  "scenes": [
    "hero",
    "invite",
    "feature",
    "list",
    "events",
    "saveDate",
    "couple",
    "monogram",
    "countdown",
    "rsvp"
  ],
  "signature2": "chandelier"
};

export default spec;
