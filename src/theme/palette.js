/**
 * Brand palette — the ONLY place raw colours are defined.
 * Warm orange family taken from the hero, darkest → lightest. Change these and the whole site updates.
 */
export const palette = {
  ink950: "#1F1A17", // near-black, warm — headings
  ink700: "#5F544D", // secondary text
  ember950: "#9E2E08", // deepest orange (gradient start)
  ember800: "#A8320A",
  ember700: "#D4470C", // dark orange
  ember500: "#F26A0C", // primary accent
  ember400: "#FF7E0F", // bright — page background
  ember300: "#FF8A14", // gradient end
  glow: "#FFB03A", // warm glow
  peach: "#FFD7A8", // light accent on orange
  cream: "#FFF1E6", // soft tint for chips / icon boxes
  panel: "#FBFAF8", // the hero's white panel
};

/** Hex → rgba string, e.g. alpha(palette.ink950, 0.2) */
export const alpha = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};
