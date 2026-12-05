/**
 * Geometry for the projects slider.
 * The open project sits in the middle; up to two neighbours on each side shrink into
 * smaller "peek" cards. Horizontal on large screens, vertical on phones and tablets.
 */
export const GAP = 16; // space between cards
export const VISIBLE = 2; // neighbours shown on each side

/** Shortest signed distance from `active` to `i` on a loop of `n` items. */
export const loopOffset = (i, active, n) => {
  let d = (i - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

/** Sizes of the open card and the two peek levels for the available width. */
export const getSizes = (width, horizontal) => {
  if (horizontal) {
    const peek = width >= 1250 ? [120, 84] : [92, 64];
    const side = 2 * (GAP + peek[0] + GAP + peek[1]);
    const w = Math.max(560, Math.min(920, width - side));
    const h = w > 760 ? 500 : 470;
    return { w, h, peek: [{ w: peek[0], h: h * 0.8 }, { w: peek[1], h: h * 0.62 }] };
  }
  const w = Math.min(width, 520);
  const h = Math.round(w * 0.56) + (w < 360 ? 350 : 310); // image + details (tags wrap to 2 rows on tiny screens)
  return { w, h, peek: [{ w: w * 0.9, h: 76 }, { w: w * 0.76, h: 56 }] };
};

/** Total height of the slider stage. */
export const stageHeight = ({ h, peek }, horizontal) =>
  horizontal ? h : h + 2 * (GAP + peek[0].h + GAP + peek[1].h);

/** Position and size of the card that is `d` steps away from the open one. */
export const getSlot = (d, sizes, horizontal) => {
  const a = Math.abs(d);
  const sign = Math.sign(d);
  const clamped = Math.min(a, VISIBLE);
  const box = clamped === 0 ? { w: sizes.w, h: sizes.h } : sizes.peek[clamped - 1];

  // distance from the centre of the open card to the centre of this card
  const main = horizontal ? sizes.w : sizes.h;
  const along = (p) => (horizontal ? p.w : p.h);
  let offset = 0;
  if (clamped >= 1) offset = main / 2 + GAP + along(sizes.peek[0]) / 2;
  if (clamped >= 2) offset += along(sizes.peek[0]) / 2 + GAP + along(sizes.peek[1]) / 2;

  return {
    x: horizontal ? sign * offset : 0,
    y: horizontal ? 0 : sign * offset,
    width: box.w,
    height: box.h,
    opacity: a > VISIBLE ? 0 : 1,
    zIndex: 10 - a,
  };
};
