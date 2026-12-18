import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import type { ScrollToOptions } from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimationContext } from './AnimationProvider';

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: ScrollToOptions) => void;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export interface SmoothScrollProviderProps {
  children: ReactNode;
}

const setNativeScrollLock = (locked: boolean) => {
  if (typeof document === 'undefined') return;
  const value = locked ? 'hidden' : '';
  document.documentElement.style.overflow = value;
  document.body.style.overflow = value;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const isLockedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.072,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    if (isLockedRef.current) {
      lenis.stop();
    }

    setLenisInstance(lenis);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      if (lenisInstance) {
        lenisInstance.scrollTo(target, options);
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
      } else if (typeof target === 'string') {
        document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
      } else {
        target.scrollIntoView({ behavior: 'auto' });
      }
    },
    [lenisInstance],
  );

  const stop = useCallback(() => {
    isLockedRef.current = true;
    setNativeScrollLock(true);
    lenisInstance?.stop();
  }, [lenisInstance]);

  const start = useCallback(() => {
    isLockedRef.current = false;
    setNativeScrollLock(false);
    lenisInstance?.start();
  }, [lenisInstance]);

  useEffect(() => {
    return () => {
      setNativeScrollLock(false);
    };
  }, []);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis: lenisInstance,
      scrollTo,
      stop,
      start,
    }),
    [lenisInstance, scrollTo, stop, start],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error('useSmoothScroll must be used within a SmoothScrollProvider');
  }
  return context;
}
