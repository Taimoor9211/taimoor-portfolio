import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navLinks, profile, socials } from "../../../data";
import { EASE } from "../../../constants/motion";
import useLocalTime from "../../../hooks/useLocalTime";
import { scrollToId } from "../../../utils/scroll";

/** Ticking clock, kept in its own component so only this line re-renders every second. */
const LocalTime = () => <p className="font-display text-2xl tabular-nums leading-tight text-ember">{useLocalTime()}</p>;

/** Right half of the main footer card (white panel): navigation, socials, availability and local time. */
const FooterLinks = () => (
  <div className="relative rounded-t-[1.75rem] bg-paper px-5 py-10 text-ink sm:px-10 sm:py-12 lg:rounded-none lg:bg-transparent lg:px-[clamp(2rem,4vw,4.5rem)] lg:py-20">
    <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr]">
      <nav aria-label="Footer">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-ember-dark">Navigate</p>
        <motion.ul
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.4 } } }}
          className="space-y-1"
        >
          {navLinks.map((link, i) => (
            <motion.li
              key={link.id}
              variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <button
                onClick={() => scrollToId(link.id)}
                className="group flex w-full items-center gap-3 py-1.5 text-left"
              >
                <span className="w-6 font-display text-sm text-ember/50 transition-colors group-hover:text-ember">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative font-display text-2xl uppercase leading-none tracking-wide text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-ember">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-ember transition-all duration-300 group-hover:w-full" />
                </span>
                <ArrowUpRight className="h-4 w-4 -translate-x-2 text-ember opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </nav>

      <div>
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-ember-dark">Socials</p>
        <motion.ul
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.55 } } }}
          className="space-y-2.5"
        >
          {socials.map(({ name, icon: Icon, url }) => (
            <motion.li
              key={name}
              variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-[15px] font-semibold text-ink-soft transition-colors hover:text-ember"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink-soft shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-8deg] group-hover:border-ember group-hover:bg-ember group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </span>
                {name}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>

    {/* availability + live local time */}
    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
      className="mt-10 grid gap-4 rounded-3xl border border-line bg-white p-5 shadow-soft sm:grid-cols-2"
    >
      <div className="flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
          <span className="relative h-3 w-3 rounded-full bg-emerald-500" />
        </span>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">Status</p>
          <p className="text-sm font-semibold text-ink">Open to new projects</p>
        </div>
      </div>
      <div className="sm:text-right">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
          Local time · {profile.location}
        </p>
        <LocalTime />
      </div>
    </motion.div>
  </div>
);

export default FooterLinks;
