import { useState } from "react";
import { motion } from "framer-motion";
import useScrolled from "../../../hooks/useScrolled";
import useActiveSection from "../../../hooks/useActiveSection";
import { cn } from "../../../utils/cn";
import { scrollToId } from "../../../utils/scroll";
import { EASE } from "../../../constants/motion";
import MenuOverlay from "./MenuOverlay";
import Brand from "./Brand";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
const ids = links.map((l) => l.id);

/**
 * One navbar for the whole page, always visible.
 * At the top it sits inside the hero card (brand on the orange, links on the
 * white panel); once you scroll it becomes a floating white bar.
 */
const Navbar = ({ ready = true, logoVisible = true }) => {
  const solid = useScrolled(40);
  const section = useActiveSection(ids);
  // at the very top the hero is what you see, whatever the observer says
  const active = !solid || !section ? "home" : section;
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 p-2.5 sm:p-4 lg:p-5"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto flex items-center justify-between border transition-all duration-500",
            solid
              ? "mt-1 max-w-[1240px] rounded-full border-white bg-white/90 py-1.5 pl-5 pr-1.5 shadow-[0_14px_40px_-16px_rgba(140,45,0,0.4)] backdrop-blur-xl sm:pl-7"
              : "border-transparent px-5 pt-6 sm:px-10 sm:pt-8 lg:pl-14 lg:pr-0 lg:pt-9"
          )}
        >
          <Brand solid={solid} ready={ready} logoVisible={logoVisible} />

          {/* Over the hero the nav fills exactly the white panel (48.6% of the card),
              so the links can never spill onto the orange side. */}
          <motion.nav
            initial={{ opacity: 0, y: -14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
            className={cn(
              "flex items-center gap-4",
              solid ? "lg:gap-8" : "lg:w-[48.6%] lg:gap-6 lg:pl-[clamp(2rem,4vw,4.5rem)] lg:pr-[clamp(1.25rem,2.6vw,3rem)]"
            )}
          >
            <ul className={cn("hidden items-center lg:flex", solid ? "gap-8 xl:gap-12" : "flex-1 justify-between")}>
              {links.map((l) => {
                const isActive = active === l.id;
                return (
                  <li key={l.id}>
                    <button
                      onClick={() => scrollToId(l.id)}
                      className={cn(
                        "relative whitespace-nowrap py-2 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors xl:text-sm xl:tracking-[0.12em]",
                        isActive ? "text-ember-deep" : "text-neutral-500 hover:text-ember"
                      )}
                    >
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-ember"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <motion.button
              onClick={() => setOpen(true)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Open menu"
              className={cn(
                "grid shrink-0 place-items-center rounded-full transition-colors duration-500 hover:bg-ember hover:text-white",
                solid ? "h-12 w-12 bg-neutral-100 text-neutral-800" : "h-12 w-12 lg:h-14 lg:w-14",
                !solid && "bg-white/15 text-white backdrop-blur lg:bg-neutral-100 lg:text-neutral-800 lg:backdrop-blur-none"
              )}
            >
              <span className="flex w-5 flex-col gap-[5px]">
                <span className="h-[2px] w-full rounded-full bg-current" />
                <span className="h-[2px] w-full rounded-full bg-current" />
                <span className="h-[2px] w-full rounded-full bg-current" />
              </span>
            </motion.button>
          </motion.nav>
        </div>
      </header>

      <MenuOverlay open={open} onClose={() => setOpen(false)} active={active} />
    </>
  );
};

export default Navbar;
