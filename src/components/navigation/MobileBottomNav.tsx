import { Bookmark, BookOpen, Home, Info, Search } from 'lucide-react';
import { Link, matchPath, useLocation } from 'react-router-dom';
import { MOBILE_BOTTOM_NAV_ITEMS, type NavItem } from '../../config';
import { ROUTE_PATTERNS } from '../../router/routes';
import { cn } from '../../utils';

const ICONS: Record<NavItem['icon'], typeof Home> = {
  home: Home,
  book: BookOpen,
  search: Search,
  bookmark: Bookmark,
  info: Info,
};

interface MobileBottomNavProps {
  savedCount: number;
}

export function MobileBottomNav({ savedCount }: MobileBottomNavProps) {
  const { pathname } = useLocation();
  const inCatalog = matchPath(ROUTE_PATTERNS.category, pathname) || matchPath(ROUTE_PATTERNS.lesson, pathname);

  return (
    <nav
      aria-label="Мобильная навигация"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--bg)]/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-4 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        {MOBILE_BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const isSection = item.id === 'learn' && Boolean(inCatalog);
          const isActive = isSection || matchPath(item.to, pathname) !== null;
          return (
            <li key={item.id}>
              <Link
                to={item.to}
                aria-current={isSection ? 'location' : isActive ? 'page' : undefined}
                className={cn(
                  'relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] no-underline transition-colors duration-150',
                  isActive ? 'font-semibold text-[var(--text)]' : 'text-[var(--text-muted)]'
                )}
              >
                <span className="relative">
                  <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2.1 : 1.75} />
                  {item.id === 'saved' && savedCount > 0 && (
                    <span className="absolute -right-2 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold tabular-nums text-[var(--accent-fg)]">
                      {savedCount}
                    </span>
                  )}
                </span>
                <span className="truncate whitespace-nowrap">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
