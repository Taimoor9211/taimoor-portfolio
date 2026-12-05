import { motion } from "framer-motion";
import { coreStack } from "../../data";
import { Reveal } from "../../components/ui";
import { EASE } from "../../constants/motion";

/** Featured card in the hero's white-panel style: the MERN stack spelled out in big outlined letters. */
const CoreStackCard = () => (
  <Reveal className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
    <div className="relative isolate flex h-full min-h-[360px] flex-col overflow-hidden rounded-[2rem] bg-paper p-7 text-ink shadow-lift sm:p-9">
      <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,176,58,0.45),transparent_70%)]" />

      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-ember-dark">
        <span className="h-2 w-2 rounded-full bg-ember" /> Core stack <span className="h-px w-10 bg-ember/40" />
      </p>
      <h3 className="mt-4 max-w-sm text-2xl font-semibold leading-snug sm:text-3xl">
        My daily driver for building production apps.
      </h3>

      <div className="mt-auto grid grid-cols-4 gap-2 pt-10 sm:gap-4">
        {coreStack.map((item, i) => (
          <motion.div
            key={item.letter}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE }}
            className="group flex flex-col items-center"
          >
            <span className="font-display text-[clamp(4rem,11vw,8.5rem)] leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:2px_#F26A0C] group-hover:text-ember">
              {item.letter}
            </span>
            <span className="mt-4 grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-ember/10 transition-transform duration-500 group-hover:-translate-y-1 sm:h-14 sm:w-14">
              <img src={item.logo} alt="" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
            </span>
            <span className="mt-2 text-center text-xs font-semibold text-ink-muted sm:text-sm">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </Reveal>
);

export default CoreStackCard;
