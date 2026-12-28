import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { SITE_CONFIG } from '../../config';
import { useSavedItems, useTheme } from '../../hooks';
import { ROUTES } from '../../router/routes';
import { categoryService } from '../../services';
import type { Category } from '../../types';
import { MobileBottomNav } from './MobileBottomNav';
import { MobileHeader } from './MobileHeader';
import { OfflineBanner } from './OfflineBanner';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  const { theme, toggleTheme } = useTheme();
  const { savedIds } = useSavedItems();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    let active = true;
    categoryService.getAll().then((data) => {
      if (active) setCategories(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] lg:flex">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--accent-fg)]"
      >
        Перейти к содержимому
      </a>

      <Sidebar
        categories={categories}
        theme={theme}
        onToggleTheme={toggleTheme}
        savedCount={savedIds.length}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader theme={theme} onToggleTheme={toggleTheme} />
        <OfflineBanner />

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-12 lg:py-12 lg:pb-16"
        >
          {children}
        </main>

        <footer className="hidden border-t border-[var(--border)] px-12 py-6 text-[13px] text-[var(--text-muted)] lg:block">
          <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.siteName}</span>
            <div className="flex items-center gap-6">
              <Link to={ROUTES.about} className="text-inherit no-underline hover:text-[var(--text)]">
                О платформе
              </Link>
              <Link to={ROUTES.learn} className="text-inherit no-underline hover:text-[var(--text)]">
                Каталог
              </Link>
            </div>
          </div>
        </footer>
      </div>

      <MobileBottomNav savedCount={savedIds.length} />
    </div>
  );
}
