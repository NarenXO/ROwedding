/**
 * Design System Tokens
 * Single source of truth for typography, spacing, colors, animation,
 * radii, shadows, container widths, and z-index layers.
 */

export const colorTokens = {
  background: {
    primary: '#0E0E10',
    elevated: '#141417',
    surface: '#1A1A1F',
    overlay: 'rgba(14, 14, 16, 0.88)',
  },
  text: {
    primary: '#F4EFE6',
    secondary: '#C8C0B4',
    muted: '#8E877C',
    inverse: '#0E0E10',
  },
  accent: {
    primary: '#C9A96E',
    hover: '#D6BA8A',
    muted: '#9A7F4E',
    subtle: 'rgba(201, 169, 110, 0.14)',
  },
  border: {
    subtle: 'rgba(244, 239, 230, 0.08)',
    default: 'rgba(244, 239, 230, 0.14)',
    accent: 'rgba(201, 169, 110, 0.28)',
  },
} as const;

export const typographyTokens = {
  fontFamily: {
    display: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    sans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': 'clamp(1.75rem, 3vw, 2.25rem)',
    '4xl': 'clamp(2.25rem, 4.5vw, 3.5rem)',
    display: 'clamp(2.75rem, 6vw, 5.25rem)',
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
  },
  lineHeight: {
    tight: 1.05,
    snug: 1.2,
    normal: 1.5,
    relaxed: 1.65,
    loose: 1.85,
  },
  letterSpacing: {
    tighter: '-0.03em',
    tight: '-0.015em',
    normal: '0em',
    wide: '0.06em',
    wider: '0.14em',
    widest: '0.24em',
  },
} as const;

export const spacingTokens = {
  px: '1px',
  0: '0rem',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
  gutter: 'clamp(1.25rem, 4vw, 3.5rem)',
  sectionSm: 'clamp(4rem, 8vw, 6.5rem)',
  sectionMd: 'clamp(6rem, 12vw, 10rem)',
  sectionLg: 'clamp(8rem, 16vw, 14rem)',
} as const;

export const animationTokens = {
  duration: {
    instant: 0.15,
    fast: 0.3,
    normal: 0.6,
    slow: 0.9,
    cinematic: 1.2,
    luxurious: 1.6,
  },
  easing: {
    linear: [0, 0, 1, 1] as const,
    easeOut: [0.16, 1, 0.3, 1] as const,
    cinematic: [0.22, 1, 0.36, 1] as const,
    silk: [0.4, 0, 0.2, 1] as const,
    gsapCinematic: 'power3.out',
    gsapSilk: 'power2.inOut',
    gsapExpo: 'expo.out',
  },
  stagger: {
    tight: 0.05,
    normal: 0.1,
    relaxed: 0.16,
  },
} as const;

export const radiusTokens = {
  none: '0px',
  xs: '2px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  full: '9999px',
} as const;

export const shadowTokens = {
  none: 'none',
  soft: '0 8px 30px rgba(0, 0, 0, 0.28)',
  medium: '0 16px 48px rgba(0, 0, 0, 0.4)',
  elevated: '0 24px 64px rgba(0, 0, 0, 0.56)',
  glow: '0 0 40px rgba(201, 169, 110, 0.12)',
  inner: 'inset 0 1px 0 rgba(244, 239, 230, 0.06)',
} as const;

export const containerTokens = {
  narrow: '42rem',
  content: '60rem',
  wide: '76rem',
  max: '90rem',
  full: '100%',
} as const;

export const zIndexTokens = {
  base: 0,
  content: 10,
  sticky: 20,
  header: 30,
  overlay: 40,
  modal: 50,
  toast: 60,
  preloader: 100,
} as const;

export const designTokens = {
  colors: colorTokens,
  typography: typographyTokens,
  spacing: spacingTokens,
  animation: animationTokens,
  radius: radiusTokens,
  shadows: shadowTokens,
  containers: containerTokens,
  zIndex: zIndexTokens,
} as const;

export type DesignTokens = typeof designTokens;
export type ColorTokens = typeof colorTokens;
export type TypographyTokens = typeof typographyTokens;
export type SpacingTokens = typeof spacingTokens;
export type AnimationTokens = typeof animationTokens;
export type RadiusTokens = typeof radiusTokens;
export type ShadowTokens = typeof shadowTokens;
export type ContainerTokens = typeof containerTokens;
export type ZIndexTokens = typeof zIndexTokens;
