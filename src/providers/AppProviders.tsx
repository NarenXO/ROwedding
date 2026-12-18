import type { ReactNode } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { AnimationProvider } from './AnimationProvider';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import { AudioProvider } from './AudioProvider';

export interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <AnimationProvider>
        <SmoothScrollProvider>
          <AudioProvider>{children}</AudioProvider>
        </SmoothScrollProvider>
      </AnimationProvider>
    </ThemeProvider>
  );
}
