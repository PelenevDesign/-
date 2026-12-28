import { Bookmark, BookOpen, Home, Info, Search, Shield } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS, SITE_CONFIG, SYSTEM_NAV_ITEMS, type NavItem } from '../../config';
import { ROUTES } from '../../router/routes';
import type { Category, ThemeMode } from '../../types';
import { cn } from '../../utils';
import { PWAInstallButton } from './PWAInstallButton';
import { ThemeToggle } from './ThemeToggle';

const NAV_ICONS: Record<NavItem['icon'], typeof Home> = {
  home: Home,
  book: BookOpen,
  search: Search,
  bookmark: Bookmark,
  info: Info,
  shield: Shield,
};

interface SidebarProps {
  categories: Category[];
  theme: ThemeMode;
  onToggleTheme: () => void;
  savedCount: number;
}

/**
 * Постоянное боковое меню для десктопа (композиция Референса №2 — Framer Academy).
 * Включает компактный поиск в верхней части и сдержанное выделение активной категории.
 */
export function Sidebar({ categories, theme, onToggleTheme, savedCount }: SidebarProps) {
  const navigate = useNavigate();
  const [sidebarQuery, setSidebarQuery] = useState('');

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = sidebarQuery.trim();
    navigate(trimmed ? `${ROUTES.search}?q=${encodeURIComponent(trimmed)}` : ROUTES.search);
  };

  return (
    <aside
      aria-label="Основная навигация"
      className="hidden lg:flex lg:w-[260px] lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--border)] lg:bg-[var(--bg-sidebar)] lg:sticky lg:top-0 lg:h-screen"
    >
      {/* Brand mark: single concise element */}
      <div className="flex h-16 items-center px-5">
        <NavLink
          to={ROUTES.home}
          className="text-[15px] font-semibold tracking-tight text-[var(--text)] no-underline whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.siteName}
        </NavLink>
      </div>

      {/* Search field pinned at the top of the sidebar */}
      <div className="px-4 pb-5">
        <form onSubmit={handleSearchSubmit} role="search">
          <label className="relative block">
            <span className="sr-only">Поиск по материалам</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={sidebarQuery}
              onChange={(e) => setSidebarQuery(e.target.value)}
              placeholder="Поиск материалов..."
              className="h-9 w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-surface)] pl-8 pr-3 text-[13px] text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)]"
            />
          </label>
        </form>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-7">
        <ul className="space-y-0.5">
          {PRIMARY_NAV_ITEMS.filter((item) => item.id !== 'search').map((item) => {
            const Icon = NAV_ICONS[item.icon];
            return (
              <li key={item.id}>
                <NavLink
                  to={item.to}
                  end={item.matchExact}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-[13.5px] transition-colors duration-150 no-underline whitespace-nowrap',
                      isActive
                        ? 'bg-[var(--surface-active)] font-medium text-[var(--text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]'
                    )
                  }
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="h-4 w-4 shrink-0 opacity-80" />
                    <span className="truncate">{item.shortLabel ?? item.label}</span>
                  </span>
                  {item.id === 'saved' && savedCount > 0 && (
                    <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                      {savedCount}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="space-y-1.5">
          <p className="px-2.5 pb-1 text-[12px] font-medium text-[var(--text-muted)]">
            Категории
          </p>
          <ul className="space-y-0.5">
            {categories.map((cat) => (
              <li key={cat.id}>
                <NavLink
                  to={ROUTES.category(cat.slug)}
                  className={({ isActive }) =>
                    cn(
                      'block truncate rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[13.5px] transition-colors duration-150 no-underline',
                      isActive
                        ? 'bg-[var(--surface-active)] font-medium text-[var(--text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]'
                    )
                  }
                >
                  {cat.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="space-y-1 border-t border-[var(--border)] px-3 py-3">
        {SYSTEM_NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-[13px] transition-colors duration-150 no-underline whitespace-nowrap',
                  isActive
                    ? 'bg-[var(--surface-active)] font-medium text-[var(--text)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <PWAInstallButton />
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </aside>
  );
}
