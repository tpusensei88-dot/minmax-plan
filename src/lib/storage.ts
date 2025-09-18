import { AppState } from '@/types';

const STORAGE_KEY = 'minimal-maximal-plan-data';

export const storage = {
  save: (data: AppState): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  },

  load: (): AppState | null => {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load data from localStorage:', error);
      return null;
    }
  },

  clear: (): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
    }
  },

  export: (): string => {
    if (typeof window === 'undefined') return '{}';
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data || '{}';
    } catch (error) {
      console.error('Failed to export data:', error);
      return '{}';
    }
  },

  import: (jsonData: string): AppState | null => {
    try {
      const data = JSON.parse(jsonData);
      return data;
    } catch (error) {
      console.error('Failed to import data:', error);
      return null;
    }
  }
};
