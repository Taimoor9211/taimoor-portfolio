import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { navLinks, socials } from "../../../data";
import { cn } from "../../../utils/cn";
import { scrollToId } from "../../../utils/scroll";
import Logo from "../../ui/Logo";

// a sharper in-out curve than the site-wide EASE, for the full-screen curtain
const ease = [0.76, 0, 0.24, 1];

/** Full-screen orange menu used by both the hero top bar and the sticky navbar. */
const MenuOverlay = ({ open, onClose, active }) => {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const go = (id) => {
    onClose();
    // wait for the overlay to start closing before scrolling
    setTimeout(() => scrollToId(id), 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
          transition={{ duration: 0.8, ease }}
          className="fixed inset-0 z-[70] overflow-y-auto bg-hero text-white"
        >
          <div className="container flex min-h-full flex-col py-6">
            <div className="flex items-center justify-between">
              <Logo light />
              <motion.button
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }}
              className="my-auto py-12"
            >
              {navLinks.map((link, i) => (
                <li key={link.id} className="overflow-hidden">
                  <motion.button
                    variants={{ hidden: { y: "100%" }, show: { y: 0 } }}
                    transition={{ duration: 0.7, ease }}
                    onClick={() => go(link.id)}
                    className="group flex w-full items-baseline gap-5 py-1 text-left"
                  >
                    <span className="font-mono text-xs text-white/60">0{i + 1}</span>
                    <span
                      className={cn(
                        "font-display text-[clamp(2.8rem,9vw,6.5rem)] uppercase leading-[1.02] transition-all duration-500 group-hover:translate-x-3",
                        active === link.id ? "text-[#FFD7A8]" : "text-white group-hover:text-[#FFD7A8]"
                      )}
                    >
                      {link.label}
                    </span>
                  </motion.button>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/25 pt-6"
            >
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-white/85 transition-colors hover:text-[#FFD7A8]"
                >
                  {s.name} <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuOverlay;
