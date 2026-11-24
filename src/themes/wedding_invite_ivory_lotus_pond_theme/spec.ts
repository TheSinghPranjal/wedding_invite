import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 07 - Ivory Lotus Pond (Serene Sage & Lotus).
 * A calm ivory-and-sage invitation: a turning lotus emblem, floating diyas, lotus-cluster corners and a still lotus pond at the foot of every card.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "ivory-lotus-pond",
  "name": "Ivory Lotus Pond",
  "palette": {
    "stage": "#E3ECE2",
    "paper": "#FBFAF4",
    "paper2": "#EEF3E8",
    "ink": "#3E5446",
    "accent": "#2F6B5A",
    "gold1": "#ECDDA8",
    "gold2": "#C9A85C",
    "gold3": "#9C7A3A",
    "feature": "#2F6B5A",
    "featureInk": "#F4EFD8",
    "bloom": "#F2B8C6",
    "leaf": "#6E9A6A"
  },
  "fonts": {
    "google": "family=Cinzel&family=Great+Vibes&family=Cormorant+Garamond:ital@0;1&family=Josefin+Sans",
    "display": "'Cinzel', 'Cormorant Garamond', serif",
    "script": "'Great Vibes', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Josefin Sans', system-ui, sans-serif"
  },
  "mandalas": [
    "lotus",
    "medallion",
    "paisley"
  ],
  "hanging": "diya",
  "corner": "lotus",
  "pattern": "scale",
  "frame": "gold",
  "signature": "lotusPond",
  "emblem": "lotus",
  "couple": "champagne",
  "scenes": [
    "hero",
    "blessing",
    "invite",
    "list",
    "events",
    "couple",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "copy": {
    "featureTitle": "Shubh Vivah"
  }
};

export default spec;
