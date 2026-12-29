import type { ReactNode } from 'react';
import { AmbientBackground, ScrollProgressHairline } from '@/components';

export interface GlobalLayoutProps {
  children: ReactNode;
  loadingScreen?: ReactNode;
  envelopeIntro?: ReactNode;
  scrollCue?: ReactNode;
}

export function GlobalLayout({ children, loadingScreen, envelopeIntro, scrollCue }: GlobalLayoutProps) {
  return (
    <div className="relative min-h-dvh w-full bg-transparent text-text-primary antialiased">
      <AmbientBackground />
      <ScrollProgressHairline />
      <header className="relative" style={{ zIndex: 'var(--z-header)' }}>
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-50 rounded-sm bg-bg-elevated px-4 py-2 text-xs tracking-widest text-accent-primary uppercase shadow-medium"
        >
          Skip to main content
        </a>
      </header>
      <div className="relative" style={{ zIndex: 'var(--z-content)' }}>
        {children}
      </div>
      {scrollCue}
      {envelopeIntro}
      {loadingScreen}
    </div>
  );
}
