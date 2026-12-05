import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "../../data";
import { fadeUp } from "../../constants/motion";
import { scrollToId } from "../../utils/scroll";

// both buttons share one line on phones, so they shrink together below 360px
const base =
  "group inline-flex h-12 min-w-0 flex-1 basis-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[11px] font-semibold uppercase tracking-[0.04em] min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-xs min-[360px]:tracking-[0.06em] sm:h-16 sm:flex-none sm:basis-auto sm:text-[15px] sm:tracking-[0.1em]";

/** "View my work" + "Download CV". */
const HeroActions = () => (
  <motion.div {...fadeUp(0.9)} className="order-5 mt-8 flex items-center gap-2.5 sm:mt-10 sm:gap-4 lg:order-none lg:mt-9">
    <motion.button
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => scrollToId("projects")}
      className={`${base} relative overflow-hidden bg-white text-neutral-900 shadow-[0_18px_40px_-12px_rgba(120,30,0,0.45)] sm:gap-4 sm:px-9`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFE0BD]/80 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">View my work</span>
      <ArrowUpRight className="relative h-4 w-4 shrink-0 text-ember transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
    </motion.button>
    <motion.a
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      href={profile.resume}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} border-2 border-white/60 text-white transition-colors hover:border-white hover:bg-white/10 sm:gap-3 sm:px-8`}
    >
      Download CV
      <Download className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5 sm:h-[18px] sm:w-[18px]" />
    </motion.a>
  </motion.div>
);

export default HeroActions;
