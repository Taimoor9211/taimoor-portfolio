import { AnimatePresence, motion } from "framer-motion";
import { allSkills, skillCategories } from "../../data";
import { EASE } from "../../constants/motion";
import { iconFor } from "./categoryIcons";

const tile = {
  hidden: { opacity: 0, y: 16, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

/** Glass panel listing the tools of the selected category. */
const SkillPanel = ({ active }) => {
  const category = skillCategories[active];
  const Icon = iconFor(category.title);

  return (
    <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/60 bg-gradient-to-br from-white/[0.32] via-white/[0.16] to-white/[0.06] p-5 shadow-[0_30px_60px_-28px_rgba(110,30,0,0.55),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-2xl backdrop-saturate-[1.8] sm:p-7 lg:min-h-[400px] lg:p-8">
      <span aria-hidden className="pointer-events-none absolute -left-1/4 -top-1/3 h-2/3 w-2/3 rounded-full bg-white/25 blur-3xl" />

      <AnimatePresence mode="wait">
        <motion.div
          key={category.title}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
          variants={{ show: { transition: { staggerChildren: 0.045 } } }}
          className="relative flex flex-1 flex-col"
        >
          <motion.div variants={tile} className="flex items-start justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-3 font-display text-3xl uppercase leading-none text-white sm:text-4xl">
                <Icon className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
                {category.title}
              </h3>
              <p className="mt-2 max-w-md text-[15px] text-white/85">{category.blurb}</p>
            </div>
            <span className="shrink-0 text-right font-display leading-none text-white">
              <span className="block text-4xl sm:text-5xl">{String(category.skills.length).padStart(2, "0")}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">tools</span>
            </span>
          </motion.div>

          <ul className="mt-6 grid grid-cols-3 gap-2.5 sm:mt-8 sm:grid-cols-4 sm:gap-3 xl:grid-cols-5">
            {category.skills.map((skill) => (
              <motion.li
                key={skill.name}
                variants={tile}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center gap-2 rounded-2xl bg-white/90 px-2 py-4 text-center shadow-[0_12px_26px_-16px_rgba(110,30,0,0.6)] transition-colors hover:bg-white sm:py-5"
              >
                <img
                  src={skill.logo}
                  alt=""
                  loading="lazy"
                  className="h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
                />
                <span className="text-[11px] font-semibold leading-tight text-ink-soft sm:text-xs">{skill.name}</span>
              </motion.li>
            ))}
          </ul>

          {/* how much of the whole toolkit this category covers */}
          <motion.div variants={tile} className="mt-6 flex items-center gap-4 border-t border-white/30 pt-5 lg:mt-auto">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
              {category.skills.length} of {allSkills.length} tools
            </p>
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: `${(category.skills.length / allSkills.length) * 100}%` }}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                className="absolute inset-y-0 left-0 rounded-full bg-white"
              />
            </span>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SkillPanel;
