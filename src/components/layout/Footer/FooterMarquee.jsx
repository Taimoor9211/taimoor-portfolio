import { motion } from "framer-motion";
import { EASE } from "../../../constants/motion";
import { scrollToId } from "../../../utils/scroll";
import Marquee from "../../ui/Marquee";

/** Small "tf" monogram badge used as the marquee separator. */
const Mark = () => (
  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#D4470C,#FF8A14)] font-serif text-xl italic leading-none tracking-[-0.1em] text-white shadow-[0_6px_16px_-6px_rgba(212,71,12,0.7)] md:h-11 md:w-11 md:text-2xl">
    tf
  </span>
);

/** White strip with an endless "Let's work together" ticker; clicking it jumps to the contact form. */
const FooterMarquee = () => (
  <motion.button
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.9, ease: EASE }}
    onClick={() => scrollToId("contact")}
    className="block w-full overflow-hidden rounded-[1.75rem] bg-paper py-3 text-ink transition-colors hover:text-ember md:py-4 lg:rounded-[2rem]"
    aria-label="Go to contact section"
  >
    <Marquee className="[&>div]:gap-8 [&>div]:pr-8 [mask-image:none]">
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className="font-display text-3xl uppercase leading-none md:text-5xl">
            Let&apos;s work <span className="text-transparent [-webkit-text-stroke:1.5px_#F26A0C]">together</span>
          </span>
          <motion.span
            animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Mark />
          </motion.span>
        </span>
      ))}
    </Marquee>
  </motion.button>
);

export default FooterMarquee;
