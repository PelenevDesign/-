import { SEED_CATEGORIES, SEED_PUBLICATIONS } from '../data';
import type { Publication, PublicationFilter } from '../types';
import type { PublicationRepository } from './contracts';

function matchesFilter(pub: Publication, filter: PublicationFilter): boolean {
  if (filter.status && pub.status !== filter.status) {
    return false;
  }
  if (filter.categoryId && pub.categoryId !== filter.categoryId) {
    return false;
  }
  if (filter.categorySlug) {
    const category = SEED_CATEGORIES.find((c) => c.slug === filter.categorySlug);
    if (!category || pub.categoryId !== category.id) return false;
  }
  if (filter.format && pub.format !== filter.format) {
    return false;
  }
  if (filter.difficulty && pub.difficulty !== filter.difficulty) {
    return false;
  }
  if (filter.tag) {
    const needle = filter.tag.trim().toLowerCase();
    if (!pub.tags.some((t) => t.toLowerCase() === needle)) return false;
  }
  if (filter.query) {
    const q = filter.query.trim().toLowerCase();
    if (q) {
      const haystack = [pub.title, pub.excerpt, ...pub.tags].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }
  }
  return true;
}

function sortByDateDesc(list: Publication[]): Publication[] {
  return [...list].sort((a, b) => {
    const tA = new Date(a.publishedAt ?? a.updatedAt).getTime();
    const tB = new Date(b.publishedAt ?? b.updatedAt).getTime();
    return tB - tA;
  });
}

function sortPublications(list: Publication[], sort: PublicationFilter['sort'] = 'newest'): Publication[] {
  if (sort === 'shortest') {
    return [...list].sort((a, b) => a.duration.minutes - b.duration.minutes);
  }
  return sortByDateDesc(list);
}

/**
 * Временная локальная реализация репозитория публикаций.
 * Публичная часть по умолчанию возвращает только материалы со статусом `published`.
 */
export const publicationService: PublicationRepository = {
  async getAll(filter = {}) {
    return sortPublications(
      SEED_PUBLICATIONS.filter((pub) => matchesFilter(pub, filter)),
      filter.sort
    );
  },

  async getPublished(filter = {}) {
    return this.getAll({ ...filter, status: 'published' });
  },

  async getBySlug(slug: string, options = {}) {
    const normalized = slug.trim().toLowerCase();
    const found = SEED_PUBLICATIONS.find((pub) => pub.slug === normalized) ?? null;
    if (!found) return null;
    if (!options.includeUnpublished && found.status !== 'published') return null;
    return {
      ...found,
      blocks: [...found.blocks].sort((a, b) => a.order - b.order),
    };
  },

  async getRelated(publication: Publication, limit = 3) {
    const explicit = publication.relatedIds
      .map((id) => SEED_PUBLICATIONS.find((p) => p.id === id && p.status === 'published'))
      .filter((p): p is Publication => Boolean(p));

    if (explicit.length >= limit) {
      return explicit.slice(0, limit);
    }

    const usedIds = new Set([publication.id, ...explicit.map((p) => p.id)]);
    const sameCategory = SEED_PUBLICATIONS.filter(
      (p) =>
        p.status === 'published' &&
        !usedIds.has(p.id) &&
        p.categoryId === publication.categoryId
    );
    return [...explicit, ...sameCategory].slice(0, limit);
  },

  async getAllTags() {
    const tagSet = new Set<string>();
    for (const pub of SEED_PUBLICATIONS) {
      if (pub.status !== 'published') continue;
      for (const tag of pub.tags) tagSet.add(tag);
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b, 'ru'));
  },
};
