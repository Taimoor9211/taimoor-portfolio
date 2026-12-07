import { memo } from "react";
import { motion, useTransform } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { cn } from "../../utils/cn";
import { iconFor } from "./categoryIcons";
import { getSlot } from "./toolkitLayout";

/**
 * One tool in the toolkit slider: a glass card in the deep ember of the "Selected work"
 * cards. Its place comes straight from the slider's `pos`, without re-rendering. The middle
 * card is larger and fully lit; the others bring themselves to the middle when clicked.
 */
const SkillCard = ({ skill, index, total, open, pos, willChange, layout, onSelect }) => {
  const { w: width, h: height } = layout;
  const Icon = iconFor(skill.category);

  const slot = useTransform(() => getSlot(index, pos.get(), total, layout));
  const x = useTransform(() => slot.get().x - width / 2);
  const scale = useTransform(() => slot.get().scale);
  const opacity = useTransform(() => slot.get().opacity);
  const zIndex = useTransform(() => slot.get().zIndex);
  const visibility = useTransform(() => slot.get().visibility);

  return (
    // the dots, arrows and arrow keys are the accessible controls; clicking a card is a shortcut
    <motion.article
      aria-hidden={!open}
      onClick={open ? undefined : () => onSelect(index)}
      style={{ x, scale, opacity, zIndex, visibility, willChange, width, height, marginTop: -height / 2 }}
      className={cn(
        "group absolute left-1/2 top-1/2 flex flex-col overflow-hidden rounded-[1.75rem] p-5 text-left text-white",
        // ember glass: the project cards' colours. No backdrop blur: it is redrawn every frame while sliding
        "bg-[linear-gradient(150deg,rgba(110,28,4,0.88)_0%,rgba(168,50,10,0.8)_45%,rgba(217,80,12,0.72)_100%)]",
        "border border-white/30",
        "shadow-[0_34px_70px_-30px_rgba(60,10,0,0.85),inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(255,255,255,0.08)]",
        !open && "cursor-pointer"
      )}
    >
      {/* glass sheen, texture and a warm glow */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 via-white/[0.06] to-transparent" />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-dots-white opacity-[0.08]" />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-1/4 -right-1/4 h-2/3 w-2/3 rounded-full bg-[radial-gradient(closest-side,rgba(255,176,58,0.5),transparent)]"
      />
      {/* light sweeping across on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-[350%]"
      />

      {/* category pill + icon */}
      <div className="relative flex items-center justify-between gap-2">
        <span className="truncate rounded-full border border-white/35 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
          {skill.category}
        </span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/35 bg-white/15">
          <Icon className="h-4 w-4" />
        </span>
      </div>

      {/* logo on a frosted disc */}
      <div className="relative flex flex-1 items-center justify-center py-3">
        <span aria-hidden className="absolute h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.25),transparent)]" />
        <motion.div
          animate={open ? { y: [0, -6, 0] } : { y: 0 }}
          transition={open ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
          style={{ willChange: open ? "transform" : "auto" }}
          className="relative grid h-[6.5rem] w-[6.5rem] place-items-center rounded-[1.6rem] border border-white/70 bg-gradient-to-br from-white to-white/75 shadow-[0_20px_40px_-18px_rgba(60,10,0,0.9),inset_0_1px_0_#fff]"
        >
          <img
            src={skill.logo}
            alt=""
            loading="lazy"
            draggable={false}
            className="h-14 w-14 object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </motion.div>
      </div>

      {/* position dots, like a product gallery */}
      <div className="relative flex justify-center gap-1.5">
        {[-1, 0, 1].map((k) => (
          <span key={k} className={cn("h-1.5 rounded-full", k === 0 ? "w-4 bg-white" : "w-1.5 bg-white/40")} />
        ))}
      </div>

      <h3 className="relative mt-4 shrink-0 truncate font-display text-[1.7rem] uppercase leading-none">{skill.name}</h3>
      <p className="relative mt-2 line-clamp-2 h-[2.25rem] shrink-0 text-[13px] leading-snug text-white/80">{skill.note}</p>

      {/* number + action */}
      <div className="relative mt-4 flex items-center justify-between gap-3">
        <span className="whitespace-nowrap font-display text-xl leading-none">
          {String(index + 1).padStart(2, "0")}
          <span className="text-sm text-white/55"> / {String(total).padStart(2, "0")}</span>
        </span>
        {/* both actions share one spot and cross-fade */}
        <span className="grid items-center justify-items-end [&>*]:[grid-area:1/1]">
          <span
            className={cn(
              "inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ember-dark shadow-[0_12px_26px_-12px_rgba(60,10,0,0.8)] transition duration-300",
              !open && "translate-x-2 opacity-0"
            )}
          >
            {width >= 240 && <Check className="h-4 w-4 text-ember" />} In my stack
          </span>
          <span
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/15 transition duration-300 group-hover:bg-white group-hover:text-ember",
              open && "scale-50 opacity-0"
            )}
          >
            <Plus className="h-4 w-4" />
          </span>
        </span>
      </div>
    </motion.article>
  );
};

export default memo(SkillCard);
