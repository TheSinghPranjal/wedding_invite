import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 12 - Royal Ruby Temple (Temple Ruby & Brass).
 * A ruby-and-brass temple invitation: swinging temple bells, a tiered gopuram, kolam patterns and rich brocade paper for a deeply traditional wedding.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "royal-ruby-temple",
  "name": "Royal Ruby Temple",
  "palette": {
    "stage": "#4A0A14",
    "paper": "#FFF4E6",
    "paper2": "#FBE6D4",
    "ink": "#4A0A14",
    "accent": "#9B111E",
    "gold1": "#FFE3A0",
    "gold2": "#D4A23A",
    "gold3": "#946A1C",
    "feature": "#9B111E",
    "featureInk": "#FFE9C2",
    "bloom": "#E46A6A",
    "leaf": "#3F6B3A"
  },
  "fonts": {
    "google": "family=Rozha+One&family=Great+Vibes&family=Crimson+Text:ital@0;1&family=Mukta",
    "display": "'Rozha One', 'Cormorant Garamond', serif",
    "script": "'Great Vibes', cursive",
    "body": "'Crimson Text', Georgia, serif",
    "sans": "'Mukta', system-ui, sans-serif"
  },
  "mandalas": [
    "temple",
    "sunburst",
    "lotus"
  ],
  "hanging": "bells",
  "corner": "marigold",
  "pattern": "brocade",
  "frame": "double",
  "signature": "gopuram",
  "emblem": "ganesha",
  "couple": "wedding",
  "scenes": [
    "hero",
    "feature",
    "family",
    "events",
    "couple",
    "saveDate",
    "countdown",
    "rsvp"
  ],
  "signature2": "kolam"
};

export default spec;
