import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 18 - Kerala Kasavu (Coastal Kerala Gold).
 * Kasavu-saree cream with a woven gold border: coconut palms, hanging brass diyas, kolam loops and a kalash, for a coastal South Indian wedding.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "kerala-kasavu",
  "name": "Kerala Kasavu",
  "palette": {
    "stage": "#EDE6D2",
    "paper": "#FFFDF5",
    "paper2": "#F7F1DF",
    "ink": "#3B3A2A",
    "accent": "#2E5A2A",
    "gold1": "#F2DC9A",
    "gold2": "#C9A23E",
    "gold3": "#8C6C1E",
    "feature": "#2E5A2A",
    "featureInk": "#FFF7DA",
    "bloom": "#F5D76E",
    "leaf": "#3F7A3A"
  },
  "fonts": {
    "google": "family=Philosopher&family=Satisfy&family=Spectral:ital@0;1&family=Manrope",
    "display": "'Philosopher', 'Cormorant Garamond', serif",
    "script": "'Satisfy', cursive",
    "body": "'Spectral', Georgia, serif",
    "sans": "'Manrope', system-ui, sans-serif"
  },
  "mandalas": [
    "lotus",
    "temple",
    "medallion"
  ],
  "hanging": "diya",
  "corner": "leaves",
  "pattern": "stripes",
  "frame": "kasavu",
  "signature": "palms",
  "emblem": "kalash",
  "couple": "champagne",
  "scenes": [
    "hero",
    "blessing",
    "invite",
    "events",
    "couple",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "signature2": "kolam",
  "copy": {
    "featureTitle": "Mangalyam"
  }
};

export default spec;
