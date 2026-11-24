import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 23 - Temple Kolam (South Indian Temple).
 * A South Indian temple morning in mustard and maroon: a gopuram, kolam drawn in gold, brass diyas, a kasavu border and marigold corners.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "temple-kolam",
  "name": "Temple Kolam",
  "palette": {
    "stage": "#7A3B12",
    "paper": "#FFF7E3",
    "paper2": "#FCEBC8",
    "ink": "#3E1F0B",
    "accent": "#7A1F1F",
    "gold1": "#FFE08A",
    "gold2": "#D69A2D",
    "gold3": "#8E5E14",
    "feature": "#7A1F1F",
    "featureInk": "#FFE8B0",
    "bloom": "#F59A1E",
    "leaf": "#3F6B2A"
  },
  "fonts": {
    "google": "family=Marcellus&family=Yesteryear&family=Crimson+Pro:ital@0;1&family=Mukta",
    "display": "'Marcellus', 'Cormorant Garamond', serif",
    "script": "'Yesteryear', cursive",
    "body": "'Crimson Pro', Georgia, serif",
    "sans": "'Mukta', system-ui, sans-serif"
  },
  "mandalas": [
    "temple",
    "lotus",
    "sunburst"
  ],
  "hanging": "diya",
  "corner": "marigold",
  "pattern": "kolam",
  "frame": "kasavu",
  "signature": "gopuram",
  "emblem": "kalash",
  "couple": "wedding",
  "scenes": [
    "hero",
    "blessing",
    "feature",
    "events",
    "couple",
    "list",
    "countdown",
    "rsvp"
  ],
  "signature2": "kolam",
  "copy": {
    "featureTitle": "Kalyanam"
  }
};

export default spec;
