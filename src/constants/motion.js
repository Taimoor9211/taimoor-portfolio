/** Shared easing curve used by every entrance animation (a soft "expo out"). */
export const EASE = [0.16, 1, 0.3, 1];

/** Props for a simple fade-and-rise entrance that plays on mount. */
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});
