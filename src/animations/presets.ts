import type { Transition, Variants } from 'framer-motion';
import { animationTokens } from '@/design-system';

export type SlideDirection = 'up' | 'down' | 'left' | 'right';

export interface PresetOptions {
  duration?: number;
  delay?: number;
  ease?: readonly [number, number, number, number];
}

export interface SlidePresetOptions extends PresetOptions {
  direction?: SlideDirection;
  distance?: number;
}

export interface ScalePresetOptions extends PresetOptions {
  initialScale?: number;
}

export interface ParallaxPresetOptions {
  speed?: number;
  yPercent?: number;
  scrub?: boolean | number;
}

export interface MaskPresetOptions extends PresetOptions {
  origin?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

const defaultTransition = (options: PresetOptions = {}): Transition => ({
  duration: options.duration ?? animationTokens.duration.normal,
  delay: options.delay ?? 0,
  ease: [...(options.ease ?? animationTokens.easing.cinematic)],
});

/**
 * Fade preset — pure opacity transition on the compositor thread.
 */
export const createFadePreset = (options: PresetOptions = {}): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: defaultTransition(options),
  },
  exit: {
    opacity: 0,
    transition: defaultTransition({
      ...options,
      duration: options.duration ?? animationTokens.duration.fast,
    }),
  },
});

export const fadePreset: Variants = createFadePreset();

/**
 * Slide preset — directional translate + opacity.
 */
export const createSlidePreset = (options: SlidePresetOptions = {}): Variants => {
  const { direction = 'up', distance = 32, ...rest } = options;

  const axisOffset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  }[direction];

  return {
    hidden: {
      opacity: 0,
      x: axisOffset.x,
      y: axisOffset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: defaultTransition(rest),
    },
    exit: {
      opacity: 0,
      x: axisOffset.x * 0.5,
      y: axisOffset.y * 0.5,
      transition: defaultTransition({
        ...rest,
        duration: rest.duration ?? animationTokens.duration.fast,
      }),
    },
  };
};

export const slidePreset: Variants = createSlidePreset();

/**
 * Scale preset — subtle scale + opacity for focal elements.
 */
export const createScalePreset = (options: ScalePresetOptions = {}): Variants => {
  const { initialScale = 0.94, ...rest } = options;

  return {
    hidden: {
      opacity: 0,
      scale: initialScale,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: defaultTransition(rest),
    },
    exit: {
      opacity: 0,
      scale: initialScale,
      transition: defaultTransition({
        ...rest,
        duration: rest.duration ?? animationTokens.duration.fast,
      }),
    },
  };
};

export const scalePreset: Variants = createScalePreset();

/**
 * Reveal preset — editorial vertical reveal with gentle settle.
 */
export const createRevealPreset = (options: PresetOptions = {}): Variants => ({
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition({
      duration: options.duration ?? animationTokens.duration.slow,
      delay: options.delay ?? 0,
      ease: options.ease ?? animationTokens.easing.easeOut,
    }),
  },
});

export const revealPreset: Variants = createRevealPreset();

/**
 * Parallax preset — GSAP ScrollTrigger configuration factory for depth layers.
 */
export const createParallaxPreset = (options: ParallaxPresetOptions = {}) => {
  const { speed = 1, yPercent = -15, scrub = true } = options;

  return {
    yPercent: yPercent * speed,
    ease: 'none',
    scrollTrigger: {
      start: 'top bottom',
      end: 'bottom top',
      scrub,
    },
  } as const;
};

export const parallaxPreset = createParallaxPreset();

/**
 * Mask preset — clip-path geometric reveal.
 */
export const createMaskPreset = (options: MaskPresetOptions = {}): Variants => {
  const { origin = 'bottom', ...rest } = options;

  const hiddenClip = {
    bottom: 'inset(100% 0% 0% 0%)',
    top: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
    center: 'inset(50% 50% 50% 50%)',
  }[origin];

  return {
    hidden: {
      clipPath: hiddenClip,
      opacity: 0,
    },
    visible: {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      transition: defaultTransition({
        duration: rest.duration ?? animationTokens.duration.cinematic,
        delay: rest.delay ?? 0,
        ease: rest.ease ?? animationTokens.easing.cinematic,
      }),
    },
  };
};

export const maskPreset: Variants = createMaskPreset();

export const animationPresets = {
  Fade: fadePreset,
  Slide: slidePreset,
  Scale: scalePreset,
  Reveal: revealPreset,
  Parallax: parallaxPreset,
  Mask: maskPreset,
} as const;
