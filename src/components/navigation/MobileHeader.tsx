import { Moon, Search, Sun } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { SITE_CONFIG } from '../../config';
import { ROUTES } from '../../router/routes';
import type { ThemeMode } from '../../types';
import { IconCircleButton } from '../ui';

interface MobileHeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

/**
 * Компактная мобильная шапка с круглыми кнопками управления (Референс №1).
 */
export function MobileHeader({ theme, onToggleTheme }: MobileHeaderProps) {
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--bg)]/85 px-4 backdrop-blur-md lg:hidden">
      <NavLink
        to={ROUTES.home}
        className="text-[15px] font-semibold tracking-tight text-[var(--text)] no-underline whitespace-nowrap shrink-0"
      >
        {SITE_CONFIG.siteName}
      </NavLink>

      <div className="flex items-center gap-2 shrink-0">
        <IconCircleButton
          size="sm"
          label="Поиск материалов"
          onClick={() => navigate(ROUTES.search)}
        >
          <Search className="h-4 w-4" />
        </IconCircleButton>
        <IconCircleButton
          size="sm"
          label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
          onClick={onToggleTheme}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </IconCircleButton>
      </div>
    </header>
  );
}
