import { useMemo, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { process } from "../../data";
import { Reveal, Tilt3D, TimelineNode } from "../../components/ui";

// Horizontal timeline on large screens, vertical (like Experience) below that.
// The lg line runs between the centres of the first and last of the 4 columns (gap-5).
const ProcessTimeline = () => {
  const ref = useRef(null);
  const vertical = useRef(null);
  const horizontal = useRef(null);
  const tracks = useMemo(() => [vertical, horizontal], []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <div ref={ref} className="relative mt-24">
      {/* Vertical line */}
      <span ref={vertical} className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:hidden" />
      <motion.span
        style={{ scaleY: progress }}
        className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-ember-dark to-ember-glow lg:hidden"
      />

      {/* Horizontal line */}
      <span ref={horizontal} className="absolute left-[calc((100%-3.75rem)/8)] right-[calc((100%-3.75rem)/8)] top-[80px] hidden h-px bg-line lg:block" />
      <motion.span
        style={{ scaleX: progress }}
        className="absolute left-[calc((100%-3.75rem)/8)] right-[calc((100%-3.75rem)/8)] top-[80px] hidden h-[2px] origin-left bg-gradient-to-r from-ember-dark to-ember-glow lg:block"
      />

      <ol className="grid gap-12 lg:grid-cols-4 lg:gap-5">
        {process.map((step, i) => (
          <li key={step.title} className="relative flex flex-col pl-12 lg:pl-0">
            <Reveal delay={i * 0.1}>
              <p className="font-display text-2xl uppercase tracking-wide text-ember-dark lg:flex lg:h-14 lg:items-end lg:justify-center lg:text-4xl">
                0{i + 1}
              </p>
            </Reveal>

            {/* Node on the timeline */}
            <TimelineNode
              progress={progress}
              tracks={tracks}
              delay={i * 0.15}
              className="absolute left-[11px] top-2 lg:relative lg:left-auto lg:top-auto lg:mx-auto lg:mt-4"
            />

            <Reveal delay={0.1 + i * 0.1} className="mt-3 flex-1 lg:mt-8">
              <Tilt3D max={5} as="article" className="card group h-full overflow-hidden p-6 hover:shadow-lift lg:text-center">
                <h3 className="font-display text-3xl uppercase text-ink [transform:translateZ(30px)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted [transform:translateZ(20px)]">{step.desc}</p>
              </Tilt3D>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ProcessTimeline;
