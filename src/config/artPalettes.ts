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
  /** Смещение/угол складок для уникального рисунка каждой карточки */
  foldSeed: number;
}

export const CATEGORY_FLUID_PALETTES: Record<string, FluidPalette> = {
  'cat-basics': {
    id: 'cat-basics',
    base: '#161b3a',
    deep: '#0b0e21',
    lobes: ['#3446a8', '#5e7be0', '#9ab2f5', '#e9d8ca'],
    highlight: '#dbe4ff',
    rim: 'rgba(235, 242, 255, 0.34)',
    foldSeed: 1,
  },
  'cat-marketing': {
    id: 'cat-marketing',
    base: '#331523',
    deep: '#1a0a12',
    lobes: ['#8c2f47', '#c85549', '#e58d67', '#f6c8a8'],
    highlight: '#ffe0c7',
    rim: 'rgba(255, 224, 199, 0.32)',
    foldSeed: 2,
  },
  'cat-design': {
    id: 'cat-design',
    base: '#122620',
    deep: '#091411',
    lobes: ['#1f5f4e', '#4c8f78', '#98bfb0', '#d9e09b'],
    highlight: '#e8f0d8',
    rim: 'rgba(232, 240, 216, 0.30)',
    foldSeed: 3,
  },
  'cat-video': {
    id: 'cat-video',
    base: '#2b1322',
    deep: '#160911',
    lobes: ['#6f2643', '#ab4c5f', '#d4827f', '#efc3a4'],
    highlight: '#f7d9c6',
    rim: 'rgba(247, 217, 198, 0.28)',
    foldSeed: 4,
  },
  'cat-docs': {
    id: 'cat-docs',
    base: '#16202a',
    deep: '#0b1016',
    lobes: ['#304a63', '#5a7894', '#9cb2c4', '#dce2e6'],
    highlight: '#e8edf2',
    rim: 'rgba(232, 237, 242, 0.30)',
    foldSeed: 5,
  },
  'cat-presentations': {
    id: 'cat-presentations',
    base: '#2b2016',
    deep: '#140f0a',
    lobes: ['#6d4c2f', '#a67649', '#cfa77e', '#efe0c4'],
    highlight: '#f8ecd4',
    rim: 'rgba(248, 236, 212, 0.32)',
    foldSeed: 6,
  },
  'cat-seo': {
    id: 'cat-seo',
    base: '#0e242a',
    deep: '#071216',
    lobes: ['#1b5a68', '#3c8c99', '#81bcc2', '#d7e8e3'],
    highlight: '#dff2ef',
    rim: 'rgba(223, 242, 239, 0.30)',
    foldSeed: 7,
  },
  'cat-automation': {
    id: 'cat-automation',
    base: '#171c20',
    deep: '#0b0e11',
    lobes: ['#33424c', '#57707e', '#8fa5b0', '#cf9f7c'],
    highlight: '#e0e9ed',
    rim: 'rgba(224, 233, 237, 0.28)',
    foldSeed: 8,
  },
  'cat-business': {
    id: 'cat-business',
    base: '#1e162f',
    deep: '#0f0b19',
    lobes: ['#4d3478', '#785ca3', '#ae9ac9', '#e5d8e8'],
    highlight: '#efe6f5',
    rim: 'rgba(239, 230, 245, 0.30)',
    foldSeed: 9,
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
