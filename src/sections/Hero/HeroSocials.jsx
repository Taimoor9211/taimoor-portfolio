import { motion } from "framer-motion";
import { socials } from "../../data";

const line = { hidden: { scaleY: 0 }, show: { scaleY: 1 } };

/** Vertical social rail on the hero's white panel (xl screens and up). */
const HeroSocials = () => (
  <motion.ul
    initial="hidden"
    animate="show"
    variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 1.3 } } }}
    className="absolute right-[2.2%] top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
  >
    <motion.span variants={line} className="mb-2 h-14 w-px origin-top bg-neutral-300" />
    {socials.map(({ name, icon: Icon, url }) => (
      <motion.li key={name} variants={{ hidden: { opacity: 0, x: 12 }, show: { opacity: 1, x: 0 } }}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ember hover:bg-ember hover:text-white"
        >
          <Icon className="h-4 w-4" />
        </a>
      </motion.li>
    ))}
    <motion.span variants={line} className="mt-2 h-14 w-px origin-bottom bg-neutral-300" />
  </motion.ul>
);

export default HeroSocials;
