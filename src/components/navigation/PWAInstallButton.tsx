import { Download } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../../hooks';
import { Button } from '../ui';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button variant="secondary" size="sm" onClick={install} className="w-full justify-start">
        <Download className="h-4 w-4 shrink-0" />
        <span>Установить приложение</span>
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowIOSGuide(true)}
          className="w-full justify-start"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span>Установить на iOS</span>
        </Button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-surface)] p-5">
              <h3 id="ios-install-title" className="text-base font-semibold text-[var(--text)]">
                Установка на iPhone и iPad
              </h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
                <li>Нажмите кнопку «Поделиться» в нижней панели Safari.</li>
                <li>Выберите пункт «На экран «Домой»».</li>
                <li>Подтвердите добавление ярлыка.</li>
              </ol>
              <Button
                variant="primary"
                size="sm"
                className="mt-4 w-full"
                onClick={() => setShowIOSGuide(false)}
              >
                Понятно
              </Button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
