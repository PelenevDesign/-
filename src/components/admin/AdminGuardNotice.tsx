import { ShieldAlert } from 'lucide-react';

/**
 * Честная заглушка защищённого раздела администратора.
 * Не имитирует работающую авторизацию, пароли или серверную проверку прав.
 */
export function AdminGuardNotice() {
  return (
    <section
      aria-labelledby="admin-guard-title"
      className="rounded-[var(--radius-md)] border border-[var(--warn-border)] bg-[var(--warn-bg)] p-5 text-[var(--warn-text)]"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="space-y-2 text-sm leading-relaxed">
          <h2 id="admin-guard-title" className="font-semibold">
            Доступ закрыт: авторизация и серверная защита ещё не подключены
          </h2>
          <p>
            На текущем архитектурном этапе панель администратора не имитирует вход по паролю и не
            выполняет операции записи. Страница закрыта от поисковой индексации (
            <code className="rounded bg-black/10 px-1 py-0.5 text-xs">noindex, nofollow</code> и{' '}
            <code className="rounded bg-black/10 px-1 py-0.5 text-xs">robots.txt</code>).
          </p>
          <p>
            На следующем этапе здесь будут подключены аутентификация, проверка ролей на сервере
            (RBAC) и политики безопасности базы данных (Row Level Security в PostgreSQL/Supabase).
          </p>
        </div>
      </div>
    </section>
  );
}
