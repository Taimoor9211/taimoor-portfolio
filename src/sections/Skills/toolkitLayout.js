import { loopOffset } from "../Projects/sliderLayout";

const GAP = 18;
export const SCALES = [1.1, 0.9, 0.78, 0.78]; // middle card, then each neighbour outwards

/** Card size and the resting place of every step away from the middle, for the available width. */
export const getLayout = (width) => {
  const w = width >= 640 ? 260 : Math.round(Math.min(250, Math.max(212, width * 0.74)));
  const visible = width >= 1100 ? 2 : 1; // neighbours shown on each side
  const xs = [0];
  for (let k = 1; k <= visible + 1; k++) xs.push(xs[k - 1] + (w * (SCALES[k - 1] + SCALES[k])) / 2 + GAP);
  return {
    w,
    h: Math.max(372, Math.round(w * 1.46)), // narrow cards still need room for all their content
    xs,
    opacities: xs.map((_, k) => (k === 0 ? 1 : k <= visible ? 0.92 : 0)),
    step: xs[1], // pixels of drag that move the slider by one card
  };
};

/** Look of card `i` at any slider position, including the fractions between two cards. */
export const getSlot = (i, pos, total, { xs, opacities }) => {
  const d = loopOffset(i, pos, total);
  const last = xs.length - 1;
  const a = Math.min(Math.abs(d), last);
  const k = Math.min(Math.floor(a), last - 1);
  const mix = (values) => values[k] + (values[k + 1] - values[k]) * (a - k);
  return {
    x: Math.sign(d) * mix(xs),
    scale: mix(SCALES),
    opacity: mix(opacities),
    zIndex: 10 - Math.round(a),
    visibility: a >= last ? "hidden" : "visible", // off-stage cards cost nothing to draw
  };
};
