import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAnimationContext } from '@/providers';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  alpha: number;
  phase: number;
}

const PARTICLE_COUNT = 26;

/**
 * Subtle, non-distracting ambient backdrop:
 * warm radial light, gentle peripheral vignette, and slow floating motes.
 * Persists continuously across sections for an uninterrupted story.
 */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefersReducedMotion } = useAnimationContext();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.4,
      speedY: 0.08 + Math.random() * 0.16,
      driftX: (Math.random() - 0.5) * 0.12,
      alpha: 0.08 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (time: number) => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        particle.y -= particle.speedY;
        particle.x += particle.driftX + Math.sin(time * 0.0004 + particle.phase) * 0.06;

        if (particle.y < -8) {
          particle.y = height + 8;
          particle.x = Math.random() * width;
        }
        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;

        const twinkle = 0.75 + 0.25 * Math.sin(time * 0.0008 + particle.phase);
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(214, 186, 138, ${particle.alpha * twinkle})`;
        context.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 'var(--z-base)' }}
    >
      {/* Barely visible warm ambient glow */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0.55, scale: 1 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.6, scale: 1 }
            : {
                opacity: [0.5, 0.72, 0.5],
                scale: [1, 1.04, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(65% 55% at 50% 42%, rgba(201, 169, 110, 0.085) 0%, rgba(201, 169, 110, 0.025) 42%, transparent 72%)',
        }}
      />

      {/* Soft floating particles */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
      )}

      {/* Gentle peripheral vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(85% 85% at 50% 50%, transparent 48%, rgba(8, 8, 10, 0.72) 100%)',
        }}
      />
    </div>
  );
}
