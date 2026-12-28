import type { PlatformSettings } from '../types';

export const SITE_CONFIG: PlatformSettings = {
  siteName: 'Про ИИ просто',
  tagline: 'Практические материалы об ИИ простым языком',
  description:
    'Образовательная платформа об искусственном интеллекте, дизайне, маркетинге, автоматизации и цифровых инструментах для пользователей без технического бэкграунда.',
  defaultLanguage: 'ru',
  socialLinks: [],
  featureFlags: {
    paidProducts: false,
    automationPacks: false,
    aiAssistants: false,
    digitalStore: false,
    userAccounts: false,
    purchaseHistory: false,
    learningProgress: false,
    adminPanelEnabled: false,
  },
};

export const STORAGE_KEYS = {
  theme: 'pro-ai-theme',
  savedPublications: 'pro-ai-saved-publications',
  checklistPrefix: 'pro-ai-checklist:',
} as const;
