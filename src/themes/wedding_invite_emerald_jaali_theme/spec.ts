import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 11 - Emerald Jaali (Mughal Emerald Lattice).
 * Carved-jaali heritage in emerald and ivory: lattice screens, Mughal cypress gardens with a playing fountain, temple mandalas and lantern light.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "emerald-jaali",
  "name": "Emerald Jaali",
  "palette": {
    "stage": "#0E3B2E",
    "paper": "#F5F1E3",
    "paper2": "#E8EFE4",
    "ink": "#1F3A2E",
    "accent": "#0F5C45",
    "gold1": "#F1DFA0",
    "gold2": "#C9A24A",
    "gold3": "#8E6B24",
    "feature": "#0F5C45",
    "featureInk": "#F5E9C4",
    "bloom": "#E7B8C2",
    "leaf": "#2F6B4A"
  },
  "fonts": {
    "google": "family=Marcellus&family=Italianno&family=Cormorant:ital@0;1&family=Jost",
    "display": "'Marcellus', 'Cormorant Garamond', serif",
    "script": "'Italianno', cursive",
    "body": "'Cormorant', Georgia, serif",
    "sans": "'Jost', system-ui, sans-serif"
  },
  "mandalas": [
    "temple",
    "medallion",
    "lotus"
  ],
  "hanging": "lantern",
  "corner": "leaves",
  "pattern": "lattice",
  "frame": "gold",
  "signature": "jaali",
  "emblem": "ganeshaMark",
  "couple": "mehendi",
  "scenes": [
    "hero",
    "blessing",
    "feature",
    "events",
    "couple",
    "invite",
    "countdown",
    "rsvp"
  ],
  "signature2": "cypress"
};

export default spec;
