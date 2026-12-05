import { motion } from "framer-motion";
import { coreStack } from "../../data";
import { EASE } from "../../constants/motion";

/** Compact "M E R N" strip: the core stack in outlined letters with their logos. */
const CoreStack = () => (
  <div className="rounded-[1.5rem] bg-paper p-5 text-ink shadow-lift">
    <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-ember-dark">
      <span className="h-2 w-2 rounded-full bg-ember" /> Core stack <span className="h-px flex-1 bg-ember/25" />
    </p>
    <div className="mt-3 grid grid-cols-4 gap-2">
      {coreStack.map((item, i) => (
        <motion.div
          key={item.letter}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: EASE }}
          className="group flex flex-col items-center"
          title={item.name}
        >
          <span className="font-display text-5xl leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_#F26A0C] group-hover:text-ember">
            {item.letter}
          </span>
          <img src={item.logo} alt={item.name} className="mt-2 h-6 w-6 object-contain transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.div>
      ))}
    </div>
  </div>
);

export default CoreStack;
