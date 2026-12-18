import type { ReactNode } from 'react';

export interface SectionPlaceholderProps {
  id: string;
  title: string;
  as?: 'section' | 'footer';
  headingLevel?: 'h1' | 'h2';
  children?: ReactNode;
}

/**
 * Reusable placeholder section shell.
 * Displays only its section name centered on screen with large spacing
 * and editorial typography.
 */
export function SectionPlaceholder({
  id,
  title,
  as = 'section',
  headingLevel = 'h2',
}: SectionPlaceholderProps) {
  const Component = as;
  const Heading = headingLevel;

  return (
    <Component
      id={id}
      className="relative flex min-h-dvh w-full items-center justify-center px-[var(--space-gutter)] py-[var(--space-section-lg)]"
    >
      <div className="mx-auto flex w-full max-w-[var(--container-wide)] items-center justify-center">
        <Heading
          className="text-center font-display font-normal tracking-[var(--tracking-widest)] text-text-primary uppercase"
          style={{
            fontSize: 'var(--text-4xl)',
            lineHeight: 'var(--leading-tight)',
          }}
        >
          {title}
        </Heading>
      </div>
    </Component>
  );
}
