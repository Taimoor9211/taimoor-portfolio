import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../../../data";
import { EASE } from "../../../constants/motion";
import { cn } from "../../../utils/cn";
import { scrollToId } from "../../../utils/scroll";
import Logo from "../../ui/Logo";
import BackToTopBadge from "./BackToTopBadge";

/** One headline line that slides up out of a mask. */
const Line = ({ children, i, className }) => (
  <span className="-mr-[10vw] block overflow-hidden pr-[10vw]">
    <motion.span
      variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
      transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE }}
      className={cn("block", className)}
    >
      {children}
    </motion.span>
  </span>
);

/** Left half of the main footer card: headline, actions, logo and the back-to-top badge. */
const FooterCta = () => (
  <div className="relative px-5 pb-12 pt-14 text-white sm:px-10 sm:pt-16 lg:px-14 lg:py-20">
    <motion.p
      variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
      transition={{ duration: 0.8, ease: EASE }}
      className="flex items-center gap-4 text-sm font-medium uppercase tracking-[0.14em] text-white/90 sm:text-base"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      What&apos;s next?
      <span className="h-px w-12 bg-white/50 sm:w-20" />
    </motion.p>

    <h2 className="mt-4 font-display uppercase leading-[0.95]">
      <Line i={0} className="text-[clamp(3rem,10vw,6.5rem)] lg:text-[clamp(3.4rem,6vw,6.5rem)]">
        Have an idea?
      </Line>
      <Line
        i={1}
        className="text-[clamp(3rem,10vw,6.5rem)] text-transparent [-webkit-text-stroke:2px_#fff] lg:text-[clamp(3.4rem,6vw,6.5rem)]"
      >
        Let&apos;s build it
      </Line>
    </h2>

    <motion.p
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
      className="mt-6 max-w-md text-lg leading-relaxed text-white/90"
    >
      From a rough idea to a fast, scalable product — I&apos;d love to hear what you&apos;re building.
    </motion.p>

    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      className="mt-9 flex items-center gap-2.5 sm:gap-4"
    >
      <motion.button
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => scrollToId("contact")}
        className="group relative inline-flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-white px-3 text-xs font-semibold uppercase tracking-[0.06em] text-neutral-900 shadow-[0_18px_40px_-12px_rgba(120,30,0,0.45)] sm:h-16 sm:flex-none sm:gap-4 sm:px-9 sm:text-[15px] sm:tracking-[0.1em]"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFE0BD]/80 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="relative">Let&apos;s talk</span>
        <ArrowUpRight className="relative h-4 w-4 text-ember transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
      </motion.button>
      <motion.a
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/60 px-3 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:border-white hover:bg-white/10 sm:h-16 sm:flex-none sm:px-8 sm:text-[15px] sm:tracking-[0.1em]"
      >
        View resume
      </motion.a>
    </motion.div>

    <div className="mt-12 flex items-end justify-between gap-6">
      <motion.div
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Logo light />
      </motion.div>
      <BackToTopBadge className="h-24 w-24 shrink-0 sm:h-32 sm:w-32" />
    </div>
  </div>
);

export default FooterCta;
