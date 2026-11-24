import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 17 - Banarasi Silk (Magenta Brocade).
 * Woven like a Banarasi saree: magenta and gold brocade paper, temple bells, rose corners, paisley mandalas and a palace skyline in gold zari.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "banarasi-silk",
  "name": "Banarasi Silk",
  "palette": {
    "stage": "#6A0F3A",
    "paper": "#FFF5EC",
    "paper2": "#FCE8F0",
    "ink": "#4A0C2A",
    "accent": "#A3195B",
    "gold1": "#FCE2A0",
    "gold2": "#D8A63E",
    "gold3": "#956A1E",
    "feature": "#A3195B",
    "featureInk": "#FFE9B8",
    "bloom": "#F07AA8",
    "leaf": "#4E7A3A"
  },
  "fonts": {
    "google": "family=Cinzel&family=Alex+Brush&family=Cormorant+Garamond:ital@0;1&family=Poppins",
    "display": "'Cinzel', 'Cormorant Garamond', serif",
    "script": "'Alex Brush', cursive",
    "body": "'Cormorant Garamond', Georgia, serif",
    "sans": "'Poppins', system-ui, sans-serif"
  },
  "mandalas": [
    "paisley",
    "temple",
    "sunburst"
  ],
  "hanging": "bells",
  "corner": "roses",
  "pattern": "brocade",
  "frame": "double",
  "signature": "palace",
  "emblem": "om",
  "couple": "wedding",
  "scenes": [
    "hero",
    "feature",
    "functions",
    "events",
    "saveDate",
    "couple",
    "countdown",
    "rsvp"
  ]
};

export default spec;
