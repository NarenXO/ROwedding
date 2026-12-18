import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimationContext } from '@/providers';

/**
 * Global fixed background that smoothly colour-shifts on scroll:
 * Gate (#5A0F1C) -> Hero/OpenCard (#FBF6EA) -> Families/Wedding (#F3E9D2)
 * -> Reception (#5A0F1C) -> Guest Guide/Moments (#FBF6EA) -> Thank You (#F3E9D2).
 */
export function AmbientBackground() {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useAnimationContext();

  useEffect(() => {
    const el = bgRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      });

      tl.fromTo(el, { backgroundColor: '#5A0F1C' }, { backgroundColor: '#FBF6EA', duration: 0.14 })
        .to(el, { backgroundColor: '#F3E9D2', duration: 0.24 })
        .to(el, { backgroundColor: '#5A0F1C', duration: 0.18 })
        .to(el, { backgroundColor: '#FBF6EA', duration: 0.26 })
        .to(el, { backgroundColor: '#F3E9D2', duration: 0.18 });
    }, bgRef);

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 bg-[#FBF6EA]"
      style={{ zIndex: 'var(--z-base)' }}
    />
  );
}
