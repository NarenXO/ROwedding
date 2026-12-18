/**
 * Static warm ivory desktop margin backdrop.
 * Individual sections own their own solid backgrounds and stack in normal flow.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 bg-[#FBF4E4]"
      style={{ zIndex: 'var(--z-base)' }}
    />
  );
}
