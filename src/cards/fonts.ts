import type { FontPreset } from './types';

interface FontSet { display: string; script: string; body: string }

/** Font families per preset (loaded from Google Fonts in index.html). */
export const fontPresets: Record<FontPreset, FontSet & { label: string }> = {
  royal: { label: 'Royal', display: "'Cinzel', serif", script: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif" },
  classic: { label: 'Classic', display: "'Playfair Display', serif", script: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif" },
  modern: { label: 'Modern', display: "'Italiana', serif", script: "'Italiana', serif", body: "'Inter', sans-serif" },
  romantic: { label: 'Romantic', display: "'Marcellus', serif", script: "'Pinyon Script', cursive", body: "'Cormorant Garamond', serif" },
  desi: { label: 'Desi', display: "'Yatra One', serif", script: "'Yatra One', serif", body: "'Cormorant Garamond', serif" },
  poster: { label: 'Poster', display: "'Bebas Neue', sans-serif", script: "'Great Vibes', cursive", body: "'Inter', sans-serif" },
};
