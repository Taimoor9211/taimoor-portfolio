import { useCallback, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { toolkit } from "../../data";
import { SlideDots } from "../../components/ui";
import useElementWidth from "../../hooks/useElementWidth";
import { loopOffset } from "../Projects/sliderLayout";
import SkillCard from "./SkillCard";

const AUTOPLAY_MS = 2800;
const SWIPE_PX = 50;
const GAP = 18;
const SCALES = [1.1, 0.9, 0.78]; // middle card, first and second neighbours
const total = toolkit.length;

/** Card size and how many neighbours fit on each side for the available width. */
const getLayout = (width) => {
  const w = width >= 640 ? 260 : Math.round(Math.min(250, width * 0.66));
  const h = Math.round(w * 1.46);
  const visible = width >= 1100 ? 2 : 1;
  return { w, h, visible };
};

/** Where the card `d` steps from the middle sits. */
const getSlot = (d, { w, visible }) => {
  const a = Math.abs(d);
  const clamped = Math.min(a, visible + 1);
  const half = (k) => (w * SCALES[Math.min(k, 2)]) / 2;
  let x = 0;
  for (let k = 1; k <= clamped; k++) x += half(k - 1) + GAP + half(k);
  return {
    d,
    x: Math.sign(d) * x,
    scale: SCALES[Math.min(a, 2)],
    opacity: a > visible ? 0 : a === 0 ? 1 : 0.92,
    zIndex: 10 - a,
  };
};

/** Coverflow slider with one glass card per tool; it keeps moving on its own until hovered. */
const ToolkitSlider = () => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stageRef, width] = useElementWidth();
  const inView = useInView(stageRef, { amount: 0.4 });
  const playing = inView && !hovered;

  const go = useCallback((step) => setActive((a) => (a + step + total) % total), []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, active, go]);

  const layout = getLayout(width || 1000);
  const current = toolkit[active];

  return (
    <div>
      {/* stage */}
      <motion.div
        ref={stageRef}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > SWIPE_PX) go(info.offset.x < 0 ? 1 : -1);
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Skills: ${current.name}, ${active + 1} of ${total}`}
        className="relative select-none outline-none [touch-action:pan-y]"
        style={{ height: layout.h * SCALES[0] + 24 }}
      >
        {width > 0 &&
          toolkit.map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={i}
              total={total}
              slot={getSlot(loopOffset(i, active, total), layout)}
              width={layout.w}
              height={layout.h}
              onSelect={setActive}
            />
          ))}
      </motion.div>

      <div className="mt-10">
        <SlideDots active={active} labels={toolkit.map((s) => s.name)} onSelect={setActive} />
      </div>
    </div>
  );
};

export default ToolkitSlider;
