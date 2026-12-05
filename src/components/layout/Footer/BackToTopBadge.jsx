import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { EASE } from "../../../constants/motion";
import { cn } from "../../../utils/cn";
import { scrollToId } from "../../../utils/scroll";

/** Spinning "Back to top" text badge around a bobbing up-arrow. */
const BackToTopBadge = ({ className }) => (
  <motion.button
    variants={{ hidden: { opacity: 0, scale: 0.6, rotate: -60 }, show: { opacity: 1, scale: 1, rotate: 0 } }}
    transition={{ duration: 1, delay: 0.5, ease: EASE }}
    whileHover={{ scale: 1.07 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => scrollToId("home")}
    aria-label="Back to top"
    className={cn("group relative grid place-items-center rounded-full", className)}
  >
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
      <defs>
        <path id="footer-badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text className="fill-white font-sans text-[15px] font-semibold uppercase" letterSpacing="3">
        <textPath href="#footer-badge-circle" textLength="486">
          Back to top • Back to top •{" "}
        </textPath>
      </text>
    </svg>
    <span className="grid h-[44%] w-[44%] place-items-center rounded-full bg-white text-ember shadow-[0_10px_30px_-8px_rgba(120,35,0,0.6)] transition-colors group-hover:bg-ink group-hover:text-white">
      <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
        <ArrowUp className="h-6 w-6" />
      </motion.span>
    </span>
  </motion.button>
);

export default BackToTopBadge;
