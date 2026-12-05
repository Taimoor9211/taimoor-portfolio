import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { projects } from "../../data";
import { Button, SectionHeading, SectionShell } from "../../components/ui";
import ProjectCard from "./ProjectCard";

const INITIAL_COUNT = 6;

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(1); // the middle card starts highlighted
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);

  return (
    <SectionShell id="projects" tone="orange">
      <div className="container">
        <div className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Projects"
            title="Selected"
            highlight="work"
            description="Full‑stack apps, storefronts and interfaces I have designed, built and shipped."
          />

          <motion.div layout className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  active={active === i}
                  onActivate={() => setActive(i)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {projects.length > INITIAL_COUNT && (
            <div className="relative mt-14 flex justify-center">
              <Button
                variant="dark"
                size="lg"
                onClick={() => setShowAll((v) => !v)}
              >
                {showAll ? "Show less" : `View all ${projects.length} projects`}
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
              </Button>
            </div>
          )}
        </div>
      </div>
    </SectionShell>
  );
};

export default Projects;
