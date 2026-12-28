import { ROUTES } from '../router/routes';

export interface NavItem {
  id: string;
  label: string;
  shortLabel?: string;
  to: string;
  icon: 'home' | 'book' | 'search' | 'bookmark' | 'info';
  matchExact?: boolean;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Главная', to: ROUTES.home, icon: 'home', matchExact: true },
  { id: 'learn', label: 'Каталог материалов', shortLabel: 'Каталог', to: ROUTES.learn, icon: 'book' },
  { id: 'search', label: 'Поиск', to: ROUTES.search, icon: 'search' },
  { id: 'saved', label: 'Избранное', to: ROUTES.saved, icon: 'bookmark' },
];

export const SYSTEM_NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'О платформе', to: ROUTES.about, icon: 'info' },
];

export const MOBILE_BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Главная', to: ROUTES.home, icon: 'home', matchExact: true },
  { id: 'learn', label: 'Каталог', to: ROUTES.learn, icon: 'book' },
  { id: 'search', label: 'Поиск', to: ROUTES.search, icon: 'search' },
  { id: 'saved', label: 'Избранное', to: ROUTES.saved, icon: 'bookmark' },
];
