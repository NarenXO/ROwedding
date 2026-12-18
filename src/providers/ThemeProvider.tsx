import { createContext, useContext, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { designTokens } from '@/design-system';
import type { DesignTokens } from '@/design-system';

export type ThemeMode = 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  tokens: DesignTokens;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = 'dark';
    root.style.colorScheme = 'dark';
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode: 'dark',
      tokens: designTokens,
    }),
    [],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
