import { AnimatePresence, motion } from "framer-motion";

const EACH_SIDE = 3;
// size of a dot by its distance from the active one (they shrink and fade toward the ends)
const SIZE = [12, 8, 7, 5];

/**
 * A short, sliding row of dots around the current slide of a looping slider;
 * the active one is a glowing white dot. `labels[i]` names slide i for screen readers.
 */
const SlideDots = ({ active, labels, onSelect }) => {
  const total = labels.length;
  const side = Math.min(EACH_SIDE, Math.floor((total - 1) / 2));

  return (
    <div className="flex h-5 items-center justify-center gap-2.5">
      <AnimatePresence initial={false} mode="popLayout">
        {Array.from({ length: side * 2 + 1 }, (_, j) => {
          const k = j - side;
          const i = (active + k + total) % total;
          const size = SIZE[Math.abs(k)];
          return (
            <motion.button
              key={i}
              layout
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Show ${labels[i]}`}
              aria-current={k === 0}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: k === 0 ? 1 : 1 - Math.abs(k) * 0.2, scale: 1, width: size, height: size }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={
                k === 0
                  ? "shrink-0 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.25),0_6px_14px_-4px_rgba(110,30,0,0.6)]"
                  : "shrink-0 rounded-full bg-white/70 hover:bg-white"
              }
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default SlideDots;
