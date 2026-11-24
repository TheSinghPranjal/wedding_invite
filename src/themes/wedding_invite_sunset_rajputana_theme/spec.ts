import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 14 - Sunset Rajputana (Desert Palace Sunset).
 * Desert-sunset terracotta and rose: a parade of caparisoned elephants, a palace skyline, marigold corners and lanterns over warm sandstone paper.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "sunset-rajputana",
  "name": "Sunset Rajputana",
  "palette": {
    "stage": "#E9A178",
    "paper": "#FFF3E8",
    "paper2": "#FCE3D3",
    "ink": "#5C2A1E",
    "accent": "#C04A2E",
    "gold1": "#FAD99A",
    "gold2": "#D99A4A",
    "gold3": "#9C5E28",
    "feature": "#C04A2E",
    "featureInk": "#FFF0DE",
    "bloom": "#F2A7A0",
    "leaf": "#6E8A4A"
  },
  "fonts": {
    "google": "family=Cinzel&family=Sacramento&family=Libre+Baskerville:ital@0;1&family=Karla",
    "display": "'Cinzel', 'Cormorant Garamond', serif",
    "script": "'Sacramento', cursive",
    "body": "'Libre Baskerville', Georgia, serif",
    "sans": "'Karla', system-ui, sans-serif"
  },
  "mandalas": [
    "sunburst",
    "medallion",
    "temple"
  ],
  "hanging": "lantern",
  "corner": "marigold",
  "pattern": "scale",
  "frame": "gold",
  "signature": "elephants",
  "emblem": "ganeshaMark",
  "couple": "welcome",
  "scenes": [
    "hero",
    "invite",
    "couple",
    "events",
    "feature",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "signature2": "palace"
};

export default spec;
