import { useMemo, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experiences } from "../../data";
import { SectionHeading, SectionShell } from "../../components/ui";
import ExperienceItem from "./ExperienceItem";

const Experience = () => {
  const ref = useRef(null);
  const track = useRef(null);
  const tracks = useMemo(() => [track], []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <SectionShell id="experience" tone="light">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Work"
          highlight="experience"
          description="Where I've built, shipped and grown as a full‑stack developer."
        />

        <div ref={ref} className="relative">
          <span ref={track} className="absolute bottom-0 left-[19px] top-0 w-px bg-line md:left-[219px]" />
          <motion.span
            style={{ scaleY }}
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gradient-to-b from-ember-dark to-ember-glow md:left-[219px]"
          />
          <ol className="space-y-12 md:space-y-16">
            {experiences.map((item, i) => (
              <ExperienceItem key={item.id} item={item} index={i} progress={scaleY} tracks={tracks} />
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
};

export default Experience;
