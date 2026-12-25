export type GlassShapeId = 'tumbler' | 'highball' | 'goblet' | 'mason' | 'retro_soda';

export type DrinkThemeId =
  | 'fizzy_cola'
  | 'citrus_pop'
  | 'berry_blast'
  | 'iced_matcha'
  | 'tropical_punch'
  | 'blue_lagoon'
  | 'peach_spritz'
  | 'lavender_lemonade';

export interface GlassShapeDef {
  id: GlassShapeId;
  name: string;
  cost: number;
  perk: string;
  description: string;
  rimScale: number;
  bottomScale: number;
  heightScale: number;
  /** Fraction of height occupied by a stem/pedestal (0 for flat-bottom glasses) */
  stemRatio: number;
  iconSvg: string;
}

export interface DrinkThemeDef {
  id: DrinkThemeId;
  name: string;
  cost: number;
  tagline: string;
  liquidColor: string;
  liquidDeepColor: string;
  foamColor: string;
  bubbleColor: string;
  glassTint: string;
  glassAttenuation: string;
  rimColor: string;
  /** 0.2 = calm/creamy, 1.0 = lively soda fizz */
  fizziness: number;
  liquidOpacity: number;
  swatchGradient: string;
}

export const GLASS_SHAPES: readonly GlassShapeDef[] = [
  {
    id: 'tumbler',
    name: 'Classic Tumbler',
    cost: 0,
    perk: 'Balanced catch',
    description: 'Clean tapered silhouette with a crisp everyday rim.',
    rimScale: 0.93,
    bottomScale: 0.95,
    heightScale: 1.0,
    stemRatio: 0,
    iconSvg:
      '<path d="M6 4h12l-1.5 16H7.5L6 4z" /><path d="M7 10h10" stroke-dasharray="2 2" opacity="0.5"/>',
  },
  {
    id: 'highball',
    name: 'Tall Highball',
    cost: 55,
    perk: 'Extra tall walls',
    description: 'Sleek narrow chimney that keeps high-arc bounces inside.',
    rimScale: 0.85,
    bottomScale: 0.89,
    heightScale: 1.15,
    stemRatio: 0,
    iconSvg:
      '<path d="M7.5 2.5h9L16 21.5H8L7.5 2.5z" /><path d="M8 9h8" stroke-dasharray="2 2" opacity="0.5"/>',
  },
  {
    id: 'goblet',
    name: 'Café Goblet',
    cost: 105,
    perk: 'Raised chalice bowl',
    description: 'Elegant stemmed bowl with a sculpted, trimmed rim for clean pours.',
    rimScale: 0.94,
    bottomScale: 0.82,
    heightScale: 1.04,
    stemRatio: 0.25,
    iconSvg:
      '<path d="M5.5 4h13c-.4 5.5-2.4 8.5-6.5 8.5S5.9 9.5 5.5 4z"/><path d="M12 12.5V20M8 20h8"/>',
  },
  {
    id: 'mason',
    name: 'Mason Jar',
    cost: 150,
    perk: 'Snug jar collar',
    description: 'Charming threaded collar jar with a cosy belly and tidy mouth.',
    rimScale: 0.87,
    bottomScale: 1.0,
    heightScale: 1.02,
    stemRatio: 0,
    iconSvg:
      '<path d="M8 3.5h8M7.5 6h9M7 6c-1.2 1.2-1.5 2.5-1.5 4.5v7.5a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-7.5c0-2-.3-3.3-1.5-4.5"/>',
  },
  {
    id: 'retro_soda',
    name: 'Retro Soda Glass',
    cost: 210,
    perk: 'Sculpted catch lip',
    description: 'Classic fountain glass with a pinched waist and neat flared lip.',
    rimScale: 0.95,
    bottomScale: 0.88,
    heightScale: 1.08,
    stemRatio: 0,
    iconSvg:
      '<path d="M5.5 3.5h13c-1.4 3.5-2.3 5.5-1.4 9.5.6 2.5.4 5-.5 7.5H7.4c-.9-2.5-1.1-5-.5-7.5.9-4 0-6-1.4-9.5z"/>',
  },
];

