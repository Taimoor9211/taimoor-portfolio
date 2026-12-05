import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";

/** Hero-orange background for the footer cards: gradient, dotted texture and a slowly breathing glow. */
const FooterBackdrop = ({ glowClass }) => (
  <div aria-hidden className="absolute inset-0 -z-20">
    <div className="absolute inset-0 bg-hero" />
    <div className="absolute inset-0 opacity-[0.16] bg-dots-white" />
    <motion.div
      animate={{ scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className={cn(
        "absolute rounded-full bg-[radial-gradient(circle,#FFB03A_0%,rgba(255,150,30,0.45)_40%,transparent_70%)] blur-2xl",
        glowClass
      )}
    />
  </div>
);

export default FooterBackdrop;
