import { useRef } from 'react';
import { CinematicReveal, useSlideInArt } from '@/components';
import { GOUACHE_ART } from '@/data/assets';

export default function HeroSection() {
  const palmsRef = useRef<HTMLImageElement | null>(null);
  const gopuramRef = useRef<HTMLImageElement | null>(null);

  useSlideInArt(palmsRef, 'left', 56);
  useSlideInArt(gopuramRef, 'right', 56);

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-dvh w-full justify-center overflow-hidden bg-[#8A2B2B]"
      style={{
        backgroundImage: "url('/images/art/paper.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: '512px 512px',
      }}
    >
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col justify-between overflow-hidden px-6 py-12">
        {/* Flourishes at 12% opacity */}
        <img
          src={GOUACHE_ART.flourish1.webp}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-4 w-40 opacity-12"
        />
        <img
          src={GOUACHE_ART.flourish2.webp}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 left-4 w-40 opacity-12"
        />

        {/* couple-window top-left */}
        <CinematicReveal className="relative z-10 w-52 self-start sm:w-56">
          <img
            src={GOUACHE_ART.coupleWindow.webp}
            alt={GOUACHE_ART.coupleWindow.alt}
            className="h-auto w-full object-contain"
          />
        </CinematicReveal>

        {/* monogram centre */}
        <CinematicReveal delay={0.1} className="relative z-10 my-8 flex justify-center">
          <img
            src={GOUACHE_ART.monogram.webp}
            alt={GOUACHE_ART.monogram.alt}
            className="h-24 w-auto object-contain sm:h-28"
          />
        </CinematicReveal>

        {/* palms (left) & gopuram (right) slide in from edges on scroll */}
        <div className="relative z-10 flex items-end justify-between gap-4 pt-4">
          <img
            ref={palmsRef}
            src={GOUACHE_ART.palms.webp}
            alt={GOUACHE_ART.palms.alt}
            loading="lazy"
            className="h-44 w-auto object-contain will-change-transform sm:h-48"
          />
          <img
            ref={gopuramRef}
            src={GOUACHE_ART.gopuram.webp}
            alt={GOUACHE_ART.gopuram.alt}
            loading="lazy"
            className="h-48 w-auto object-contain will-change-transform sm:h-52"
          />
        </div>
      </div>
    </section>
  );
}
