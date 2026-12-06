import { useCallback, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "../../data";
import { SectionHeading, SectionShell, SlideDots } from "../../components/ui";
import useElementWidth from "../../hooks/useElementWidth";
import useMediaQuery from "../../hooks/useMediaQuery";
import ProjectSlide from "./ProjectSlide";
import { getSizes, getSlot, loopOffset, stageHeight } from "./sliderLayout";

const AUTOPLAY_MS = 6000;
const SWIPE_PX = 50;
const total = projects.length;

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

        <div className="mt-12">
          <SlideDots active={active} labels={projects.map((p) => p.title)} onSelect={setActive} />
        </div>
      </div>
    </SectionShell>
  );
};

export default Projects;
