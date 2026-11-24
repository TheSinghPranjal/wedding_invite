import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import royalPreview from '../themes/wedding_invite_royal_burgundy_theme/assets/preview.svg';
import gardenPreview from '../themes/wedding_invite_enchanted_garden_theme/assets/preview.svg';
import peonyPreview from '../themes/wedding_invite_peony_peacock_theme/assets/preview.svg';
import palacePreview from '../themes/wedding_invite_emerald_palace_theme/assets/preview.svg';
import mandalaPreview from '../themes/wedding_invite_golden_mandala_theme/assets/preview.svg';
import p07 from '../themes/wedding_invite_ivory_lotus_pond_theme/assets/preview.svg';
import p08 from '../themes/wedding_invite_marigold_mehfil_theme/assets/preview.svg';
import p09 from '../themes/wedding_invite_sapphire_palace_nights_theme/assets/preview.svg';
import p10 from '../themes/wedding_invite_rose_quartz_garden_theme/assets/preview.svg';
import p11 from '../themes/wedding_invite_emerald_jaali_theme/assets/preview.svg';
import p12 from '../themes/wedding_invite_royal_ruby_temple_theme/assets/preview.svg';
import p13 from '../themes/wedding_invite_peacock_twilight_theme/assets/preview.svg';
import p14 from '../themes/wedding_invite_sunset_rajputana_theme/assets/preview.svg';
import p15 from '../themes/wedding_invite_mint_lilac_mehendi_theme/assets/preview.svg';
import p16 from '../themes/wedding_invite_art_deco_gold_theme/assets/preview.svg';
import p17 from '../themes/wedding_invite_banarasi_silk_theme/assets/preview.svg';
import p18 from '../themes/wedding_invite_kerala_kasavu_theme/assets/preview.svg';
import p19 from '../themes/wedding_invite_lavender_twilight_theme/assets/preview.svg';
import p20 from '../themes/wedding_invite_champagne_minimal_theme/assets/preview.svg';
import p21 from '../themes/wedding_invite_mughal_garden_theme/assets/preview.svg';
import p22 from '../themes/wedding_invite_bengali_alpona_theme/assets/preview.svg';
import p23 from '../themes/wedding_invite_temple_kolam_theme/assets/preview.svg';
import p24 from '../themes/wedding_invite_vintage_sepia_theme/assets/preview.svg';
import p25 from '../themes/wedding_invite_frosted_silver_theme/assets/preview.svg';
import p26 from '../themes/wedding_invite_celestial_moonlit_theme/assets/preview.svg';
import fortPreview from '../themes/wedding_invite_fort_theme/assets/palace.jpg';

export interface ThemeEntry {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  preview: string;
  /** Lazy-loaded so each theme's code and CSS only ship when visited. */
  component: LazyExoticComponent<ComponentType>;
}

