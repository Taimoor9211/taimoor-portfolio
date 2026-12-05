import { motion } from "framer-motion";
import { profile } from "../../../data";
import { cn } from "../../../utils/cn";
import { scrollToId } from "../../../utils/scroll";
import { EASE } from "../../../constants/motion";

/** "tf" monogram + name. White over the orange hero, dark once the bar turns solid. */
const Brand = ({ solid, ready, logoVisible }) => (
  <button onClick={() => scrollToId("home")} aria-label="Back to top" className="flex items-center gap-3">
    {/* #brand-mark is the splash logo's landing spot; hidden until it lands so there's never two */}
    <span
      id="brand-mark"
      style={{ opacity: logoVisible ? 1 : 0 }}
      className={cn(
        "font-serif italic leading-none tracking-[-0.1em] transition-all duration-500",
        solid ? "text-[2.4rem] text-ember" : "text-[3.2rem] text-white sm:text-[3.6rem]"
      )}
    >
      tf
    </span>
    <motion.span
      initial={{ opacity: 0, x: -12 }}
      animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
      transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
      className="text-left leading-tight"
    >
      <span
        className={cn(
          "block font-semibold transition-colors duration-500",
          solid ? "text-base text-neutral-900 sm:text-lg" : "text-lg text-white sm:text-xl"
        )}
      >
        {profile.fullName}
      </span>
      <span
        className={cn(
          "block text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-500 sm:text-[11px]",
          solid ? "text-neutral-500" : "text-white/85"
        )}
      >
        {profile.role}
      </span>
    </motion.span>
  </button>
);

export default Brand;