export const DRINK_THEMES: readonly DrinkThemeDef[] = [
  {
    id: 'fizzy_cola',
    name: 'Fizzy Cola',
    cost: 0,
    tagline: 'Amber caramel sparkle with crisp fizz',
    liquidColor: '#c44b08',
    liquidDeepColor: '#591a04',
    foamColor: '#ffd9a8',
    bubbleColor: '#ffe4bd',
    glassTint: '#f2dfd0',
    glassAttenuation: '#c48f68',
    rimColor: '#fff5eb',
    fizziness: 1.0,
    liquidOpacity: 0.92,
    swatchGradient: 'linear-gradient(135deg, #d96b1f 0%, #6b2208 100%)',
  },
  {
    id: 'citrus_pop',
    name: 'Citrus Pop',
    cost: 45,
    tagline: 'Zesty lemon-lime soda with bright bubbles',
    liquidColor: '#8ee62e',
    liquidDeepColor: '#48a824',
    foamColor: '#efffd4',
    bubbleColor: '#f6ffe0',
    glassTint: '#dff7cf',
    glassAttenuation: '#7ac767',
    rimColor: '#f3ffeb',
    fizziness: 1.0,
    liquidOpacity: 0.90,
    swatchGradient: 'linear-gradient(135deg, #d7f76a 0%, #4db848 100%)',
  },
  {
    id: 'berry_blast',
    name: 'Berry Blast',
    cost: 90,
    tagline: 'Ruby-plum wild berry fizz with rose foam',
    liquidColor: '#e0246e',
    liquidDeepColor: '#780e4c',
    foamColor: '#ffd4ea',
    bubbleColor: '#ffe0f2',
    glassTint: '#f5d4e5',
    glassAttenuation: '#c46a9c',
    rimColor: '#fff0f7',
    fizziness: 0.92,
    liquidOpacity: 0.91,
    swatchGradient: 'linear-gradient(135deg, #eb528d 0%, #6b1b59 100%)',
  },
  {
    id: 'iced_matcha',
    name: 'Iced Matcha',
    cost: 140,
    tagline: 'Creamy whisked pastel green latte',
    liquidColor: '#76c947',
    liquidDeepColor: '#488c34',
    foamColor: '#edf7e4',
    bubbleColor: '#f5faee',
    glassTint: '#e2f2db',
    glassAttenuation: '#89b879',
    rimColor: '#f6fcf3',
    fizziness: 0.32,
    liquidOpacity: 0.94,
    swatchGradient: 'linear-gradient(135deg, #bce39e 0%, #5f964e 100%)',
  },
  {
    id: 'tropical_punch',
    name: 'Tropical Punch',
    cost: 195,
    tagline: 'Sunset mango-guava sparkle',
    liquidColor: '#ff5500',
    liquidDeepColor: '#d92b3a',
    foamColor: '#ffe8cc',
    bubbleColor: '#fff0d6',
    glassTint: '#ffe0d4',
    glassAttenuation: '#e0846c',
    rimColor: '#fff4ef',
    fizziness: 0.85,
    liquidOpacity: 0.92,
    swatchGradient: 'linear-gradient(135deg, #ffb347 0%, #e84369 100%)',
  },
  {
    id: 'blue_lagoon',
    name: 'Blue Lagoon',
    cost: 120,
    tagline: 'Sparkling azure island fizz with sea-foam bubbles',
    liquidColor: '#0ca6f2',
    liquidDeepColor: '#0b5ca8',
    foamColor: '#d9f6ff',
    bubbleColor: '#ebfbff',
    glassTint: '#d6f4ff',
    glassAttenuation: '#5db9e0',
    rimColor: '#f2fcff',
    fizziness: 0.96,
    liquidOpacity: 0.90,
    swatchGradient: 'linear-gradient(135deg, #54d4ff 0%, #1565b0 100%)',
  },
  {
    id: 'peach_spritz',
    name: 'Peach Spritz',
    cost: 165,
    tagline: 'Sun-ripened orchard peach & sparkling spritz',
    liquidColor: '#ff6a00',
    liquidDeepColor: '#d94218',
    foamColor: '#fff0e0',
    bubbleColor: '#fff6eb',
    glassTint: '#ffe8dc',
    glassAttenuation: '#e09172',
    rimColor: '#fff7f2',
    fizziness: 0.90,
    liquidOpacity: 0.92,
    swatchGradient: 'linear-gradient(135deg, #ffc496 0%, #e0604a 100%)',
  },
  {
    id: 'lavender_lemonade',
    name: 'Lavender Fizz',
    cost: 235,
    tagline: 'Floral twilight lavender & zesty lemon sparkle',
    liquidColor: '#9c5cf5',
    liquidDeepColor: '#5629a8',
    foamColor: '#f2e8ff',
    bubbleColor: '#f8f2ff',
    glassTint: '#ece0ff',
    glassAttenuation: '#9d76d9',
    rimColor: '#f9f5ff',
    fizziness: 0.88,
    liquidOpacity: 0.90,
    swatchGradient: 'linear-gradient(135deg, #c9a6ff 0%, #633da8 100%)',
  },
];

export function getGlassShape(id: string | undefined): GlassShapeDef {
  return GLASS_SHAPES.find((g) => g.id === id) ?? GLASS_SHAPES[0];
}

export function getDrinkTheme(id: string | undefined): DrinkThemeDef {
  return DRINK_THEMES.find((d) => d.id === id) ?? DRINK_THEMES[0];
}
