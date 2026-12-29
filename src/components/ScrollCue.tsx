import { useCallback, useEffect, useState } from 'react';
import { useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const SCROLL_CUE_HIDE_AFTER = 64;

const hasOpenedInSession = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
};

/**
 * Readable floating "Scroll" button that appears once the envelope + reveal stage have finished,
 * so guests immediately know the invitation continues downwards. It tucks itself away as soon as
 * the guest actually starts scrolling and returns when they are back at the very top.
 */
export function ScrollCue() {
  const { scrollTo } = useSmoothScroll();
  const [showCue, setShowCue] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Reveal only after the gatefold intro has fully dissolved (or straight away for returning guests)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timer: number | undefined;

    const scheduleShow = (delay: number) => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => setShowCue(true), delay);
    };

    if (hasOpenedInSession()) {
      scheduleShow(900);
    }

    const handleIntroComplete = () => scheduleShow(600);

    document.addEventListener('ro-wedding-intro-complete', handleIntroComplete);

    return () => {
      document.removeEventListener('ro-wedding-intro-complete', handleIntroComplete);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => setHasScrolled(window.scrollY > SCROLL_CUE_HIDE_AFTER);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = useCallback(() => {
    if (typeof window === 'undefined') return;

    const nextSection = document.getElementById('open-card');

    if (nextSection) {
      scrollTo(nextSection, { duration: 1.15, offset: 0 });
      return;
    }

    scrollTo(window.scrollY + window.innerHeight * 0.85, { duration: 1.15 });
  }, [scrollTo]);

  const isVisible = showCue && !hasScrolled;

  return (
    <div
      className={`pointer-events-none fixed right-2.5 bottom-[max(0.9rem,env(safe-area-inset-bottom))] z-40 flex justify-end transition-all duration-700 ease-out sm:right-5 sm:bottom-6 ${
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Scroll down to continue viewing the wedding invitation"
        aria-hidden={!isVisible}
        className={`group flex flex-col items-center gap-0.5 rounded-full border border-[#C89A4B]/80 bg-[#4A121D]/95 px-3 py-2 text-[#F7E7C8] shadow-[0_8px_20px_rgba(74,18,29,0.34)] transition-transform duration-300 hover:scale-[1.04] hover:border-[#E3BE78] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89A4B] ${
          isVisible ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4 animate-bounce text-[#F0CE8C] motion-reduce:animate-none sm:h-[18px] sm:w-[18px]"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 4v14" />
          <path d="M6 12.5 12 18.5 18 12.5" />
        </svg>
        <span className="font-sans text-[11px] leading-[1.2] font-semibold tracking-[0.14em] uppercase sm:text-[12.5px]">
          Scroll
        </span>
      </button>
    </div>
  );
}
