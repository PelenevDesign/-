/**
 * Проверяет, что URL является безопасной HTTP/HTTPS-ссылкой или относительным путём.
 * Блокирует javascript:, data:, vbscript: и другие небезопасные схемы.
 */
export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getSafeExternalHref(rawUrl: string): string | null {
  if (!isSafeHttpUrl(rawUrl)) return null;
  return rawUrl.trim();
}

export function extractHostname(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}
