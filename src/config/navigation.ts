import { ROUTES } from '../router/routes';

export interface NavItem {
  id: string;
  label: string;
  shortLabel?: string;
  to: string;
  icon: 'home' | 'book' | 'search' | 'bookmark' | 'info' | 'shield';
  matchExact?: boolean;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Главная', to: ROUTES.home, icon: 'home', matchExact: true },
  { id: 'learn', label: 'Каталог материалов', shortLabel: 'Материалы', to: ROUTES.learn, icon: 'book' },
  { id: 'search', label: 'Поиск', to: ROUTES.search, icon: 'search' },
  { id: 'saved', label: 'Избранное', to: ROUTES.saved, icon: 'bookmark' },
  { id: 'about', label: 'О платформе', shortLabel: 'О нас', to: ROUTES.about, icon: 'info' },
];

export const SYSTEM_NAV_ITEMS: NavItem[] = [
  { id: 'admin', label: 'Администрирование', shortLabel: 'Админ', to: ROUTES.admin, icon: 'shield' },
];

export const MOBILE_BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Главная', to: ROUTES.home, icon: 'home', matchExact: true },
  { id: 'learn', label: 'Материалы', to: ROUTES.learn, icon: 'book' },
  { id: 'search', label: 'Поиск', to: ROUTES.search, icon: 'search' },
  { id: 'saved', label: 'Избранное', to: ROUTES.saved, icon: 'bookmark' },
  { id: 'about', label: 'О проекте', to: ROUTES.about, icon: 'info' },
];
