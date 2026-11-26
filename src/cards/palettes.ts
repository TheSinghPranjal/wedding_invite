import type { CardPalette } from './types';

const p = (bg1: string, bg2: string, ink: string, accent: string, muted: string): CardPalette => ({ bg1, bg2, ink, accent, muted });

/** Named palettes - designs pick one, the studio lets guests swap them. */
export const palettes = {
  ivoryGold: p('#fffaf0', '#f3e4c4', '#5b1520', '#b08a3a', '#7a5a3a'),
  maroonGold: p('#6b1424', '#3d0a14', '#f6e7b8', '#d6b25e', '#e6cfa0'),
  emeraldGold: p('#1f5a47', '#0f3328', '#f6e7b8', '#d6b25e', '#cfe3d6'),
  royalBlue: p('#13235a', '#070d2b', '#f4e6c0', '#d9b45a', '#b9c3e6'),
  blush: p('#fff3f0', '#f6d9d3', '#7a2e3a', '#c7826f', '#9a6a66'),
  sage: p('#f4f6ef', '#dfe7d6', '#2f4a3a', '#7d9a6c', '#5c6d5a'),
  marigold: p('#fff1cf', '#f8c95a', '#7a1d10', '#d2491c', '#8a4a1c'),
  haldi: p('#fff8d6', '#f6dc6a', '#5a3b00', '#c47f00', '#7a5a10'),
  lavender: p('#f6f1fb', '#ddd0ee', '#3e2a5c', '#9b7fc6', '#6e5c86'),
  midnight: p('#14122b', '#05040f', '#f3ead2', '#cfae63', '#a9a3c7'),
  ruby: p('#9c1b2e', '#4f0815', '#fff0d6', '#f0c36a', '#f3cfb5'),
  peacock: p('#0b5563', '#062a33', '#f6ecd0', '#d8b45a', '#a8d5d4'),
  champagne: p('#fbf7f0', '#efe6d6', '#3a3128', '#a8916a', '#7d7266'),
  monochrome: p('#ffffff', '#f2f2f2', '#1b1b1b', '#1b1b1b', '#6b6b6b'),
  terracotta: p('#f7e6d8', '#e7bca0', '#5a2618', '#b2532d', '#7d4a36'),
  mint: p('#effaf5', '#cfeee0', '#1f4a3d', '#3c9b7a', '#4e7366'),
  rose: p('#5a1530', '#2c0817', '#ffe3ec', '#f2a7bf', '#f0c9d6'),
  sepia: p('#f4ead8', '#dcc8a4', '#3e2c1c', '#8a6a3e', '#6b5a44'),
  coral: p('#fff4ec', '#ffd2bd', '#4b1d2a', '#ef6f5e', '#8a4c4c'),
  kasavu: p('#fffdf6', '#f5eedb', '#3a2b10', '#c9a02c', '#6e5a2c'),
  pichwai: p('#0d3b3a', '#062221', '#fbe9c6', '#f0a05a', '#cde3d2'),
  dusk: p('#f9e1d7', '#9d6b8a', '#2b1530', '#ffd27a', '#4a2c48'),
  paper: p('#fbf6ea', '#efe3c8', '#232323', '#c4302b', '#555555'),
  sky: p('#eef4fb', '#cfe0f3', '#1c2d4a', '#4f7fc0', '#4a5a72'),
} satisfies Record<string, CardPalette>;

export type PaletteName = keyof typeof palettes;
