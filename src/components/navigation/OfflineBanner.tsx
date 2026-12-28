import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="flex items-center gap-2 border-b border-[var(--warn-border)] bg-[var(--warn-bg)] px-4 py-2 text-xs font-medium text-[var(--warn-text)]"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>Нет подключения к интернету. Отображаются локально доступные данные.</span>
    </div>
  );
}
