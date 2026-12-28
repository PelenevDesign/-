/**
 * Настройки платформы и заготовки типов для будущих этапов развития.
 * Платный функционал, регистрация и ИИ-помощники на текущем этапе не реализованы.
 */

export interface FeatureFlags {
  paidProducts: boolean;
  automationPacks: boolean;
  aiAssistants: boolean;
  digitalStore: boolean;
  userAccounts: boolean;
  purchaseHistory: boolean;
  learningProgress: boolean;
  adminPanelEnabled: boolean;
}

export interface PlatformSettings {
  siteName: string;
  tagline: string;
  description: string;
  defaultLanguage: 'ru';
  contactEmail?: string;
  socialLinks: Array<{
    label: string;
    url: string;
  }>;
  featureFlags: FeatureFlags;
}

/** Заготовки моделей для будущего расширения (БД / личный кабинет / монетизация) */
export type UserRole = 'visitor' | 'member' | 'editor' | 'admin';

export interface FutureUserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
}

export interface FutureLearningProgress {
  userId: string;
  publicationId: string;
  completedBlockIds: string[];
  percent: number;
  lastVisitedAt: string;
}

export interface FutureDigitalProduct {
  id: string;
  slug: string;
  kind: 'course' | 'automation_pack' | 'ai_assistant' | 'template';
  title: string;
  priceRub: number;
  isPublished: boolean;
}

export interface FuturePurchaseRecord {
  id: string;
  userId: string;
  productId: string;
  amountRub: number;
  purchasedAt: string;
  status: 'pending' | 'paid' | 'refunded';
}

export type ThemeMode = 'light' | 'dark';
