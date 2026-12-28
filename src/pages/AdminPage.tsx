import { AdminArchitectureOverview, AdminGuardNotice } from '../components/admin';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta } from '../hooks';
import { ROUTES } from '../router/routes';

export function AdminPage() {
  useDocumentMeta({
    title: `Администрирование — ${SITE_CONFIG.siteName}`,
    description: 'Служебный раздел платформы, закрытый от индексации.',
    canonicalPath: ROUTES.admin,
    noIndex: true,
  });

  return (
    <div className="max-w-3xl space-y-8">
      <header className="space-y-2.5">
        <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[40px]">
          Администрирование
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)]">
          Служебный раздел управления материалами, категориями и настройками платформы. Закрыт от
          поисковой индексации.
        </p>
      </header>

      <AdminGuardNotice />
      <AdminArchitectureOverview />
    </div>
  );
}
