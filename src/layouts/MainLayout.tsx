import type { ReactNode } from 'react';

export interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="envelope-border-pattern relative w-full focus:outline-none"
    >
      {children}
    </main>
  );
}
