/**
 * Shared mobile-only motion tokens (Phase 3.4).
 * Ensures a consistent, refined luxury animation language across mobile views
 * without excessive bounce, long delays, or desktop side effects.
 */
export const MOBILE_EASE = [0.22, 1, 0.36, 1] as const;
export const MOBILE_CINEMATIC_EASE = [0.19, 1, 0.22, 1] as const;

export const MOBILE_TAP_SPRING = {
  type: 'spring',
  stiffness: 460,
  damping: 32,
  mass: 0.6,
} as const;

export const MOBILE_SHEET_TRANSITION = {
  duration: 0.3,
  ease: MOBILE_EASE,
} as const;

export const MOBILE_BACKDROP_TRANSITION = {
  duration: 0.22,
  ease: MOBILE_EASE,
} as const;

export const MOBILE_VIEWPORT = {
  once: true,
  amount: 0.08,
} as const;
