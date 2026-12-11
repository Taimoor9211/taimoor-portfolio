import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent } from "framer-motion";
import { cn } from "../../utils/cn";

/**
 * Dot on a timeline that fills once the progress line reaches it. `tracks` are refs to the
 * full-length (unscaled) lines, vertical or horizontal; the one currently visible is used.
 */
const TimelineNode = ({ progress, tracks, delay = 0, className }) => {
  const ref = useRef(null);
  const [filled, setFilled] = useState(false);

  const check = useCallback(
    (p) => {
      const track = tracks.map((t) => t.current?.getBoundingClientRect()).find((r) => r?.height);
      if (!track || !ref.current) return;
      const node = ref.current.getBoundingClientRect();
      const horizontal = track.width > track.height;
      const at = horizontal
        ? (node.left + node.width / 2 - track.left) / track.width
        : (node.top + node.height / 2 - track.top) / track.height;
      setFilled(p > 0.01 && p >= at - 0.01);
    },
    [tracks]
  );

  useMotionValueEvent(progress, "change", check);
  useEffect(() => check(progress.get()), [check, progress]);

  return (
    <motion.span
      ref={ref}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 18, delay }}
      className={cn(
        "z-10 grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-ember transition-[background-color,box-shadow] duration-300",
        filled ? "bg-ember shadow-[0_0_0_6px_rgba(242,106,12,0.22)]" : "bg-white shadow-[0_0_0_5px_rgba(242,106,12,0.12)]",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full transition-colors duration-300", filled ? "bg-white" : "bg-ember")} />
    </motion.span>
  );
};

export default TimelineNode;
