import { AuthUser } from '../components/AuthSystem';

const STORAGE_KEYS = {
  USER: 'ai_learning_user',
  LANGUAGE: 'ai_learning_language',
} as const;

export const storage = {
  // User management
  saveUser: (user: AuthUser) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.warn('Failed to save user to localStorage:', error);
    }
  },

  getUser: (): AuthUser | null => {
    try {
      const userStr = localStorage.getItem(STORAGE_KEYS.USER);
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.warn('Failed to get user from localStorage:', error);
      return null;
    }
  },

  removeUser: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
      console.warn('Failed to remove user from localStorage:', error);
    }
  },

  // Language preference
  saveLanguage: (language: string) => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    } catch (error) {
      console.warn('Failed to save language to localStorage:', error);
    }
  },

  getLanguage: (): string | null => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    } catch (error) {
      console.warn('Failed to get language from localStorage:', error);
      return null;
    }
  },
};