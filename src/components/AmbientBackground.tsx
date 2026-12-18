/**
 * Static brick-red paper grain backdrop (#8A2B2B + tileable paper.webp).
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 bg-[#8A2B2B]"
      style={{
        zIndex: 'var(--z-base)',
        backgroundImage: "url('/images/art/paper.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: '512px 512px',
      }}
    />
  );
}
