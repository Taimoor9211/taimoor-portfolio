import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { EASE } from "../../constants/motion";
import { cn } from "../../utils/cn";

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Text side of the open project card: category, title, description, tags and links. */
const ProjectDetails = ({ project, index, total, compact = false, tight = false }) => (
  <motion.div
    initial="hidden"
    animate="show"
    variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
    className={cn("flex h-full flex-col text-white", compact ? "p-5" : tight ? "py-6 pl-6 pr-1" : "py-8 pl-7 pr-2 xl:py-10 xl:pl-9")}
  >
    <motion.div variants={item} className={cn("flex items-center justify-between gap-3", compact && "pr-20")}>
      <span className="flex min-w-0 items-center gap-2 truncate whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] min-[360px]:text-[11px] min-[360px]:tracking-[0.14em]">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
        {project.category}
      </span>
      {/* on phones the seam badge sits here; the big outlined number shows the index instead */}
      <span className={cn("shrink-0 whitespace-nowrap font-display text-sm tracking-wider", compact && "hidden")}>
        {String(index + 1).padStart(2, "0")} <span className="text-white/55">/ {String(total).padStart(2, "0")}</span>
      </span>
    </motion.div>

    <motion.h3
      variants={item}
      className={cn(
        "font-display uppercase leading-[0.95] drop-shadow-[0_4px_18px_rgba(120,30,0,0.25)]",
        compact ? "mt-3 text-[2rem]" : tight ? "mt-4 text-[2.5rem]" : "mt-6 text-[clamp(2.4rem,3.6vw,3.8rem)]"
      )}
    >
      {project.title}
    </motion.h3>

    <motion.span variants={item} aria-hidden className={cn("block h-px w-16 bg-white/50", compact || tight ? "mt-3" : "mt-5")} />

    <motion.p
      variants={item}
      className={cn(
        "text-white/90",
        compact
          ? "mt-3 line-clamp-3 text-[15px] leading-relaxed"
          : tight
            ? "mt-4 line-clamp-4 font-serif text-lg leading-snug"
            : "mt-5 font-serif text-[clamp(1.15rem,1.5vw,1.45rem)] leading-snug"
      )}
    >
      {compact ? project.description : <>&ldquo;{project.description}&rdquo;</>}
    </motion.p>

    <motion.ul variants={item} className={cn("flex flex-wrap gap-2", compact || tight ? "mt-3" : "mt-6")}>
      {project.tags.map((tag) => (
        <li key={tag} className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90">
          {tag}
        </li>
      ))}
    </motion.ul>

    <motion.div variants={item} className="mt-auto flex items-center gap-2.5 pt-5">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-white px-5 text-xs font-semibold uppercase tracking-[0.1em] text-neutral-900 shadow-[0_14px_30px_-12px_rgba(120,30,0,0.55)] sm:h-12 sm:px-6 sm:text-[13px]"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFE0BD]/80 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="relative">Live demo</span>
        <ArrowUpRight className="relative h-4 w-4 text-ember transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code on GitHub`}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-ember sm:h-12 sm:w-12"
        >
          <FaGithub className="h-[18px] w-[18px]" />
        </a>
      ) : (
        // company work: the code is private, so say so instead of a GitHub link
        <span className="inline-flex h-11 items-center rounded-full border border-white/40 bg-white/10 px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90 backdrop-blur sm:h-12">
          Client project
        </span>
      )}
    </motion.div>
  </motion.div>
);

export default ProjectDetails;
