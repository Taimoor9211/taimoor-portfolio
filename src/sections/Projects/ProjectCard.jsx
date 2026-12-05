import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Tilt3D } from "../../components/ui";
import { cn } from "../../utils/cn";

// Circular "notch" cut out of the image's bottom-right corner, where the arrow button sits.
const NOTCH = 46; // radius in px
const notchMask = `radial-gradient(circle ${NOTCH}px at calc(100% - ${NOTCH - 10}px) calc(100% - ${NOTCH - 10}px), transparent 98%, #000 100%)`;

const ProjectCard = ({ project, index, active, onActivate }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    onMouseEnter={onActivate}
    onFocus={onActivate}
  >
    <Tilt3D
      max={6}
      glare={false}
      as="article"
      className={cn(
        "flex h-full flex-col rounded-[28px] p-3 transition-colors duration-500",
        active ? "bg-white text-ink shadow-lift" : "bg-white/[0.12] text-white backdrop-blur-sm"
      )}
    >
      {/* Title row */}
      <div className="flex items-start justify-between gap-4 px-4 pb-5 pt-4">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
          <p
            className={cn(
              "mt-1 text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-500",
              active ? "text-ember" : "text-white/75"
            )}
          >
            {project.category}
          </p>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code on GitHub`}
          className={cn(
            "mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-300",
            active ? "bg-ember/10 text-ember-dark hover:bg-ember hover:text-white" : "bg-white/15 text-white hover:bg-white hover:text-ink"
          )}
        >
          <FaGithub className="h-4 w-4" />
        </a>
      </div>

      <div className={cn("mx-1 h-px transition-colors duration-500", active ? "bg-ember/15" : "bg-white/15")} />

      {/* Stacked image deck */}
      <div className="relative mt-10 [transform:translateZ(30px)]">
        {/* the two cards peeking out behind */}
        <span
          className={cn(
            "absolute inset-x-8 -top-6 h-12 rounded-2xl transition-colors duration-500",
            active ? "bg-ember/15" : "bg-white/[0.1]"
          )}
        />
        <span
          className={cn(
            "absolute inset-x-4 -top-3 h-12 rounded-2xl transition-colors duration-500",
            active ? "bg-ember/25" : "bg-white/[0.18]"
          )}
        />

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo`}
          className="group relative block"
        >
          <div className="overflow-hidden rounded-2xl bg-paper" style={{ maskImage: notchMask, WebkitMaskImage: notchMask }}>
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          </div>

          {/* arrow button sitting in the notch */}
          <span
            className={cn(
              "absolute bottom-0 right-0 grid h-[72px] w-[72px] place-items-center rounded-full transition-all duration-500 group-hover:scale-110",
              active ? "bg-ember text-white shadow-button" : "bg-white/15 text-white backdrop-blur"
            )}
          >
            <ArrowUpRight className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </a>
      </div>
    </Tilt3D>
  </motion.div>
);

export default ProjectCard;
