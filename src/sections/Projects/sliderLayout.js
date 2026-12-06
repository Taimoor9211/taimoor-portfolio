/**
 * Geometry for the projects slider.
 * The open project sits in the middle; its neighbours shrink into smaller "peek" cards.
 * On wide screens there are four levels on each side: the third is tiny and the fourth is just
 * a short horizontal line, as if the cards were coming from far away. Phones show two (vertically).
 */
export const GAP = 16; // space between cards
const FAR_GAPS = [GAP, GAP, 12, 10]; // gap before each peek level (tighter for the far ones)

/** Shortest signed distance from `active` to `i` on a loop of `n` items. */
export const loopOffset = (i, active, n) => {
  let d = (i - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

const gapBefore = (k, horizontal) => (horizontal ? FAR_GAPS[k] : GAP);

/** Sizes of the open card and each peek level for the available width. */
export const getSizes = (width, horizontal) => {
  if (horizontal) {
    // widths of the peek levels; the far ones only when there is room beside a full-size open card
    const peek =
      width >= 1250 ? [120, 84, 50, 26] : width >= 1130 ? [104, 72, 44, 22] : width >= 980 ? [92, 64, 38] : [92, 64];
    const heights = [0.8, 0.62, 0.44];
    // the last level is not a card but a short horizontal line, like a dash at the end
    const LINE_H = 4;
    const side = 2 * peek.reduce((sum, p, k) => sum + gapBefore(k, true) + p, 0);
    const w = Math.max(500, Math.min(920, width - side));
    const h = w > 760 ? 500 : 470;
    return { w, h, peek: peek.map((pw, k) => ({ w: pw, h: k === 3 ? LINE_H : h * heights[k] })) };
  }
  const w = Math.min(width, 520);
  const h = Math.round(w * 0.56) + (w < 360 ? 350 : 310); // image + details (tags wrap to 2 rows on tiny screens)
  return { w, h, peek: [{ w: w * 0.9, h: 76 }, { w: w * 0.76, h: 56 }] };
};

/** Total height of the slider stage. */
export const stageHeight = ({ h, peek }, horizontal) =>
  horizontal ? h : h + 2 * peek.reduce((sum, p) => sum + GAP + p.h, 0);

/** Position and size of the card that is `d` steps away from the open one. */
export const getSlot = (d, sizes, horizontal) => {
  const visible = sizes.peek.length;
  const a = Math.abs(d);
  const sign = Math.sign(d);
  const clamped = Math.min(a, visible);
  const box = clamped === 0 ? { w: sizes.w, h: sizes.h } : sizes.peek[clamped - 1];

  // distance from the centre of the open card to the centre of this card
  const along = (p) => (horizontal ? p.w : p.h);
  let offset = 0;
  let prev = along(sizes);
  for (let k = 0; k < clamped; k++) {
    const cur = along(sizes.peek[k]);
    offset += prev / 2 + gapBefore(k, horizontal) + cur / 2;
    prev = cur;
  }

  // the far cards fade a little, the sliver at the very end the most
  const fade = [1, 1, 1, 0.85, 0.75];
  return {
    x: horizontal ? sign * offset : 0,
    y: horizontal ? 0 : sign * offset,
    width: box.w,
    height: box.h,
    opacity: a > visible ? 0 : fade[a] ?? 1,
    zIndex: 10 - a,
  };
};
