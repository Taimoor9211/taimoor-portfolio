import { Fragment } from "react";
import { motion } from "framer-motion";
import { hero } from "../../data";
import { fadeUp } from "../../constants/motion";
import { cn } from "../../utils/cn";

/** 2+ years · 10+ projects · 20+ tools */
const HeroStats = ({ className }) => (
  <motion.dl {...fadeUp(1.05)} className={cn("flex items-stretch gap-3.5 min-[360px]:gap-5 sm:gap-8", className)}>
    {hero.stats.map((s, i) => (
      <Fragment key={s.value + s.label}>
        {i > 0 && <span aria-hidden className="w-px self-stretch bg-white/30" />}
        <div className="flex flex-col gap-2">
          <dt className="sr-only">{s.label.replace("\n", " ")}</dt>
          <dd className="font-display text-[2.2rem] leading-none text-white min-[360px]:text-[2.6rem] sm:text-5xl">
            {s.value}
          </dd>
          <dd className="whitespace-pre-line text-[9px] font-medium uppercase leading-tight tracking-[0.06em] text-white/80 min-[360px]:text-[10px] min-[360px]:tracking-[0.1em] sm:text-[11px]">
            {s.label}
          </dd>
        </div>
      </Fragment>
    ))}
  </motion.dl>
);

export default HeroStats;
