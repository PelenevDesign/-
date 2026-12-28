export const ROUTES = {
  home: '/',
  learn: '/learn',
  category: (slug: string) => `/category/${encodeURIComponent(slug)}`,
  lesson: (slug: string) => `/lesson/${encodeURIComponent(slug)}`,
  search: '/search',
  saved: '/saved',
  about: '/about',
  admin: '/admin',
} as const;

export const ROUTE_PATTERNS = {
  home: '/',
  learn: '/learn',
  category: '/category/:slug',
  lesson: '/lesson/:slug',
  search: '/search',
  saved: '/saved',
  about: '/about',
  admin: '/admin',
} as const;
