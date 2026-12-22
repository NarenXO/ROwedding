import { motion } from 'framer-motion';
import { useAnimationContext } from '@/providers';

const DUST_PARTICLES = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: `${(index * 19 + 7) % 92 + 4}%`,
  top: `${(index * 23 + 11) % 86 + 7}%`,
  size: index % 3 === 0 ? 3 : 2,
  driftY: -18 - (index % 4) * 6,
  driftX: (index % 2 === 0 ? 1 : -1) * (6 + (index % 3) * 4),
  duration: 9 + (index % 5) * 2.2,
  delay: (index % 7) * 0.8,
}));

/**
 * Static warm ivory desktop margin backdrop with subtle slow-floating gold dust particles.
 * Individual sections own their own solid backgrounds and stack in normal flow.
 */
export function AmbientBackground() {
  const { prefersReducedMotion } = useAnimationContext();

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[#FBF4E4]"
        style={{ zIndex: 'var(--z-base)' }}
      />
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
          style={{ zIndex: 'var(--z-sticky)' }}
        >
          {DUST_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              initial={{ opacity: 0, y: 0, x: 0 }}
              animate={{
                opacity: [0, 0.28, 0.14, 0],
                y: [0, particle.driftY, particle.driftY * 1.4],
                x: [0, particle.driftX, 0],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
              }}
              className="absolute rounded-full bg-[#D8B979] will-change-transform"
            />
          ))}
        </div>
      )}
    </>
  );
}
