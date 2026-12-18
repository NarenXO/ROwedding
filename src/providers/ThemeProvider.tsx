import { createContext, useContext, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { designTokens } from '@/design-system';
import type { DesignTokens } from '@/design-system';

export type ThemeMode = 'light';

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
    root.dataset.theme = 'light';
    root.style.colorScheme = 'light';
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode: 'light',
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
