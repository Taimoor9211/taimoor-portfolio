import { useCallback, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../../data";
import { SectionHeading, SectionShell } from "../../components/ui";
import useElementWidth from "../../hooks/useElementWidth";
import useMediaQuery from "../../hooks/useMediaQuery";
import { cn } from "../../utils/cn";
import ProjectSlide from "./ProjectSlide";
import { getSizes, getSlot, loopOffset, stageHeight } from "./sliderLayout";

const AUTOPLAY_MS = 6000;
const SWIPE_PX = 50;
const total = projects.length;

const ArrowButton = ({ dir, onClick }) => {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous project" : "Next project"}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-white/50 sm:h-12 sm:w-12 text-white transition-colors hover:border-white hover:bg-white hover:text-ember"
    >
      <Icon className="h-5 w-5" />
    </motion.button>
  );
};

/** Dots under the slider; the open one stretches into a bar that fills while autoplay counts down. */
const Pagination = ({ active, playing, onSelect }) => (
  <div className="flex items-center gap-1.5 sm:gap-2">
    {projects.map((p, i) => (
      <button
        key={p.id}
        type="button"
        onClick={() => onSelect(i)}
        aria-label={`Show ${p.title}`}
        aria-current={i === active}
        className={cn(
          "relative h-2 overflow-hidden rounded-full transition-all duration-500",
          i === active ? "w-12 bg-white/35" : "w-2 bg-white/45 hover:bg-white"
        )}
      >
        {i === active && (
          <motion.span
            key={`${active}-${playing}`}
            className="absolute inset-y-0 left-0 rounded-full bg-white"
            initial={{ width: playing ? "0%" : "100%" }}
            animate={{ width: "100%" }}
            transition={{ duration: playing ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
          />
        )}
      </button>
    ))}
  </div>
);

const Projects = () => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const horizontal = useMediaQuery("(min-width: 1024px)");
  const [stageRef, width] = useElementWidth();
  const inView = useInView(stageRef, { amount: 0.4 });
  const playing = inView && !hovered;

  const go = useCallback((step) => setActive((a) => (a + step + total) % total), []);

  // autoplay while the slider is on screen and not being hovered
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, active, go]);

  const sizes = getSizes(width || 1000, horizontal);

  return (
    <SectionShell id="projects" tone="orange">
      <div className="container">
        <SectionHeading
          tone="dark"
          eyebrow="Projects"
          title="Selected"
          highlight="work"
          description="Full‑stack apps, storefronts and interfaces I have designed, built and shipped."
        />
      </div>

      {/* the slider uses the full card width (wider than the text container) so the peeks have room */}
      <div className="px-5 sm:px-8 lg:px-10">

        {/* stage: swipe sideways (or use the arrow keys) to move between projects */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) > SWIPE_PX) go(info.offset.x < 0 ? 1 : -1);
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onKeyDown={(e) => {
            if (["ArrowRight", "ArrowDown"].includes(e.key)) go(1);
            if (["ArrowLeft", "ArrowUp"].includes(e.key)) go(-1);
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          className="relative select-none outline-none [touch-action:pan-y]"
          style={{ height: stageHeight(sizes, horizontal) }}
        >
          {width > 0 &&
            projects.map((project, i) => {
              const d = loopOffset(i, active, total);
              return (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={i}
                  total={total}
                  d={d}
                  slot={getSlot(d, sizes, horizontal)}
                  sizes={sizes}
                  horizontal={horizontal}
                  onSelect={setActive}
                />
              );
            })}
        </motion.div>

        <div className="mt-12 flex items-center justify-center gap-3 sm:gap-8">
          <ArrowButton dir="prev" onClick={() => go(-1)} />
          <Pagination active={active} playing={playing} onSelect={setActive} />
          <ArrowButton dir="next" onClick={() => go(1)} />
        </div>
      </div>
    </SectionShell>
  );
};

export default Projects;
