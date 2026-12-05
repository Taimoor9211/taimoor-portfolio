import { motion } from "framer-motion";
import { skillCategories } from "../../data";
import { cn } from "../../utils/cn";
import { iconFor } from "./categoryIcons";

/** Category switcher: a vertical list on large screens, a swipeable row of chips on phones. */
const SkillTabs = ({ active, onChange }) => (
  <div
    role="tablist"
    aria-label="Skill categories"
    className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:gap-2"
  >
    {skillCategories.map((c, i) => {
      const Icon = iconFor(c.title);
      const selected = i === active;
      return (
        <button
          key={c.title}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(i)}
          onMouseEnter={() => window.matchMedia("(hover: hover)").matches && onChange(i)}
          className={cn(
            "group relative flex shrink-0 items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-left transition-colors duration-300 lg:rounded-2xl lg:py-2 lg:pl-2",
            selected ? "text-ink" : "text-white hover:bg-white/10"
          )}
        >
          {/* the white pill slides between tabs */}
          {selected && (
            <motion.span
              layoutId="skill-tab"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="absolute inset-0 rounded-full bg-white shadow-[0_14px_30px_-14px_rgba(110,30,0,0.6)] lg:rounded-2xl"
            />
          )}
          {!selected && <span className="absolute inset-0 rounded-full border border-white/35 bg-white/[0.08] backdrop-blur lg:rounded-2xl" />}

          <span
            className={cn(
              "relative grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 lg:h-10 lg:w-10 lg:rounded-xl",
              selected ? "bg-ember text-white" : "bg-white/15 text-white"
            )}
          >
            <Icon className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
          </span>
          <span className="relative whitespace-nowrap text-sm font-semibold lg:flex-1 lg:text-[15px]">{c.title}</span>
          <span
            className={cn(
              "relative hidden font-display text-lg leading-none lg:block",
              selected ? "text-ember" : "text-white/50"
            )}
          >
            {String(c.skills.length).padStart(2, "0")}
          </span>
        </button>
      );
    })}
  </div>
);

export default SkillTabs;
