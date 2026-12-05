import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hero } from "../../data";
import { EASE } from "../../constants/motion";
import { cn } from "../../utils/cn";
import { scrollToBottom } from "../../utils/scroll";


/** Circular badge: the role text spinning around an arrow that scrolls to the bottom of the page. */
const SpinBadge = ({ className, dark = false }) => (
  <motion.button
    initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ duration: 1.1, delay: 1.1, ease: EASE }}
    whileHover={{ scale: 1.06 }}
    onClick={scrollToBottom}
    aria-label="Scroll to the bottom of the page"
    className={cn("group place-items-center rounded-full", className)}
  >
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
      <defs>
        <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text
        className={cn("font-sans text-[15px] font-semibold uppercase", dark ? "fill-neutral-800" : "fill-white")}
        letterSpacing="3"
      >
        <textPath href="#badge-circle" textLength="486">
          {hero.badge}
        </textPath>
      </text>
    </svg>
    <span className="grid h-[44%] w-[44%] place-items-center rounded-full bg-ember text-white shadow-[0_10px_30px_-8px_rgba(200,70,0,0.7)] transition-colors group-hover:bg-ember-deep">
      <ArrowDown className="h-1/2 w-1/2 transition-transform duration-300 group-hover:translate-y-0.5" />
    </span>
  </motion.button>
);

export default SpinBadge;
