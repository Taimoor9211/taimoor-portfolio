import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "../../constants/motion";
import { cn } from "../../utils/cn";
import ProjectDetails from "./ProjectDetails";

const move = { duration: 0.8, ease: EASE };

// open card, large screens: text on the left, screenshot on the right with a slanted edge
// (on narrower cards the text gets a bigger share so it still fits)
const shares = (w) => (w < 700 ? { details: 0.52, image: 0.48 } : { details: 0.46, image: 0.42 });
const SLANT = 0.1; // …and its left edge leans in by 10% of its own width at the top
// open card, phones: screenshot on top with a slanted bottom edge
const SLANT_Y = 0.12;

const FLAT = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

/** Spinning "Live demo" badge that sits on the slanted seam of the open card. */
const SeamBadge = ({ project, size, style }) => (
  <motion.a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${project.title} live demo`}
    initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
    animate={{ opacity: 1, scale: 1, rotate: 0, transition: { delay: 0.45, duration: 0.8, ease: EASE } }}
    exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.15 } }}
    whileHover={{ scale: 1.08 }}
    className="group/badge absolute z-20 grid place-items-center rounded-full bg-[#7A2005] shadow-[0_18px_40px_-14px_rgba(60,10,0,0.8)] ring-4 ring-[#7A2005]/40"
    style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, ...style }}
  >
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
      <defs>
        <path id={`seam-${project.id}`} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <text className="fill-white font-sans text-[17px] font-semibold uppercase" letterSpacing="4">
        <textPath href={`#seam-${project.id}`} textLength="458">
          Live demo • View project •{" "}
        </textPath>
      </text>
    </svg>
    <span className="grid h-[46%] w-[46%] place-items-center rounded-full bg-white text-ember transition-colors duration-300 group-hover/badge:bg-ember group-hover/badge:text-white">
      <ArrowUpRight className="h-1/2 w-1/2 transition-transform duration-300 group-hover/badge:rotate-45" />
    </span>
  </motion.a>
);

/**
 * One project in the slider, on a deep ember card (the section's own orange, darker).
 * The open project shows its details beside (or under) an edge-to-edge screenshot cut on a slant;
 * the others become smaller image cards with their name, which open the project when clicked.
 */
