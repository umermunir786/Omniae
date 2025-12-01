import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import {Storage} from '@/services/storage';
import {UserType} from '@/types/user';

interface ThemeState {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      setTheme: (theme: 'dark' | 'light') => set({theme}),
    }),
    {
      name: 'theme-storage',
      storage: Storage,
    },
  ),
);

export type ThemeStates = ThemeState;
