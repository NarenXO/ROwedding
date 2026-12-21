import type { ReactNode } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { AnimationProvider } from './AnimationProvider';
import { SmoothScrollProvider } from './SmoothScrollProvider';

export interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <AnimationProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </AnimationProvider>
    </ThemeProvider>
  );
}
