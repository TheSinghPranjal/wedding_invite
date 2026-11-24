import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 20 - Champagne Minimal (Modern Minimal).
 * Quiet modern luxury: white and champagne cards with fine gold frames, a single carved jaali, a refined monogram and generous space.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "champagne-minimal",
  "name": "Champagne Minimal",
  "palette": {
    "stage": "#F2EEE6",
    "paper": "#FFFFFF",
    "paper2": "#F8F5EF",
    "ink": "#3A352C",
    "accent": "#8C7853",
    "gold1": "#EFE3C6",
    "gold2": "#C9B07A",
    "gold3": "#8F7646",
    "feature": "#3A352C",
    "featureInk": "#F2EEE6",
    "bloom": "#EBD9CF",
    "leaf": "#9AA58C"
  },
  "fonts": {
    "google": "family=Tenor+Sans&family=Allura&family=Cormorant+Garamond:ital@0;1&family=Inter",
    "display": "'Tenor Sans', 'Cormorant Garamond', serif",
    "script": "'Allura', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Inter', system-ui, sans-serif"
  },
  "mandalas": [
    "medallion",
    "lotus",
    "sunburst"
  ],
  "hanging": "none",
  "corner": "none",
  "pattern": "none",
  "frame": "gold",
  "signature": "jaali",
  "emblem": "monogram",
  "couple": "champagne",
  "scenes": [
    "hero",
    "invite",
    "saveDate",
    "events",
    "monogram",
    "finale",
    "countdown",
    "rsvp"
  ]
};

export default spec;
