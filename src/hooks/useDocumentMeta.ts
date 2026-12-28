import { useEffect } from 'react';
import { SITE_CONFIG } from '../config';

interface DocumentMetaOptions {
  title: string;
  description?: string;
  canonicalPath?: string;
  noIndex?: boolean;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Клиентское управление метатегами для этапа Vite SPA.
 * При миграции на Next.js App Router заменяется на серверный экспорт `generateMetadata`.
 */
export function useDocumentMeta(options: DocumentMetaOptions) {
  const { title, description, canonicalPath, noIndex = false, ogType = 'website', jsonLd } = options;

  useEffect(() => {
    const desc = description ?? SITE_CONFIG.description;
    document.title = title;
    setMetaTag('name', 'description', desc);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', SITE_CONFIG.siteName);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', desc);

    if (typeof window !== 'undefined') {
      const path = canonicalPath ?? window.location.pathname;
      const canonical = `${window.location.origin}${path}`;
      setCanonical(canonical);
      setMetaTag('property', 'og:url', canonical);
    }

    const scriptId = 'dynamic-page-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const cleanup = document.getElementById(scriptId);
      if (cleanup) cleanup.remove();
    };
  }, [title, description, canonicalPath, noIndex, ogType, jsonLd]);
}
