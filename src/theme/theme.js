import { palette as p, alpha } from "./palette.js";

/**
 * Semantic design tokens built from the palette (same orange as the hero).
 * - tailwind.config.js reads `colors`, `shadows` and `fonts` from here,
 *   so classes like bg-accent / text-ink / shadow-lift all come from this file.
 */
export const colors = {
  paper: p.panel, // light card / panel background
  surface: "#FFFFFF", // cards
  ink: {
    DEFAULT: p.ink950, // headings / main text
    soft: "#3A302A", // body text
    muted: p.ink700, // secondary text
  },
  line: alpha(p.ember700, 0.14), // borders & dividers
  accent: {
    DEFAULT: p.ember500, // buttons, highlights
    light: p.peach, // highlight on orange backgrounds
    soft: p.cream, // tinted chips / icon boxes
  },
  ember: {
    deep: p.ember800,
    dark: p.ember700,
    DEFAULT: p.ember500,
    bright: p.ember400,
    glow: p.glow,
  },
};

export const shadows = {
  soft: `0 1px 2px ${alpha(p.ember950, 0.04)}, 0 12px 30px -14px ${alpha(p.ember950, 0.28)}`,
  lift: `0 2px 4px ${alpha(p.ember950, 0.05)}, 0 24px 48px -16px ${alpha(p.ember800, 0.45)}`,
  button: `0 18px 40px -12px ${alpha(p.ember950, 0.45)}`,
};

export const fonts = {
  sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
  serif: ['"Instrument Serif"', "Georgia", "serif"],
  display: ['"Anton"', "Impact", "sans-serif"],
};
