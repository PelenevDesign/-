/**
 * Палитры и геометрия многослойных органических жидких градиентов.
 * Используются для квадратных карточек категорий (Референс №1) и
 * 16:9 обложек уроков (Референс №2), обеспечивая цельный художественный
 * язык без шаблонных двухцветных прямоугольников и крупных иконок.
 */
export interface FluidPalette {
  id: string;
  base: string;
  deep: string;
  lobes: [string, string, string, string];
  highlight: string;
  rim: string;
  light: [number, number, number]; // x, y и радиус источника света
  layers: string[];
}

export const CATEGORY_FLUID_PALETTES: Record<string, FluidPalette> = {
  'cat-basics': {
    id: 'cat-basics',
    base: '#161b3a',
    deep: '#0b0e21',
    lobes: ['#3446a8', '#5e7be0', '#9ab2f5', '#e9d8ca'],
    highlight: '#dbe4ff',
    rim: 'rgba(235, 242, 255, 0.34)',
    light: [66, 30, 54],
    layers: [
      'M-5 75 Q20 2 105 16 V105 H-5Z',
      'M-5 30 C43 85 54 -15 105 9 V105 H-5Z',
      'M-5 78 C25 42 62 85 105 20 V105 H-5Z',
    ],
  },
  'cat-marketing': {
    id: 'cat-marketing',
    base: '#331523',
    deep: '#1a0a12',
    lobes: ['#8c2f47', '#c85549', '#e58d67', '#f6c8a8'],
    highlight: '#ffe0c7',
    rim: 'rgba(255, 224, 199, 0.32)',
    light: [36, 42, 40],
    layers: [
      'M-5 -5 H83 C115 80 0 21 20 105 H-5Z',
      'M-5 7 C79 6 13 79 105 41 V105 H-5Z',
      'M-5 22 C63 37 5 93 105 56 V105 H-5Z',
    ],
  },
  'cat-design': {
    id: 'cat-design',
    base: '#122620',
    deep: '#091411',
    lobes: ['#1f5f4e', '#4c8f78', '#98bfb0', '#d9e09b'],
    highlight: '#e8f0d8',
    rim: 'rgba(232, 240, 216, 0.30)',
    light: [72, 18, 65],
    layers: [
      'M5 105 Q-5 8 76 -5 Q70 72 5 105',
      'M16 105 Q20 28 106 13 Q78 90 16 105',
      'M25 105 Q52 49 105 50 V105Z',
    ],
  },
  'cat-video': {
    id: 'cat-video',
    base: '#2b1322',
    deep: '#160911',
    lobes: ['#6f2643', '#ab4c5f', '#d4827f', '#efc3a4'],
    highlight: '#f7d9c6',
    rim: 'rgba(247, 217, 198, 0.28)',
    light: [48, 32, 35],
    layers: [
      'M-5 4 C35 72 90 -17 105 23 V105 H-5Z',
      'M-5 89 C0 17 68 -6 105 63 C65 31 32 61 26 105Z',
      'M-5 48 Q48 105 105 22 V105 H-5Z',
    ],
  },
  'cat-docs': {
    id: 'cat-docs',
    base: '#16202a',
    deep: '#0b1016',
    lobes: ['#304a63', '#5a7894', '#9cb2c4', '#dce2e6'],
    highlight: '#e8edf2',
    rim: 'rgba(232, 237, 242, 0.30)',
    light: [29, 10, 78],
    layers: [
      'M-5 67 L60 -5 H105 V105 H-5Z',
      'M-5 90 C15 28 66 45 87 -5 H105 V105 H-5Z',
      'M-5 105 Q22 57 105 31 V105Z',
    ],
  },
  'cat-presentations': {
    id: 'cat-presentations',
    base: '#2b2016',
    deep: '#140f0a',
    lobes: ['#6d4c2f', '#a67649', '#cfa77e', '#efe0c4'],
    highlight: '#f8ecd4',
    rim: 'rgba(248, 236, 212, 0.32)',
    light: [53, 46, 50],
    layers: [
      'M-5 80 A55 55 0 1 1 105 80 V105 H-5Z',
      'M18 86 A33 33 0 0 1 84 86Z',
      'M-5 48 Q54 104 105 47 V105 H-5Z',
    ],
  },
  'cat-seo': {
    id: 'cat-seo',
    base: '#0e242a',
    deep: '#071216',
    lobes: ['#1b5a68', '#3c8c99', '#81bcc2', '#d7e8e3'],
    highlight: '#dff2ef',
    rim: 'rgba(223, 242, 239, 0.30)',
    light: [24, 46, 48],
    layers: [
      'M-5 22 Q43 2 105 50 V105 H-5Z',
      'M-5 57 C29 77 48 4 105 12 V105 H-5Z',
      'M-5 65 C25 21 69 87 105 32 V105 H-5Z',
    ],
  },
  'cat-automation': {
    id: 'cat-automation',
    base: '#171c20',
    deep: '#0b0e11',
    lobes: ['#33424c', '#57707e', '#8fa5b0', '#cf9f7c'],
    highlight: '#e0e9ed',
    rim: 'rgba(224, 233, 237, 0.28)',
    light: [70, 50, 43],
    layers: [
      'M18 -5 C88 20 -8 68 54 105 H105 V-5Z',
      'M45 -5 C105 22 18 55 61 105 H105 V-5Z',
      'M72 -5 C119 40 50 42 81 105 H105 V-5Z',
    ],
  },
  'cat-business': {
    id: 'cat-business',
    base: '#1e162f',
    deep: '#0f0b19',
    lobes: ['#4d3478', '#785ca3', '#ae9ac9', '#e5d8e8'],
    highlight: '#efe6f5',
    rim: 'rgba(239, 230, 245, 0.30)',
    light: [47, 26, 59],
    layers: [
      'M-5 -5 Q72 4 58 105 H-5Z',
      'M105 0 Q23 8 42 105 H105Z',
      'M-5 13 C56 33 22 80 105 55 V105 H-5Z',
    ],
  },
};

const PALETTE_LIST = Object.values(CATEGORY_FLUID_PALETTES);

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Детерминированно возвращает органическую палитру по id категории или произвольному ключу,
 * чтобы новые категории из админ-панели автоматически получали выразительную обложку.
 */
export function resolveFluidPalette(key: string): FluidPalette {
  const direct = CATEGORY_FLUID_PALETTES[key];
  if (direct) return direct;
  const idx = hashString(key) % PALETTE_LIST.length;
  return PALETTE_LIST[idx];
}
