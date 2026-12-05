import { motion } from "framer-motion";
import { aboutSection, profile } from "../../data";
import { EASE } from "../../constants/motion";

/**
 * Photo that rises into view, floats gently and tilts in 3D with the cursor.
 * It reaches a little below the card's bottom edge, so the card clips it and the
 * photo's own cut-off edge is never visible — not while rising, floating or tilting.
 */
const AboutPhoto = ({ className, rotateX, rotateY }) => (
  <div className={className} style={{ perspective: 1400 }}>
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease: EASE }}
      style={{ rotateX, rotateY, transformOrigin: "50% 100%" }}
      className="h-full"
    >
      <motion.img
        src={aboutSection.photo}
        alt={profile.fullName}
        loading="lazy"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        // the hair touches the photo's top edge, so fade the first few % instead of showing a hard cut
        className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,transparent,#000_5%)]"
      />
    </motion.div>
  </div>
);

export default AboutPhoto;
