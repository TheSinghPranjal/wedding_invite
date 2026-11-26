import { palettes, type PaletteName } from './palettes';
import { photos } from './photos';
import type { CardCategory, CardDesign, CardLayout } from './types';

type Options = Partial<Omit<CardDesign, 'id' | 'name' | 'category' | 'layout' | 'palette'>>;

const DEFAULTS = { frame: 'thin', motif: 'none', pattern: 'none', particles: 'none', fonts: 'classic' } as const;

function design(id: string, name: string, category: CardCategory, layout: CardLayout, palette: PaletteName, opts: Options = {}): CardDesign {
  return { ...DEFAULTS, ...opts, id, name, category, layout, palette: palettes[palette] };
}

/**
 * The card collection. Each design is a recipe of reusable layers
 * (layout + frame + motif + pattern + particles + palette + fonts).
 * Add a line here and it appears in the gallery and the studio.
 */
export const cardDesigns: CardDesign[] = [
  // Traditional
  design('shubh-vivah-mandala', 'Shubh Vivah Mandala', 'Traditional', 'classic', 'maroonGold', { frame: 'ornate', motif: 'mandala', pattern: 'jaali', particles: 'sparkles', fonts: 'royal', shimmer: true, badge: 'Bestseller' }),
  design('kalash-blessings', 'Kalash Blessings', 'Traditional', 'classic', 'ivoryGold', { frame: 'double', motif: 'kalash', pattern: 'damask', particles: 'petals', fonts: 'royal' }),
  design('marigold-toran', 'Marigold Toran', 'Traditional', 'arch', 'marigold', { frame: 'thin', motif: 'toran', particles: 'marigold', fonts: 'classic', badge: 'New' }),
  design('temple-bells', 'Temple Bells', 'Traditional', 'classic', 'ruby', { frame: 'double', motif: 'bells', pattern: 'jaali', particles: 'sparkles', fonts: 'royal' }),
  design('diya-night', 'Diya Night', 'Traditional', 'classic', 'midnight', { frame: 'ornate', motif: 'diyas', particles: 'sparkles', fonts: 'royal', shimmer: true }),
  design('haldi-sunshine', 'Haldi Sunshine', 'Traditional', 'itinerary', 'haldi', { frame: 'scallop', motif: 'toran', particles: 'marigold', fonts: 'desi' }),
  design('paisley-heirloom', 'Paisley Heirloom', 'Traditional', 'monogram', 'terracotta', { frame: 'double', motif: 'paisley', pattern: 'damask', fonts: 'royal' }),
  design('lotus-pond', 'Lotus Pond', 'Traditional', 'arch', 'blush', { frame: 'jharokha', motif: 'lotus', particles: 'petals', fonts: 'romantic' }),

  // Royal
  design('rajwada-palace', 'Rajwada Palace', 'Royal', 'arch', 'royalBlue', { frame: 'jharokha', motif: 'palace', pattern: 'jaali', particles: 'stars', fonts: 'royal', shimmer: true, badge: 'Luxe' }),
  design('heirloom-zardozi', 'Heirloom Zardozi', 'Royal', 'classic', 'ruby', { frame: 'ornate', motif: 'mandala', pattern: 'damask', particles: 'sparkles', fonts: 'royal', shimmer: true, badge: 'Luxe' }),
  design('sangemarmar-inlay', 'Sangemarmar Inlay', 'Royal', 'arch', 'champagne', { frame: 'jharokha', motif: 'florals', pattern: 'jaali', fonts: 'royal' }),
  design('emerald-durbar', 'Emerald Durbar', 'Royal', 'monogram', 'emeraldGold', { frame: 'deco', motif: 'mandala', pattern: 'jaali', particles: 'sparkles', fonts: 'royal', shimmer: true }),
  design('peacock-throne', 'Peacock Throne', 'Royal', 'classic', 'peacock', { frame: 'ornate', motif: 'peacock', pattern: 'damask', particles: 'sparkles', fonts: 'royal', shimmer: true }),
  design('gilded-ballroom', 'Gilded Ballroom', 'Royal', 'monogram', 'midnight', { frame: 'deco', motif: 'none', pattern: 'stripes', particles: 'sparkles', fonts: 'modern', shimmer: true }),
  design('lantern-courtyard', 'Lantern Courtyard', 'Royal', 'arch', 'maroonGold', { frame: 'jharokha', motif: 'palace', particles: 'lanterns', fonts: 'royal' }),

  // Floral
  design('paper-blossom', 'Paper Blossom', 'Floral', 'classic', 'blush', { frame: 'thin', motif: 'florals', particles: 'petals', fonts: 'romantic', badge: 'Bestseller' }),
  design('bougainvillea', 'Bougainvillea Blossom', 'Floral', 'arch', 'coral', { frame: 'none', motif: 'florals', particles: 'petals', fonts: 'romantic' }),
  design('botanical-sage', 'Botanical Sage', 'Floral', 'classic', 'sage', { frame: 'thin', motif: 'leaves', particles: 'petals', fonts: 'modern' }),
  design('rose-garden-night', 'Rose Garden Night', 'Floral', 'monogram', 'rose', { frame: 'double', motif: 'florals', particles: 'petals', fonts: 'romantic', shimmer: true }),
  design('lavender-fields', 'Lavender Fields', 'Floral', 'itinerary', 'lavender', { frame: 'thin', motif: 'leaves', particles: 'petals', fonts: 'romantic' }),
  design('mint-mehendi', 'Mint Mehendi', 'Floral', 'classic', 'mint', { frame: 'scallop', motif: 'paisley', particles: 'petals', fonts: 'romantic' }),
  design('rang-bloom', 'Rang Bloom', 'Floral', 'arch', 'marigold', { frame: 'scallop', motif: 'florals', particles: 'confetti', fonts: 'desi' }),
  design('pastel-peaks', 'Pastel Peaks', 'Floral', 'classic', 'sky', { frame: 'double', motif: 'leaves', particles: 'petals', fonts: 'romantic' }),

  // Minimal
  design('champagne-letterpress', 'Champagne Letterpress', 'Minimal', 'classic', 'champagne', { frame: 'double', fonts: 'modern' }),
  design('vellum-monogram', 'Vellum Monogram', 'Minimal', 'monogram', 'monochrome', { frame: 'thin', motif: 'rings', fonts: 'modern', badge: 'New' }),
  design('editorial-ivory', 'Editorial Ivory', 'Minimal', 'classic', 'ivoryGold', { frame: 'none', motif: 'rings', pattern: 'grid', fonts: 'modern' }),
  design('art-deco-noir', 'Art Deco Noir', 'Minimal', 'monogram', 'midnight', { frame: 'deco', pattern: 'stripes', fonts: 'royal', shimmer: true }),
  design('sage-script', 'Sage Script', 'Minimal', 'itinerary', 'sage', { frame: 'thin', fonts: 'romantic' }),
  design('sepia-heirloom', 'Sepia Heirloom', 'Minimal', 'classic', 'sepia', { frame: 'double', motif: 'leaves', pattern: 'dots', fonts: 'classic' }),

  // Photo
  design('depth-of-field', 'Depth of Field', 'Photo', 'photoFull', 'midnight', { frame: 'thin', particles: 'sparkles', fonts: 'royal', photo: photos.bouquetGlow, badge: 'Photo' }),
  design('frame-by-frame', 'Frame by Frame', 'Photo', 'photoTop', 'ivoryGold', { frame: 'double', fonts: 'classic', photo: photos.lakeside }),
  design('varmala-moment', 'Varmala Moment', 'Photo', 'photoTop', 'maroonGold', { frame: 'ornate', motif: 'none', particles: 'petals', fonts: 'royal', photo: photos.varmala, badge: 'Photo' }),
  design('mehendi-hands', 'Mehendi Hands', 'Photo', 'photoFull', 'ruby', { frame: 'double', particles: 'petals', fonts: 'romantic', photo: photos.mehendiHands }),
  design('silk-and-gold', 'Silk & Gold', 'Photo', 'photoTop', 'ruby', { frame: 'jharokha', particles: 'sparkles', fonts: 'royal', photo: photos.silkSaree }),
  design('darkroom', 'Darkroom', 'Photo', 'photoFull', 'monochrome', { frame: 'none', fonts: 'modern', photo: photos.blackBeach }),
  design('valley-vows', 'Valley Vows', 'Photo', 'photoFull', 'dusk', { frame: 'thin', particles: 'petals', fonts: 'romantic', photo: photos.valleyCouple }),
  design('veiled-in-love', 'Veiled in Love', 'Photo', 'photoTop', 'blush', { frame: 'scallop', particles: 'hearts', fonts: 'romantic', photo: photos.veil }),
  design('polaroid-storybook', 'Polaroid Storybook', 'Photo', 'polaroid', 'paper', { frame: 'none', pattern: 'dots', particles: 'hearts', fonts: 'romantic', photo: photos.hillsWalk, badge: 'Fun' }),
  design('polaroid-confetti', 'Confetti Polaroid', 'Photo', 'polaroid', 'coral', { frame: 'none', pattern: 'grid', particles: 'confetti', fonts: 'romantic', photo: photos.petalExit }),

  // Save the Date
  design('tear-off-calendar', 'Tear-off Calendar', 'Save the Date', 'calendar', 'ivoryGold', { frame: 'thin', particles: 'hearts', fonts: 'classic', badge: 'Bestseller' }),
  design('big-date', 'Big Date', 'Save the Date', 'calendar', 'monochrome', { frame: 'none', pattern: 'grid', fonts: 'poster' }),
  design('tied-with-a-bow', 'Tied with a Bow', 'Save the Date', 'calendar', 'blush', { frame: 'scallop', motif: 'florals', particles: 'petals', fonts: 'romantic' }),
  design('rings-save-date', 'Ring Reveal', 'Save the Date', 'photoFull', 'champagne', { frame: 'thin', particles: 'sparkles', fonts: 'modern', photo: photos.ringsRoses }),
  design('aisle-awaits', 'The Aisle Awaits', 'Save the Date', 'photoTop', 'sage', { frame: 'thin', particles: 'petals', fonts: 'modern', photo: photos.aisle }),
  design('starlit-promise', 'Starlit Promise', 'Save the Date', 'calendar', 'midnight', { frame: 'double', motif: 'moon', particles: 'stars', fonts: 'royal' }),

  // Regional
  design('kerala-kasavu', 'Kerala Kasavu', 'Regional', 'classic', 'kasavu', { frame: 'double', motif: 'lotus', pattern: 'stripes', fonts: 'royal' }),
  design('bengali-alpona', 'Bengali Alpona', 'Regional', 'monogram', 'ruby', { frame: 'scallop', motif: 'mandala', pattern: 'dots', fonts: 'desi' }),
  design('pichwai-lotus', 'Pichwai Lotus', 'Regional', 'arch', 'pichwai', { frame: 'jharokha', motif: 'lotus', particles: 'petals', fonts: 'royal', badge: 'Luxe' }),
  design('nikah-emerald', 'Nikah Emerald', 'Regional', 'arch', 'emeraldGold', { frame: 'jharokha', motif: 'moon', pattern: 'jaali', particles: 'stars', fonts: 'royal', shimmer: true }),
  design('phulkari-rangla', 'Rangla Phulkari', 'Regional', 'itinerary', 'ruby', { frame: 'scallop', motif: 'florals', pattern: 'damask', particles: 'confetti', fonts: 'desi' }),
  design('kanjeevaram-kalyanam', 'Kanjeevaram Kalyanam', 'Regional', 'classic', 'maroonGold', { frame: 'double', motif: 'bells', pattern: 'stripes', particles: 'sparkles', fonts: 'royal' }),

  // Playful
  design('shaadi-times', 'The Shaadi Times', 'Playful', 'editorial', 'paper', { frame: 'none', fonts: 'poster', photo: photos.confettiKiss, badge: 'Fun' }),
  design('boarding-pass', 'Boarding Pass', 'Playful', 'ticket', 'sky', { frame: 'none', particles: 'hearts', fonts: 'poster', badge: 'Fun' }),
  design('premiere-night', 'Premiere Night', 'Playful', 'ticket', 'ruby', { frame: 'none', particles: 'sparkles', fonts: 'poster' }),
  design('hinglish-headline', 'Hinglish Headline', 'Playful', 'editorial', 'haldi', { frame: 'none', fonts: 'poster', photo: photos.balloons }),
  design('marigold-mela', 'Marigold Mela', 'Playful', 'itinerary', 'marigold', { frame: 'scallop', motif: 'toran', particles: 'confetti', fonts: 'desi' }),
];

export const cardCategories: CardCategory[] = [...new Set(cardDesigns.map((d) => d.category))];

export function getCardDesign(id: string): CardDesign | undefined {
  return cardDesigns.find((d) => d.id === id);
}
