import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "../../constants/motion";
import { cn } from "../../utils/cn";
import ProjectDetails from "./ProjectDetails";

const move = { duration: 0.8, ease: EASE };
const DETAILS_SHARE = 0.48; // horizontal open card: text takes the left 48%, image the rest

/**
 * One project in the slider, as a clear glass card.
 * The open project shows its details beside (or under) an edge-to-edge screenshot;
 * the others become smaller image cards with their name, which open the project when clicked.
 */
const ProjectSlide = ({ project, index, total, d, slot, sizes, horizontal, onSelect }) => {
  const open = d === 0;
  const near = Math.abs(d) === 1;
  const { width: w, height: h } = slot;
  const imageH = Math.round(sizes.w * 0.56); // image height of the vertical open card

  // where the screenshot sits inside the card (flush with the card's edges, no padding)
  const image = !open
    ? { x: 0, y: 0, width: w, height: h }
    : horizontal
      ? { x: w * DETAILS_SHARE, y: 0, width: w * (1 - DETAILS_SHARE), height: h }
      : { x: 0, y: 0, width: w, height: imageH };

  const Tag = open ? motion.article : motion.button;

  return (
    <Tag
      {...(!open && {
        type: "button",
        onClick: () => onSelect(index),
        "aria-label": `Open project ${project.title}`,
      })}
      initial={false}
      animate={{ x: slot.x - w / 2, y: slot.y - h / 2, width: w, height: h, opacity: slot.opacity }}
      transition={move}
      style={{ zIndex: slot.zIndex }}
      className={cn(
        "group absolute left-1/2 top-1/2 block overflow-hidden text-left",
        // clear glass: brighter white gradient, saturated (not muddy) backdrop, crisp edge
        "border border-white/60 bg-gradient-to-br from-white/[0.32] via-white/[0.16] to-white/[0.06] backdrop-blur-2xl backdrop-saturate-[1.8]",
        "shadow-[0_30px_60px_-28px_rgba(110,30,0,0.55),inset_0_1px_0_rgba(255,255,255,0.7),inset_0_0_0_1px_rgba(255,255,255,0.08)]",
        open ? "rounded-[1.75rem]" : "rounded-[1.25rem] transition-shadow duration-500 hover:shadow-[0_24px_50px_-20px_rgba(110,30,0,0.7)]",
        slot.opacity === 0 && "pointer-events-none"
      )}
    >
      {/* soft light catching the glass's top-left corner */}
      <span aria-hidden className="pointer-events-none absolute -left-1/4 -top-1/3 h-2/3 w-2/3 rounded-full bg-white/25 blur-3xl" />

      {/* screenshot */}
      <motion.div initial={false} animate={image} transition={move} className="absolute left-0 top-0 overflow-hidden">
        <img
          src={project.image}
          alt={open ? project.title : ""}
          loading="lazy"
          draggable={false}
          className={cn(
            "h-full w-full object-cover transition-transform duration-[1.2s] ease-out",
            open || !horizontal ? "object-top" : "object-[50%_20%]",
            open ? "group-hover:scale-[1.04]" : "group-hover:scale-110"
          )}
        />

        {/* caption over the open card's image, like a cover */}
        <AnimatePresence>
          {open && horizontal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-6 pb-6 pt-16 text-center text-white"
            >
              <p className="text-xl font-semibold tracking-tight">{project.title}</p>
              <p className="mt-0.5 text-xs text-white/80">{project.category}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* peek cards: warm shade with the project's name, clearing on hover */}
        {!open && (
          <span className="absolute inset-0 bg-gradient-to-t from-[#5a1600]/85 via-[#5a1600]/45 to-[#5a1600]/5 transition-opacity duration-500 group-hover:opacity-70" />
        )}
      </motion.div>

      {/* peek label */}
      <AnimatePresence>
        {!open && (
          <motion.div
            key="label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.35, duration: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            className={cn(
              "pointer-events-none absolute flex items-center text-white",
              horizontal ? "inset-x-0 bottom-0 flex-col gap-3 pb-4" : "inset-0 justify-between gap-3 px-4"
            )}
          >
            {horizontal ? (
              <>
                <span
                  className={cn(
                    "rotate-180 whitespace-nowrap font-display uppercase tracking-wide [writing-mode:vertical-rl]",
                    near ? "text-xl" : "text-base"
                  )}
                >
                  {project.title}
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-ember">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </>
            ) : (
              <>
                <span className="min-w-0">
                  <span className={cn("block truncate font-display uppercase tracking-wide", near ? "text-lg" : "text-sm")}>
                    {project.title}
                  </span>
                  {near && <span className="block truncate text-[11px] text-white/80">{project.category}</span>}
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* details of the open project */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="details"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="absolute"
            style={
              horizontal
                ? { left: 0, top: 0, width: w * DETAILS_SHARE, height: h }
                : { left: 0, top: imageH, width: w, height: h - imageH }
            }
          >
            <ProjectDetails project={project} index={index} total={total} compact={!horizontal} />
          </motion.div>
        )}
      </AnimatePresence>
    </Tag>
  );
};

export default ProjectSlide;
