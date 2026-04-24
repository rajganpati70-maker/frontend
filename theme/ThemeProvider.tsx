import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeColors, darkTheme, lightTheme } from './colors';
import { useThemeStore } from '@/store/theme';

interface ThemeContextValue {
  colors: ThemeColors;
  toggle: () => void;
  mode: 'system' | 'light' | 'dark';
  setMode: (mode: 'system' | 'light' | 'dark') => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const { mode, setMode } = useThemeStore();

  const colors = useMemo<ThemeColors>(() => {
    const resolved = mode === 'system' ? system : mode;
    return resolved === 'dark' ? darkTheme : lightTheme;
  }, [mode, system]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      colors,
      mode,
      setMode,
      toggle: () => setMode(colors.name === 'dark' ? 'light' : 'dark'),
    }),
    [colors, mode, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
