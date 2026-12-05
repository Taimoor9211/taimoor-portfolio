import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EASE } from "../../constants/motion";
import { scrollToId } from "../../utils/scroll";

/** Badge sitting in the round notch where the hero and About cards meet (see .seam-* in index.css). */
const SeamBadge = () => (
  <div className="pointer-events-none absolute left-[var(--seam-x)] top-[calc(var(--seam-gap)/-2)] z-20 -translate-x-1/2 -translate-y-1/2">
    <motion.button
      aria-label="Scroll to About"
      onClick={() => scrollToId("about")}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="pointer-events-auto relative grid h-[calc(var(--seam-r)*2-1.1rem)] w-[calc(var(--seam-r)*2-1.1rem)] place-items-center rounded-full bg-white text-ember shadow-[0_14px_30px_-10px_rgba(120,35,0,0.55)]"
    >
      {/* slow dashed ring */}
      <motion.span
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="absolute inset-1.5 rounded-full border-2 border-dashed border-ember/35"
      />
      <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
        <ArrowDown className="h-5 w-5 sm:h-6 sm:w-6" />
      </motion.span>
    </motion.button>
  </div>
);

export default SeamBadge;
