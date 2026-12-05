import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "../../../constants/motion";

const fly = [0.76, 0, 0.24, 1];

// timeline (seconds)
const T_INTRO = 1.5; // logo on screen
const T_FLY = 1.0; // logo travels to the navbar
const DOTS = Array.from({ length: 20 }, (_, i) => i);
const T_REVEAL = T_INTRO + 0.25; // hero starts opening while the logo is still flying

/**
 * Splash screen in the hero's style.
 * The "tf" mark appears in the centre, then flies to the exact spot of the navbar
 * logo (measured live from #brand-mark) while the orange screen shrinks into the
 * hero card and the hero opens underneath.
 *
 * onReveal: hero can start mounting/animating.  onDone: logo has landed (navbar logo takes over).
 */
const Splash = ({ onReveal, onDone }) => {
  const [phase, setPhase] = useState("intro"); // intro → fly → out
  const [target, setTarget] = useState(null); // navbar mark rect + font size
  const [pad, setPad] = useState(10);

  // lock scroll and start at the top while the splash is up
  const locked = phase !== "out";
  useLayoutEffect(() => {
    if (!locked) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const html = document.documentElement;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, [locked]);

  // measure where the navbar logo sits (after fonts load, so widths match exactly)
  useEffect(() => {
    let alive = true;
    const measure = () => {
      const el = document.getElementById("brand-mark");
      if (!el || !alive) return;
      const r = el.getBoundingClientRect();
      setTarget({
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
        fontSize: parseFloat(getComputedStyle(el).fontSize),
      });
      setPad(window.innerWidth >= 1024 ? 20 : window.innerWidth >= 640 ? 16 : 10);
    };
    // fonts.ready alone can resolve before the logo font is even requested on a phone,
    // so ask for it explicitly (and never wait more than 1.5s)
    const fontLoaded = document.fonts
      ? Promise.race([
          document.fonts.load('italic 48px "Instrument Serif"', "tf").then(() => document.fonts.ready),
          new Promise((r) => setTimeout(r, 1500)),
        ]).catch(() => {})
      : Promise.resolve();
    fontLoaded.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      alive = false;
      window.removeEventListener("resize", measure);
    };
  }, []);

  // run the timeline once the target is known
  const started = target !== null;
  useEffect(() => {
    if (!started) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k = reduce ? 0.3 : 1;
    const timers = [
      setTimeout(() => setPhase("fly"), T_INTRO * 1000 * k),
      setTimeout(() => onReveal?.(), T_REVEAL * 1000 * k),
      setTimeout(() => {
        setPhase("out");
        onDone?.();
      }, (T_INTRO + T_FLY) * 1000 * k),
    ];
    return () => timers.forEach(clearTimeout);
  }, [started, onReveal, onDone]);

  // logo start position: centred on screen, scaled up
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const big = vw >= 1024 ? 2.3 : 1.9;
  const dx = target ? vw / 2 - (target.left + target.width / 2) : 0;
  const dy = target ? vh / 2 - (target.top + target.height / 2) : 0;
  // The italic "f" overhangs its tight box, and mobile browsers clip a filtered (blurred)
  // element to that box, cutting the letter. Pad the box on every side and pull it back by
  // the same amount, so the glyph stays exactly where the navbar logo is.
  const inset = target ? target.fontSize * 0.4 : 0;

  return (
    <AnimatePresence>
      {phase !== "out" && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100]"
          aria-hidden
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          {/* orange screen — shrinks into the hero card's shape, then fades */}
          <motion.div
            className="absolute inset-0 overflow-hidden bg-hero"
            initial={{ clipPath: "inset(0px round 0px)", opacity: 1 }}
            animate={
              phase === "intro"
                ? { clipPath: "inset(0px round 0px)", opacity: 1 }
                : { clipPath: `inset(${pad}px round 32px)`, opacity: 0 }
            }
            transition={{
              clipPath: { duration: 0.7, ease: fly },
              opacity: { duration: 0.6, delay: 0.45, ease: "easeOut" },
            }}
          >
            <div className="absolute inset-0 opacity-[0.18] bg-dots-white [mask-image:radial-gradient(circle_at_center,#000,transparent_70%)]" />
            <motion.div
              style={{ x: "-50%", y: "-50%" }}
              className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] rounded-full bg-[radial-gradient(circle,#FFB03A_0%,rgba(255,150,30,0.45)_40%,transparent_70%)] blur-2xl"
              animate={{ scale: [0.8, 1.1, 0.95], opacity: [0, 1, 0.8] }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </motion.div>

          {/* dotted loader: a ring of dots around the logo with a bright wave chasing round it */}
          <AnimatePresence>
            {started && phase === "intro" && (
              <motion.div
                key="dots"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[170px] w-[170px] lg:h-[220px] lg:w-[220px]"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1, rotate: 90 }}
                exit={{ opacity: 0, scale: 0.55, transition: { duration: 0.4, ease: fly } }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.2 },
                  scale: { duration: 0.8, delay: 0.2, ease: EASE },
                  rotate: { duration: 6, ease: "linear" },
                }}
              >
                {DOTS.map((i) => (
                  <span
                    key={i}
                    className="absolute left-1/2 top-0 h-1/2 w-0 origin-bottom"
                    style={{ transform: `rotate(${(360 / DOTS.length) * i}deg)` }}
                  >
                    <motion.span
                      className="absolute -left-[3px] top-0 block h-[6px] w-[6px] rounded-full bg-white"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0.22, 1, 0.22], scale: [0.7, 1.35, 0.7] }}
                      transition={{
                        duration: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.25 + (1.1 / DOTS.length) * i,
                      }}
                    />
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* the mark itself — same font/size as the navbar logo, so it lands pixel-for-pixel */}
          {started && (
            <motion.span
              className="absolute block font-serif italic leading-none tracking-[-0.1em] text-white"
              style={{
                left: target.left - inset,
                top: target.top - inset,
                padding: inset,
                fontSize: target.fontSize,
                transformOrigin: "50% 50%",
              }}
              initial={{ x: dx, y: dy + 40, scale: big, opacity: 0, filter: "blur(10px)" }}
              animate={
                phase === "intro"
                  ? { x: dx, y: dy, scale: big, opacity: 1, filter: "blur(0px)" }
                  : { x: 0, y: 0, scale: 1, opacity: 1, filter: "blur(0px)" }
              }
              transition={
                phase === "intro"
                  ? { duration: 0.9, ease: EASE }
                  : { duration: T_FLY, ease: fly }
              }
            >
              tf
            </motion.span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Splash;
