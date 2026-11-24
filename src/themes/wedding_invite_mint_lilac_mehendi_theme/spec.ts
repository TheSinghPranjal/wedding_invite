import type { ThemeSpec } from '../_engine/spec';

/**
 * Theme 15 - Mint & Lilac Mehendi (Pastel Mehendi).
 * A fresh pastel invitation in mint and lilac: soft pendant lights, leafy corners, dotted paper, a brass kalash and a playful monogram finale.
 * Everything visual is configured here; the shared InviteEngine (src/themes/_engine) supplies the scroll story,
 * scenes, transitions, countdown, RSVP and music. Wedding facts always come from src/data/weddingData.ts.
 */
const spec: ThemeSpec = {
  "key": "mint-lilac-mehendi",
  "name": "Mint & Lilac Mehendi",
  "palette": {
    "stage": "#DDEFE6",
    "paper": "#FBFDF9",
    "paper2": "#EAF5EE",
    "ink": "#3D5A4C",
    "accent": "#6B5BA6",
    "gold1": "#EADCB0",
    "gold2": "#C2A867",
    "gold3": "#8A7440",
    "feature": "#8E7CC3",
    "featureInk": "#FFFFFF",
    "bloom": "#C9B6E4",
    "leaf": "#7DB59A"
  },
  "fonts": {
    "google": "family=Josefin+Sans&family=Dancing+Script&family=Lora:ital@0;1&family=Nunito",
    "display": "'Josefin Sans', 'Cormorant Garamond', serif",
    "script": "'Dancing Script', cursive",
    "body": "'Lora', Georgia, serif",
    "sans": "'Nunito', system-ui, sans-serif"
  },
  "mandalas": [
    "paisley",
    "medallion",
    "lotus"
  ],
  "hanging": "pendant",
  "corner": "leaves",
  "pattern": "dots",
  "frame": "none",
  "signature": "kalash",
  "emblem": "lotus",
  "couple": "mehendi",
  "scenes": [
    "hero",
    "list",
    "events",
    "couple",
    "saveDate",
    "monogram",
    "countdown",
    "rsvp"
  ],
  "copy": {
    "featureTitle": "Shubh Vivah"
  }
};

export default spec;
