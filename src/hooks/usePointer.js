import { useMotionValue } from "framer-motion";

/**
 * Tracks the cursor over an element as motion values in the range -1…1
 * (0 = centre). Spread `handlers` onto the element you want to track.
 */
const usePointer = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handlers = {
    onMouseMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      x.set(((e.clientX - r.left) / r.width) * 2 - 1);
      y.set(((e.clientY - r.top) / r.height) * 2 - 1);
    },
    onMouseLeave: () => {
      x.set(0);
      y.set(0);
    },
  };

  return { x, y, handlers };
};

export default usePointer;
