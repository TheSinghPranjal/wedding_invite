import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 08 - Marigold Mehfil (Festive Haldi Brights).
 * Sunshine-saffron festivity: marigold strings swaying from the top, a brass kalash, caparisoned elephants and a magenta feature card for the big day.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "marigold-mehfil",
  "name": "Marigold Mehfil",
  "palette": {
    "stage": "#F6C55A",
    "paper": "#FFF7E3",
    "paper2": "#FFEBC4",
    "ink": "#5A2A0A",
    "accent": "#B8410E",
    "gold1": "#FFE08A",
    "gold2": "#E8A324",
    "gold3": "#A8661A",
    "feature": "#C2185B",
    "featureInk": "#FFF1D6",
    "bloom": "#F59A1E",
    "leaf": "#4E7A2E"
  },
  "fonts": {
    "google": "family=Yatra+One&family=Kaushan+Script&family=Lora:ital@0;1&family=Poppins",
    "display": "'Yatra One', 'Cormorant Garamond', serif",
    "script": "'Kaushan Script', cursive",
    "body": "'Lora', Georgia, serif",
    "sans": "'Poppins', system-ui, sans-serif"
  },
  "mandalas": [
    "sunburst",
    "temple",
    "medallion"
  ],
  "hanging": "marigold",
  "corner": "marigold",
  "pattern": "paisley",
  "frame": "double",
  "signature": "elephants",
  "emblem": "ganeshaMark",
  "couple": "haldi",
  "scenes": [
    "hero",
    "functions",
    "feature",
    "events",
    "couple",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "signature2": "kalash"
};

export default spec;