const ProjectSlide = ({ project, index, total, d, slot, sizes, horizontal, onSelect }) => {
  const open = d === 0;
  const near = Math.abs(d) === 1;
  const far = Math.abs(d) >= 3; // the tiny card at the very end, "coming from far away"
  const sliver = horizontal && Math.abs(d) >= 4; // the short white line at the very end: just a hint of more
  const { width: w, height: h } = slot;
  const imageH = Math.round(sizes.w * 0.56); // image height of the vertical open card
  const { details: DETAILS_SHARE, image: IMAGE_START } = shares(sizes.w);
  const tight = horizontal && sizes.w < 700;

  // where the screenshot sits inside the card (flush with the card's edges, no padding)
  const image = !open
    ? { x: 0, y: 0, width: w, height: h, clipPath: FLAT }
    : horizontal
      ? {
          x: w * IMAGE_START,
          y: 0,
          width: w * (1 - IMAGE_START),
          height: h,
          clipPath: `polygon(${SLANT * 100}% 0%, 100% 0%, 100% 100%, 0% 100%)`,
        }
      : {
          x: 0,
          y: 0,
          width: w,
          height: imageH,
          clipPath: `polygon(0% 0%, 100% 0%, 100% ${(1 - SLANT_Y) * 100}%, 0% 100%)`,
        };

  // badge position: middle of the slanted seam
  const badge = horizontal
    ? { size: tight ? 88 : 104, left: w * (IMAGE_START + (SLANT * (1 - IMAGE_START)) / 2), top: h / 2 }
    : { size: 78, left: w - 58, top: imageH * (1 - SLANT_Y * ((w - 58) / w)) };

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
        "group absolute left-1/2 top-1/2 block text-left",
        // deep ember: the section's orange, darker and saturated (never washed-out)
        "bg-[linear-gradient(150deg,#6E1C04_0%,#A8320A_42%,#D9500C_100%)] ring-1 ring-white/20",
        "shadow-[0_34px_70px_-30px_rgba(60,10,0,0.85),inset_0_1px_0_rgba(255,255,255,0.25)]",
        open ? "rounded-[1.75rem]" : "rounded-[1.25rem] transition-shadow duration-500 hover:shadow-[0_26px_50px_-20px_rgba(60,10,0,0.9)]",
        slot.opacity === 0 && "pointer-events-none",
        // the line at the end: plain white, no shadow or ring, and its picture fades away
        sliver && "!bg-none !bg-white/80 !shadow-none !ring-0"
      )}
    >
      {/* everything except the seam badge is clipped to the rounded corners */}
      <div
        className={cn(
          "absolute inset-0 overflow-hidden transition-opacity duration-500",
          open ? "rounded-[1.75rem]" : "rounded-[1.25rem]",
          sliver && "opacity-0"
        )}
      >
        {/* texture + warm glow on the ember */}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-dots-white opacity-[0.1]" />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-1/3 -left-1/4 h-2/3 w-2/3 rounded-full bg-[radial-gradient(circle,rgba(255,176,58,0.45),transparent_70%)] blur-2xl"
        />

        {/* big outlined project number behind the text */}
        <AnimatePresence>
          {open && (
            <motion.span
              aria-hidden
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.9, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className={cn(
                "pointer-events-none absolute select-none font-display leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.14)]",
                horizontal ? (tight ? "bottom-[-0.12em] text-[9rem]" : "bottom-[-0.12em] text-[13rem]") : "bottom-[-0.1em] right-4 text-[8rem]"
              )}
              style={horizontal ? { left: w * DETAILS_SHARE - (tight ? 170 : 230) } : undefined}
            >
              {String(index + 1).padStart(2, "0")}
            </motion.span>
          )}
        </AnimatePresence>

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
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pb-6 pl-[18%] pr-6 pt-16 text-white"
              >
                <p className="text-xl font-semibold tracking-tight">{project.title}</p>
                <p className="mt-0.5 text-xs text-white/80">{project.category}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* peek cards: ember shade with the project's name, clearing on hover */}
          {!open && (
            <span className="absolute inset-0 bg-gradient-to-t from-[#4A1203]/90 via-[#6E1C04]/50 to-[#6E1C04]/10 transition-opacity duration-500 group-hover:opacity-70" />
          )}
        </motion.div>

        {/* peek label */}
        <AnimatePresence>
          {!open && !sliver && (
            <motion.div
              key="label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.35, duration: 0.4 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className={cn(
                "pointer-events-none absolute flex items-center text-white",
                horizontal ? cn("inset-x-0 bottom-0 flex-col", far ? "gap-2 pb-3" : "gap-3 pb-4") : "inset-0 justify-between gap-3 px-4"
              )}
            >
              {horizontal ? (
                <>
                  <span
                    className={cn(
                      "rotate-180 whitespace-nowrap font-display uppercase tracking-wide [writing-mode:vertical-rl]",
                      near ? "text-xl" : far ? "text-xs" : "text-base"
                    )}
                  >
                    {project.title}
                  </span>
                  <span className={cn("grid place-items-center rounded-full border border-white/50 bg-white/15 transition-colors group-hover:bg-white group-hover:text-ember", far ? "h-6 w-6" : "h-8 w-8")}>
                    <ArrowUpRight className={far ? "h-3 w-3" : "h-4 w-4"} />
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
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/50 bg-white/15">
                    <ArrowUpRight className={far ? "h-3 w-3" : "h-4 w-4"} />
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
                  ? { left: 0, top: 0, width: w * DETAILS_SHARE - badge.size / 2, height: h }
                  : { left: 0, top: imageH, width: w, height: h - imageH }
              }
            >
              <ProjectDetails project={project} index={index} total={total} compact={!horizontal} tight={tight} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* live-demo badge riding the seam (outside the clip so it can overlap both sides) */}
      <AnimatePresence>
        {open && <SeamBadge project={project} size={badge.size} style={{ left: badge.left, top: badge.top }} />}
      </AnimatePresence>
    </Tag>
  );
};

export default ProjectSlide;