/** Register new themes here - the gallery and routes pick them up automatically. */
export const themes: ThemeEntry[] = [
  {
    id: 'wedding_invite_fort_theme',
    number: '01',
    name: 'Royal Palace Wedding',
    category: 'Royal Indian Wedding',
    description:
      'A traditional Rajasthani palace-inspired invitation: a scroll-told story of lantern-lit nights, ornate events, a live countdown and a heartfelt RSVP.',
    tags: ['Palace', 'Lanterns', 'Golden', 'Animated'],
    preview: fortPreview,
    component: lazy(() => import('../themes/wedding_invite_fort_theme')),
  },
  {
    id: 'wedding_invite_royal_burgundy_theme',
    number: '02',
    name: 'Royal Burgundy & Gold',
    category: 'Traditional Indian Wedding',
    description:
      'A sacred Ganesha opening, rotating gold mandalas and illustrated Haldi, Mehendi, Sangeet, Wedding and Reception scenes in burgundy, antique gold and ivory.',
    tags: ['Ganesha', 'Mandala', 'Illustrated', 'Burgundy & Gold'],
    preview: royalPreview,
    component: lazy(() => import('../themes/wedding_invite_royal_burgundy_theme')),
  },
  {
    id: 'wedding_invite_enchanted_garden_theme',
    number: '03',
    name: 'Enchanted Garden',
    category: 'Festive & Botanical Wedding',
    description:
      'A raspberry-pink festive canopy with an illustrated couple, a circular floral transition into a sage watercolor garden, decorated elephants, an R & P monogram and a Just Married vintage car.',
    tags: ['Festive pink', 'Botanical', 'Elephants', 'Vintage car'],
    preview: gardenPreview,
    component: lazy(() => import('../themes/wedding_invite_enchanted_garden_theme')),
  },
  {
    id: 'wedding_invite_peony_peacock_theme',
    number: '04',
    name: 'Blush Peony & Peacock',
    category: 'Romantic Heritage Wedding',
    description:
      'A dusty-pink lace Save the Date, symmetrical peacocks and magnolias, a formal rose-cornered family card and gold line-art illustrations, in dusty rose, ivory and antique gold.',
    tags: ['Dusty rose', 'Peacocks', 'Line-art', 'Calligraphy'],
    preview: peonyPreview,
    component: lazy(() => import('../themes/wedding_invite_peony_peacock_theme')),
  },
  {
    id: 'wedding_invite_emerald_palace_theme',
    number: '05',
    name: 'Emerald Peacock Palace',
    category: 'Royal Palace Heritage Wedding',
    description:
      'A golden palace-garden opening, carved palace doors that swing open, deep-teal and antique-gold invitations with hanging elephant charms, and a luminous dark-heritage finale.',
    tags: ['Emerald & gold', 'Peacock', 'Palace door', 'Heritage'],
    preview: palacePreview,
    component: lazy(() => import('../themes/wedding_invite_emerald_palace_theme')),
  },
  {
    id: 'wedding_invite_golden_mandala_theme',
    number: '06',
    name: 'Golden Mandala Heritage',
    category: 'Ivory & Gold Stationery Wedding',
    description:
      'Luxury ivory stationery brought to life: a gold line-art Ganesha amid white florals, swinging antique lanterns, turning champagne-gold mandalas, a saffron functions card and a burgundy Sangeet.',
    tags: ['Ivory & gold', 'Mandala', 'Lanterns', 'Florals'],
    preview: mandalaPreview,
    component: lazy(() => import('../themes/wedding_invite_golden_mandala_theme')),
  },
  {
    id: 'wedding_invite_ivory_lotus_pond_theme',
    number: '07',
    name: 'Ivory Lotus Pond',
    category: 'Serene Sage & Lotus',
    description:
      'A calm ivory-and-sage invitation: a turning lotus emblem, floating diyas, lotus-cluster corners and a still lotus pond at the foot of every card.',
    tags: ['Sage & ivory', 'Lotus pond', 'Diyas', 'Serene'],
    preview: p07,
    component: lazy(() => import('../themes/wedding_invite_ivory_lotus_pond_theme')),
  },
  {
    id: 'wedding_invite_marigold_mehfil_theme',
    number: '08',
    name: 'Marigold Mehfil',
    category: 'Festive Haldi Brights',
    description:
      'Sunshine-saffron festivity: marigold strings swaying from the top, a brass kalash, caparisoned elephants and a magenta feature card for the big day.',
    tags: ['Marigold', 'Saffron', 'Elephants', 'Festive'],
    preview: p08,
    component: lazy(() => import('../themes/wedding_invite_marigold_mehfil_theme')),
  },
  {
    id: 'wedding_invite_sapphire_palace_nights_theme',
    number: '09',
    name: 'Sapphire Palace Nights',
    category: 'Midnight Navy & Gold',
    description:
      'A midnight-sapphire evening invitation in antique gold: lattice-patterned cards, glowing lanterns, a palace skyline and a crystal chandelier over the couple.',
    tags: ['Navy & gold', 'Palace', 'Chandelier', 'Evening'],
    preview: p09,
    component: lazy(() => import('../themes/wedding_invite_sapphire_palace_nights_theme')),
  },
  {
    id: 'wedding_invite_rose_quartz_garden_theme',
    number: '10',
    name: 'Rose Quartz Garden',
    category: 'Blush Romantic Florals',
    description:
      'Soft rose-quartz romance: rose-cluster corners, crystal pendants catching the light, embossed swirls and a draped welcome under a rose arch.',
    tags: ['Blush pink', 'Roses', 'Crystals', 'Romantic'],
    preview: p10,
    component: lazy(() => import('../themes/wedding_invite_rose_quartz_garden_theme')),
  },
  {
    id: 'wedding_invite_emerald_jaali_theme',
    number: '11',
    name: 'Emerald Jaali',
    category: 'Mughal Emerald Lattice',
    description:
      'Carved-jaali heritage in emerald and ivory: lattice screens, Mughal cypress gardens with a playing fountain, temple mandalas and lantern light.',
    tags: ['Emerald', 'Jaali screens', 'Cypress', 'Heritage'],
    preview: p11,
    component: lazy(() => import('../themes/wedding_invite_emerald_jaali_theme')),
  },
  {
    id: 'wedding_invite_royal_ruby_temple_theme',
    number: '12',
    name: 'Royal Ruby Temple',
    category: 'Temple Ruby & Brass',
    description:
      'A ruby-and-brass temple invitation: swinging temple bells, a tiered gopuram, kolam patterns and rich brocade paper for a deeply traditional wedding.',
    tags: ['Ruby red', 'Temple bells', 'Gopuram', 'Brocade'],
    preview: p12,
    component: lazy(() => import('../themes/wedding_invite_royal_ruby_temple_theme')),
  },
  {
    id: 'wedding_invite_peacock_twilight_theme',
    number: '13',
    name: 'Peacock Twilight',
    category: 'Twilight Teal & Feathers',
    description:
      'Twilight teal and violet with peacock feathers fanning across the cards, star charms that twinkle, paisley paper and a glowing Om medallion.',
    tags: ['Teal night', 'Peacock feathers', 'Stars', 'Om'],
    preview: p13,
    component: lazy(() => import('../themes/wedding_invite_peacock_twilight_theme')),
  },
  {
    id: 'wedding_invite_sunset_rajputana_theme',
    number: '14',
    name: 'Sunset Rajputana',
    category: 'Desert Palace Sunset',
    description:
      'Desert-sunset terracotta and rose: a parade of caparisoned elephants, a palace skyline, marigold corners and lanterns over warm sandstone paper.',
    tags: ['Terracotta', 'Elephants', 'Palace', 'Rajasthani'],
    preview: p14,
    component: lazy(() => import('../themes/wedding_invite_sunset_rajputana_theme')),
  },
  {
    id: 'wedding_invite_mint_lilac_mehendi_theme',
    number: '15',
    name: 'Mint & Lilac Mehendi',
    category: 'Pastel Mehendi',
    description:
      'A fresh pastel invitation in mint and lilac: soft pendant lights, leafy corners, dotted paper, a brass kalash and a playful monogram finale.',
    tags: ['Mint', 'Lilac', 'Kalash', 'Pastel'],
    preview: p15,
    component: lazy(() => import('../themes/wedding_invite_mint_lilac_mehendi_theme')),
  },
  {
    id: 'wedding_invite_art_deco_gold_theme',
    number: '16',
    name: 'Art Deco Noir',
    category: 'Gatsby Black & Gold',
    description:
      'Gatsby glamour in black and gold: geometric deco frames, a radiating fan, crystal pendants, a chandelier and a bold monogram.',
    tags: ['Black & gold', 'Art deco', 'Crystals', 'Glamour'],
    preview: p16,
    component: lazy(() => import('../themes/wedding_invite_art_deco_gold_theme')),
  },
  {
    id: 'wedding_invite_banarasi_silk_theme',
    number: '17',
    name: 'Banarasi Silk',
    category: 'Magenta Brocade',
    description:
      'Woven like a Banarasi saree: magenta and gold brocade paper, temple bells, rose corners, paisley mandalas and a palace skyline in gold zari.',
    tags: ['Magenta', 'Brocade', 'Temple bells', 'Palace'],
    preview: p17,
    component: lazy(() => import('../themes/wedding_invite_banarasi_silk_theme')),
  },
  {
    id: 'wedding_invite_kerala_kasavu_theme',
    number: '18',
    name: 'Kerala Kasavu',
    category: 'Coastal Kerala Gold',
    description:
      'Kasavu-saree cream with a woven gold border: coconut palms, hanging brass diyas, kolam loops and a kalash, for a coastal South Indian wedding.',
    tags: ['Kasavu border', 'Palms', 'Diyas', 'Kerala'],
    preview: p18,
    component: lazy(() => import('../themes/wedding_invite_kerala_kasavu_theme')),
  },
  {
    id: 'wedding_invite_lavender_twilight_theme',
    number: '19',
    name: 'Lavender Twilight',
    category: 'Lavender Evening Soirée',
    description:
      'A lavender soirée: crystal pendants, a candle-lit chandelier, rose corners, embossed swirls and a draped welcome under a rose arch.',
    tags: ['Lavender', 'Chandelier', 'Roses', 'Soirée'],
    preview: p19,
    component: lazy(() => import('../themes/wedding_invite_lavender_twilight_theme')),
  },
  {
    id: 'wedding_invite_champagne_minimal_theme',
    number: '20',
    name: 'Champagne Minimal',
    category: 'Modern Minimal',
    description:
      'Quiet modern luxury: white and champagne cards with fine gold frames, a single carved jaali, a refined monogram and generous space.',
    tags: ['Minimal', 'Champagne', 'Monogram', 'Modern'],
    preview: p20,
    component: lazy(() => import('../themes/wedding_invite_champagne_minimal_theme')),
  },
  {
    id: 'wedding_invite_mughal_garden_theme',
    number: '21',
    name: 'Mughal Garden',
    category: 'Charbagh Garden Heritage',
    description:
      'A charbagh garden in sage and rose: cypress rows around a playing fountain, carved jaali, rose corners and lanterns beneath arched panels.',
    tags: ['Mughal', 'Cypress', 'Fountain', 'Roses'],
    preview: p21,
    component: lazy(() => import('../themes/wedding_invite_mughal_garden_theme')),
  },
  {
    id: 'wedding_invite_bengali_alpona_theme',
    number: '22',
    name: 'Bengali Alpona',
    category: 'Lal-Paar Bengali',
    description:
      'Lal-paar red and white: alpona drawn around every card, temple bells, lotus corners and a kalash, for a Bengali biye.',
    tags: ['Red & white', 'Alpona', 'Kalash', 'Bengali'],
    preview: p22,
    component: lazy(() => import('../themes/wedding_invite_bengali_alpona_theme')),
  },
  {
    id: 'wedding_invite_temple_kolam_theme',
    number: '23',
    name: 'Temple Kolam',
    category: 'South Indian Temple',
    description:
      'A South Indian temple morning in mustard and maroon: a gopuram, kolam drawn in gold, brass diyas, a kasavu border and marigold corners.',
    tags: ['Gopuram', 'Kolam', 'Brass diyas', 'Mustard'],
    preview: p23,
    component: lazy(() => import('../themes/wedding_invite_temple_kolam_theme')),
  },
  {
    id: 'wedding_invite_vintage_sepia_theme',
    number: '24',
    name: 'Vintage Sepia Heritage',
    category: 'Old-World Letterpress',
    description:
      'An heirloom letterpress invitation in sepia ink on aged paper: old-world type, paisley paper, a palace etching and lanterns in burnished brass.',
    tags: ['Sepia', 'Letterpress', 'Palace', 'Vintage'],
    preview: p24,
    component: lazy(() => import('../themes/wedding_invite_vintage_sepia_theme')),
  },
  {
    id: 'wedding_invite_frosted_silver_theme',
    number: '25',
    name: 'Frosted Silver Winter',
    category: 'Winter Ice & Silver',
    description:
      'A winter wedding in ice blue and silver: drifting snowflakes, crystal pendants, ivory rose corners, a chandelier and a frosted monogram.',
    tags: ['Ice blue', 'Silver', 'Snowflakes', 'Winter'],
    preview: p25,
    component: lazy(() => import('../themes/wedding_invite_frosted_silver_theme')),
  },
  {
    id: 'wedding_invite_celestial_moonlit_theme',
    number: '26',
    name: 'Celestial Moonlit',
    category: 'Starry Night Celestial',
    description:
      'Written in the stars: deep indigo cards, a crescent moon over twinkling constellations, hanging star charms, a moonlit lotus pond and a glowing Om.',
    tags: ['Indigo', 'Moon & stars', 'Lotus', 'Celestial'],
    preview: p26,
    component: lazy(() => import('../themes/wedding_invite_celestial_moonlit_theme')),
  },
];

export const getTheme = (id: string) => themes.find((t) => t.id === id);
