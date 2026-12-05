import { motion, useSpring, useTransform } from "framer-motion";
import { hero, profile } from "../../data";
import { EASE, fadeUp } from "../../constants/motion";
import usePointer from "../../hooks/usePointer";
import { cn } from "../../utils/cn";
import HeroActions from "./HeroActions";
import HeroSocials from "./HeroSocials";
import HeroStats from "./HeroStats";
import SpinBadge from "./SpinBadge";

const spring = { stiffness: 50, damping: 18 };

/** Paragraph with one word (e.g. "MERN") picked out. */
const Lead = () => {
  const [before, after] = hero.text.split(hero.highlight);
  return (
    <>
      {before}
      <span className="font-semibold text-[#FFE0BD]">{hero.highlight}</span>
      {after}
    </>
  );
};

const Background = () => (
  <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
    <div className="absolute inset-0 bg-hero" />
    {/* soft blobs */}
    <div className="absolute -top-[30%] left-[24%] hidden h-[70%] w-[38%] rounded-full bg-[#F26A0C]/70 lg:block" />
    <div className="absolute -top-[18%] left-[33%] hidden h-[60%] w-[30%] rounded-full bg-[#FF7E1A]/40 lg:block" />
    {/* faint dotted texture */}
    <div className="absolute inset-0 bg-dots-white opacity-[0.18] [mask-image:linear-gradient(to_bottom,#000,transparent_75%)]" />
    {/* warm glow behind the face */}
    <div className="absolute left-[28%] top-[30%] hidden h-[65%] w-[45%] rounded-full bg-[radial-gradient(circle,#FFB03A_0%,rgba(255,150,30,0.55)_35%,transparent_70%)] blur-2xl lg:block" />
  </div>
);

const Hero = () => {
  // gentle parallax on the desktop photo
  const { x, y, handlers } = usePointer();
  const px = useSpring(useTransform(x, [-1, 1], [-10, 10]), spring);
  const py = useSpring(useTransform(y, [-1, 1], [-6, 6]), spring);

  return (
    <section id="home" className="bg-ember-bright p-2.5 sm:p-4 lg:p-5">
      <div
        {...handlers}
        className="seam-bottom relative isolate flex min-h-[calc(100svh-1.25rem)] flex-col overflow-hidden rounded-[1.75rem] sm:min-h-[calc(100svh-2rem)] lg:min-h-[calc(100svh-2.5rem)] lg:rounded-[2rem]"
      >
        <Background />

        {/* white panel (desktop) */}
        <motion.div
          aria-hidden
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          className="absolute inset-y-0 right-0 -z-10 hidden w-[48.6%] rounded-l-[2rem] bg-paper lg:block"
        />

        {/* ---------- photo (desktop) ---------- */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-0 hidden h-[72%] -translate-x-[20%] lg:block xl:h-[86%] xl:-translate-x-[34%] 2xl:-translate-x-[44%]">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
            className="h-full"
          >
            <motion.img
              src={hero.photo}
              alt={profile.fullName}
              loading="eager"
              {...{ fetchpriority: "high" }} // lowercase: React 18 only passes it through spelled this way
              style={{ x: px, y: py }}
              className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_30px_40px_rgba(90,25,0,0.25)]"
            />
          </motion.div>
        </div>

        {/* space for the fixed navbar, which sits on top of this card */}
        <div aria-hidden className="h-[5.5rem] shrink-0 sm:h-[6.5rem] lg:h-[7rem]" />

        {/* ---------- content ---------- */}
        <div className="relative z-20 flex flex-1 flex-col px-5 pb-20 pt-8 sm:px-10 sm:pb-24 lg:justify-center lg:px-14 lg:pb-14 lg:pt-0">
          {/* on mobile this wrapper dissolves (contents) so its children can be re-ordered around the photo */}
          <div className="contents lg:block lg:max-w-[46%]">
            <motion.p
              {...fadeUp(0.3)}
              className="flex items-center gap-3 whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] text-white/90 min-[360px]:gap-4 min-[360px]:text-sm min-[360px]:tracking-[0.14em] sm:text-lg"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-white" />
              </span>
              {hero.intro}
              <span className="h-px w-8 bg-white/50 min-[360px]:w-12 sm:w-20" />
            </motion.p>

            <h1 className="mt-4 font-display uppercase text-white" aria-label={hero.heading.join(" ")}>
              {hero.heading.map((line, i) => (
                <span key={line} className="-mr-[20vw] block overflow-hidden pr-[20vw]" aria-hidden>
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, delay: 0.4 + i * 0.15, ease: EASE }}
                    className={cn(
                      "block origin-left whitespace-nowrap leading-[0.95] drop-shadow-[0_6px_24px_rgba(120,30,0,0.25)] lg:scale-x-[0.82]",
                      i === 0
                        ? "text-[clamp(3.6rem,15vw,9.5rem)] lg:text-[clamp(4rem,8vw,9rem)] xl:text-[clamp(4.6rem,9vw,9rem)]"
                        : "text-[clamp(2.2rem,9.3vw,6.5rem)] lg:text-[clamp(2.6rem,5vw,5.8rem)] xl:text-[clamp(3rem,5.7vw,5.8rem)]"
                    )}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...fadeUp(0.75)} className="mt-6 max-w-[26rem] text-lg leading-relaxed text-white/90 sm:text-xl">
              <Lead />
            </motion.p>

            <HeroActions />
            <HeroStats className="order-6 mt-10 lg:order-none lg:mt-16" />
          </div>

          {/* ---------- photo (mobile / tablet) ---------- */}
          <div className="relative order-4 -mx-5 mt-8 h-[min(115vw,520px)] sm:-mx-10 sm:mt-10 sm:h-[620px] lg:hidden">
            <motion.div
              aria-hidden
              animate={{ opacity: [0.25, 0.35, 0.25] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[18%] top-[14%] h-72 w-72 rounded-full bg-[radial-gradient(circle,#FFB03A_0%,rgba(255,150,30,0.5)_40%,transparent_70%)] blur-2xl sm:h-96 sm:w-96"
            />
            <div className="absolute bottom-0 left-1/2 z-10 h-[94%] -translate-x-[47%] [mask-image:linear-gradient(to_top,transparent,#000_7%)]">
              <motion.div
                initial={{ opacity: 0, y: 90 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.6, ease: EASE }}
                className="h-full"
              >
                <motion.img
                  src={hero.photo}
                  alt={profile.fullName}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
                  className="h-full w-auto max-w-none object-contain object-bottom"
                />
              </motion.div>
            </div>
            <SpinBadge className="absolute right-4 top-2 z-20 grid h-24 w-24 sm:right-10 sm:h-32 sm:w-32" />
          </div>
        </div>

        {/* ---------- white panel extras (desktop) ---------- */}
        <SpinBadge dark className="absolute right-[7%] top-[22%] z-20 hidden h-36 w-36 xl:grid 2xl:h-40 2xl:w-40" />
        <HeroSocials />
      </div>
    </section>
  );
};

export default Hero;
