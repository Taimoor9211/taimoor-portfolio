import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toolkit } from "../../data";
import { SlideDots } from "../../components/ui";
import useElementWidth from "../../hooks/useElementWidth";
import { loopOffset } from "../Projects/sliderLayout";
import SkillCard from "./SkillCard";
import { getLayout, SCALES } from "./toolkitLayout";

const AUTOPLAY_MS = 3200;
const SWIPE_PX = 40;
const MAX_FLICK = 3; // most cards one flick can travel
const GLIDE = { type: "tween", duration: 1.1, ease: [0.65, 0, 0.35, 1] }; // autoplay
const SPRING = { type: "spring", stiffness: 120, damping: 22, restDelta: 0.0005, restSpeed: 0.005 }; // user input
const total = toolkit.length;
const labels = toolkit.map((s) => s.name);

const arrowClass =
  "grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/15 text-white transition duration-300 hover:bg-white hover:text-ember active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * Coverflow slider with one glass card per tool. Everything follows a single number, `pos`
 * (2.5 = halfway between cards 2 and 3; it never wraps, so the loop has no seam). Autoplay,
 * arrows and dragging all just move that number, so they blend without jumps.
 */
const ToolkitSlider = () => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [stageRef, width] = useElementWidth();
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const playing = inView && !hovered && !dragging && !reduceMotion;

  const pos = useMotionValue(0);
  const willChange = useMotionValue("auto"); // GPU layers only while moving, so text is sharp at rest
  const target = useRef(0);
  const lastMove = useRef(0);
  const dragStart = useRef(0);
  const didDrag = useRef(false);

  const layout = useMemo(() => getLayout(width || 1000), [width]);

  useMotionValueEvent(pos, "change", (p) => setActive(((Math.round(p) % total) + total) % total));

  const moveTo = useCallback(
    (next, transition = SPRING) => {
      target.current = next;
      pos.stop();
      if (reduceMotion) {
        pos.set(next);
        willChange.set("auto");
        return;
      }
      willChange.set("transform, opacity");
      animate(pos, next, { ...transition, onComplete: () => willChange.set("auto") });
    },
    [pos, willChange, reduceMotion]
  );

  const go = useCallback((step, transition) => moveTo(target.current + step, transition), [moveTo]);

  /** Brings card `i` to the middle the short way round. */
  const select = useCallback((i) => go(loopOffset(i, target.current, total)), [go]);

  // the click that ends a drag must not select the card under the pointer
  const onCardClick = useCallback((i) => !didDrag.current && select(i), [select]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(1, GLIDE), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, active, go]);

  const onPan = (_, { offset }) => {
    // picked up here because framer-motion fires onPanStart a frame after the first onPan
    if (!didDrag.current) {
      didDrag.current = true;
      pos.stop();
      dragStart.current = pos.get();
      willChange.set("transform, opacity");
      setDragging(true);
    }
    lastMove.current = performance.now();
    pos.set(dragStart.current - offset.x / layout.step);
  };

  const onPanEnd = (_, { offset, velocity }) => {
    // holding still before letting go is not a flick
    const speed = performance.now() - lastMove.current > 80 ? 0 : -velocity.x / layout.step; // cards per second
    const from = Math.round(dragStart.current);
    const now = pos.get();
    const flick = speed * 0.15;
    let next = Math.round(now + Math.max(-MAX_FLICK, Math.min(MAX_FLICK, flick)));
    // a short but deliberate swipe still moves one card
    if (next === from && Math.abs(offset.x) > SWIPE_PX && Math.abs(flick) < 0.5) next = from - Math.sign(offset.x);
    moveTo(next, { ...SPRING, velocity: speed });
    setDragging(false);
  };

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* stage */}
      <motion.div
        ref={stageRef}
        onPointerDownCapture={() => (didDrag.current = false)}
        onPan={onPan}
        onPanEnd={onPanEnd}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Skills: ${labels[active]}, ${active + 1} of ${total}`}
        className="relative cursor-grab select-none rounded-3xl outline-none [touch-action:pan-y] focus-visible:ring-2 focus-visible:ring-white/60 active:cursor-grabbing"
        style={{ height: layout.h * SCALES[0] + 24 }}
      >
        {width > 0 &&
          toolkit.map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={i}
              total={total}
              open={i === active}
              pos={pos}
              willChange={willChange}
              layout={layout}
              onSelect={onCardClick}
            />
          ))}
      </motion.div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Previous skill" className={arrowClass}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="w-32">
          <SlideDots active={active} labels={labels} onSelect={select} />
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next skill" className={arrowClass}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default ToolkitSlider;
