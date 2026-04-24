import { create } from 'zustand';

type Mode = 'system' | 'light' | 'dark';

interface ThemeStore {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  mode: 'system',
  setMode: (mode) => set({ mode }),
}));
