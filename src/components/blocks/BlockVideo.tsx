import { Play } from 'lucide-react';
import { useState } from 'react';
import { getSafeVideoEmbedUrl, VIDEO_PROVIDERS } from '../../config';
import type { VideoBlock } from '../../types';
import { getSafeExternalHref } from '../../utils';
import { OrganicFluidArtwork } from '../ui';

interface BlockVideoProps {
  block: VideoBlock;
  paletteKey?: string;
}

/**
 * Крупный видеоплеер с мягким скруглением и отложенной загрузкой (Референс №1).
 * Iframe создаётся только после клика пользователя и только для разрешённых провайдеров.
 */
export function BlockVideo({ block, paletteKey = 'cat-marketing' }: BlockVideoProps) {
  const [activated, setActivated] = useState(false);
  const embedUrl = getSafeVideoEmbedUrl(block.provider, block.videoId);
  const providerMeta = VIDEO_PROVIDERS[block.provider];
  const fallbackHref = getSafeExternalHref(block.sourceUrl);

  if (!embedUrl) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-muted)] p-5 text-[13px] text-[var(--text-secondary)]">
        Видеопровайдер или идентификатор ролика не прошёл проверку безопасности.
      </div>
    );
  }

  return (
    <figure className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-lg)] bg-neutral-950">
        {activated ? (
          <iframe
            src={embedUrl}
            title={block.title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActivated(true)}
            aria-label={`Смотреть видео: ${block.title}`}
            className="group relative block h-full w-full cursor-pointer text-left"
          >
            <OrganicFluidArtwork
              paletteKey={paletteKey}
              seedOffset={29}
              aspect="video"
              scrim="center"
              className="h-full w-full"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-neutral-950 shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
                </span>
                <span className="rounded-full bg-black/45 px-3.5 py-1 text-[12.5px] font-medium text-white backdrop-blur-md">
                  {providerMeta?.label ?? block.provider}
                  {block.duration ? ` · ${block.duration}` : ''}
                </span>
              </div>
            </OrganicFluidArtwork>
          </button>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--text-muted)]">
        <span>{block.caption ?? block.title}</span>
        {fallbackHref && (
          <a
            href={fallbackHref}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--border-strong)] underline-offset-2 hover:text-[var(--text)]"
          >
            Открыть на {providerMeta?.label ?? 'хостинге'}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
