import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 21 - Mughal Garden (Charbagh Garden Heritage).
 * A charbagh garden in sage and rose: cypress rows around a playing fountain, carved jaali, rose corners and lanterns beneath arched panels.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "mughal-garden",
  "name": "Mughal Garden",
  "palette": {
    "stage": "#DCE3D0",
    "paper": "#FBF7EA",
    "paper2": "#EEF0E1",
    "ink": "#2E3B2A",
    "accent": "#3D5A3A",
    "gold1": "#EEDCA6",
    "gold2": "#BE9E52",
    "gold3": "#836A2A",
    "feature": "#6B2A2A",
    "featureInk": "#F6E7C6",
    "bloom": "#E8A8A8",
    "leaf": "#4A6B3A"
  },
  "fonts": {
    "google": "family=Cinzel&family=Great+Vibes&family=Amiri:ital@0;1&family=Lato",
    "display": "'Cinzel', 'Cormorant Garamond', serif",
    "script": "'Great Vibes', cursive",
    "body": "'Amiri', Georgia, serif",
    "sans": "'Lato', system-ui, sans-serif"
  },
  "mandalas": [
    "temple",
    "medallion",
    "paisley"
  ],
  "hanging": "lantern",
  "corner": "roses",
  "pattern": "lattice",
  "frame": "double",
  "signature": "cypress",
  "emblem": "ganeshaMark",
  "couple": "welcome",
  "scenes": [
    "hero",
    "invite",
    "couple",
    "events",
    "feature",
    "list",
    "countdown",
    "rsvp"
  ],
  "signature2": "jaali"
};

export default spec;
