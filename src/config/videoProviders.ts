import type { VideoProviderId } from '../types';

export interface VideoProviderDefinition {
  id: VideoProviderId;
  label: string;
  allowedHosts: string[];
  /** Формирует безопасный embed URL только из проверенного ID */
  buildEmbedUrl: (videoId: string) => string | null;
}

const SAFE_ID_PATTERNS: Record<VideoProviderId, RegExp> = {
  youtube: /^[a-zA-Z0-9_-]{6,20}$/,
  vimeo: /^\d{5,15}$/,
  rutube: /^[a-zA-Z0-9]{16,40}$/,
  vk: /^-?\d+_\d+$/,
};

/**
 * Расширяемый реестр внешних видеопровайдеров.
 * Для добавления нового провайдера достаточно дополнить VideoProviderId
 * и зарегистрировать его здесь с проверкой формата ID и allowlist хостов.
 */
export const VIDEO_PROVIDERS: Record<VideoProviderId, VideoProviderDefinition> = {
  youtube: {
    id: 'youtube',
    label: 'YouTube',
    allowedHosts: ['youtube.com', 'www.youtube.com', 'youtu.be', 'www.youtube-nocookie.com'],
    buildEmbedUrl: (id) =>
      SAFE_ID_PATTERNS.youtube.test(id)
        ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0`
        : null,
  },
  vimeo: {
    id: 'vimeo',
    label: 'Vimeo',
    allowedHosts: ['vimeo.com', 'player.vimeo.com'],
    buildEmbedUrl: (id) =>
      SAFE_ID_PATTERNS.vimeo.test(id)
        ? `https://player.vimeo.com/video/${encodeURIComponent(id)}?dnt=1`
        : null,
  },
  rutube: {
    id: 'rutube',
    label: 'RuTube',
    allowedHosts: ['rutube.ru', 'www.rutube.ru'],
    buildEmbedUrl: (id) =>
      SAFE_ID_PATTERNS.rutube.test(id)
        ? `https://rutube.ru/play/embed/${encodeURIComponent(id)}`
        : null,
  },
  vk: {
    id: 'vk',
    label: 'VK Видео',
    allowedHosts: ['vk.com', 'vkvideo.ru'],
    buildEmbedUrl: (id) => {
      if (!SAFE_ID_PATTERNS.vk.test(id)) return null;
      const [oid, vid] = id.split('_');
      return `https://vk.com/video_ext.php?oid=${encodeURIComponent(oid)}&id=${encodeURIComponent(vid)}&hd=2`;
    },
  },
};

export function getSafeVideoEmbedUrl(provider: VideoProviderId, videoId: string): string | null {
  const def = VIDEO_PROVIDERS[provider];
  if (!def) return null;
  return def.buildEmbedUrl(videoId.trim());
}
