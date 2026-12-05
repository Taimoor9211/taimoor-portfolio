import { Fragment } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { aboutSection } from "../../data";
import { Reveal } from "../../components/ui";
import { EASE } from "../../constants/motion";
import usePointer from "../../hooks/usePointer";
import { scrollToId } from "../../utils/scroll";
import AboutPhoto from "./AboutPhoto";
import SeamBadge from "./SeamBadge";
import Services from "./Services";

const spring = { stiffness: 60, damping: 16 };
// driven by the card's in-view state: an element that starts off-screen never "enters view" itself
const slideFromLeft = { hidden: { x: "-100%" }, show: { x: 0 } };

const Background = () => (
  <div aria-hidden className="absolute inset-0 -z-20">
    <div className="absolute inset-0 bg-hero" />
    <div className="absolute inset-0 bg-dots-white opacity-[0.16] [mask-image:linear-gradient(to_top,#000,transparent_75%)]" />
    <div className="absolute bottom-[-10%] right-[10%] hidden h-[70%] w-[40%] rounded-full bg-[radial-gradient(circle,#FFB03A_0%,rgba(255,150,30,0.5)_38%,transparent_70%)] blur-2xl lg:block" />
  </div>
);

/** Desktop white panel (30% of the card) with a vertical "ABOUT" label. */
const WhitePanel = () => (
  <motion.div
    aria-hidden
    variants={slideFromLeft}
    transition={{ duration: 1.1, ease: EASE }}
    className="absolute inset-y-0 left-0 -z-10 hidden w-[30%] overflow-hidden rounded-r-[2rem] bg-paper lg:block"
  >
    <div className="absolute inset-y-0 left-[clamp(0.75rem,1.6vw,2rem)] flex flex-col items-center justify-center gap-[clamp(0.75rem,1.5vh,1.5rem)] py-10">
      <span className="font-display text-sm text-ember/70">01</span>
      <span className="h-[clamp(2.5rem,7vh,5rem)] w-px bg-ember/30" />
      <span className="rotate-180 select-none font-display text-[clamp(4.5rem,min(8vw,15vh),10rem)] uppercase leading-[0.85] tracking-[0.04em] text-transparent [-webkit-text-stroke:1.5px_rgba(242,106,12,0.28)] [writing-mode:vertical-rl]">
        About
      </span>
      <span className="h-[clamp(2.5rem,7vh,5rem)] w-px bg-ember/30" />
      <span className="h-2 w-2 rounded-full bg-ember" />
    </div>
  </motion.div>
);

const Facts = () => (
  <dl className="mt-10 flex items-stretch gap-3.5 min-[360px]:gap-5 sm:gap-8">
    {aboutSection.facts.map((f, i) => (
      <Fragment key={f.label}>
        {i > 0 && <span aria-hidden className="w-px self-stretch bg-white/30" />}
        <div className="flex flex-col-reverse gap-1.5">
          <dt className="text-[9px] font-medium uppercase tracking-[0.08em] text-white/75 min-[360px]:text-[10px] min-[360px]:tracking-[0.12em] sm:text-[11px]">
            {f.label}
          </dt>
          <dd className="whitespace-nowrap font-display text-xl uppercase leading-none text-white min-[360px]:text-2xl sm:text-3xl">
            {f.value}
          </dd>
        </div>
      </Fragment>
    ))}
  </dl>
);

const About = () => {
  // 3D tilt of the photo, following the cursor across the card
  const { x, y, handlers } = usePointer();
  const rotateY = useSpring(useTransform(x, [-1, 1], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(y, [-1, 1], [5, -5]), spring);

  return (
    <section id="about" className="bg-ember-bright px-2.5 pb-2.5 sm:px-4 sm:pb-4 lg:px-5 lg:pb-5">
      <div className="relative">
        <SeamBadge />
        <motion.div
          {...handlers}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="seam-top relative isolate overflow-hidden rounded-[1.75rem] lg:min-h-[720px] lg:rounded-[2rem]"
        >
          <Background />
          <WhitePanel />

          {/* photo (desktop): big, centred on the panel edge, half on white and half on orange */}
          <AboutPhoto
            rotateX={rotateX}
            rotateY={rotateY}
            className="pointer-events-none absolute -bottom-12 left-[30%] z-0 hidden h-[calc(80%+3rem)] -translate-x-1/2 lg:block xl:h-[calc(88%+3rem)]"
          />

          {/* ---------- content ---------- */}
          <div className="relative z-10 px-5 pt-14 sm:px-10 sm:pt-16 lg:ml-[55%] lg:px-0 lg:py-24 lg:pr-14 xl:ml-[53%]">
            <Reveal>
              <p className="flex items-center gap-4 text-sm font-medium uppercase tracking-[0.14em] text-white/90 sm:text-base">
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
                About me
                <span className="h-px w-12 bg-white/50 sm:w-20" />
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display text-[clamp(3.4rem,13vw,8rem)] uppercase leading-[0.92] text-white lg:text-[clamp(4.5rem,7.5vw,8rem)]">
                Who <span className="text-transparent [-webkit-text-stroke:2px_#fff]">I am</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{aboutSection.text}</p>
            </Reveal>

            <Reveal delay={0.24}>
              <Facts />
            </Reveal>

            <Reveal delay={0.32}>
              <motion.button
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToId("contact")}
                className="group relative mt-10 inline-flex h-14 items-center gap-4 overflow-hidden rounded-full bg-white px-7 text-sm font-semibold uppercase tracking-[0.1em] text-neutral-900 shadow-[0_18px_40px_-12px_rgba(120,30,0,0.45)] sm:h-16 sm:px-9 sm:text-[15px]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFE0BD]/80 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Let&apos;s talk</span>
                <ArrowUpRight className="relative h-5 w-5 text-ember transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.button>
            </Reveal>
          </div>

          {/* photo (mobile / tablet): white panel on the left like desktop, photo standing across its edge */}
          <div className="relative mt-8 h-[min(140vw,620px)] sm:mt-10 sm:h-[760px] lg:hidden">
            <motion.div
              aria-hidden
              variants={slideFromLeft}
              transition={{ duration: 1.1, ease: EASE }}
              className="absolute inset-y-0 left-0 w-[40%] overflow-hidden rounded-r-[1.75rem] bg-paper"
            >
              <span className="absolute left-3 top-1/2 -translate-y-1/2 rotate-180 select-none font-display text-[clamp(3.5rem,16vw,6rem)] uppercase leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(242,106,12,0.25)] [writing-mode:vertical-rl]">
                About
              </span>
            </motion.div>
            {/* the photo runs past the card's bottom edge, so the card trims it cleanly */}
            <AboutPhoto
              rotateX={rotateX}
              rotateY={rotateY}
              className="absolute -bottom-10 left-1/2 h-[calc(100%+2.5rem)] -translate-x-1/2"
            />
          </div>
        </motion.div>
      </div>

      <Services />
    </section>
  );
};

export default About;
