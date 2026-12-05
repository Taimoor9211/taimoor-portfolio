import { motion } from "framer-motion";
import { Reveal, TechList, Tilt3D } from "../../components/ui";

const ExperienceItem = ({ item, index }) => (
  <li className="relative grid gap-4 pl-12 md:grid-cols-[200px_1fr] md:gap-12 md:pl-0">
    {/* Node on the timeline */}
    <motion.span
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="absolute left-[11px] top-2 z-10 grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-ember bg-white shadow-[0_0_0_5px_rgba(242,106,12,0.12)] md:left-[211px]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-ember" />
    </motion.span>

    <Reveal direction="right" delay={0.05}>
      <div className="md:pt-1 md:text-right">
        <p className="font-display text-2xl uppercase tracking-wide text-ember-dark">{item.date}</p>
        <p className="mt-1 text-sm font-medium text-ink-muted">{item.company}</p>
      </div>
    </Reveal>

    <Reveal delay={0.1 + index * 0.02} className="md:pl-12">
      <Tilt3D max={5} as="article" className="card group overflow-hidden p-6 md:p-8 hover:shadow-lift">
        <div className="flex items-start gap-4 [transform:translateZ(30px)]">
          <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-line bg-white p-2">
            <img src={item.logo} alt={item.company} className="h-full w-full object-contain" loading="lazy" />
          </span>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-ink">{item.role}</h3>
            <p className="text-sm font-medium text-ink-muted">{item.company}</p>
          </div>
        </div>
        <p className="mt-5 text-[15px] leading-relaxed text-ink-soft/80 [transform:translateZ(20px)]">{item.desc}</p>
        <TechList items={item.skills} className="mt-6 border-t border-line pt-5 [transform:translateZ(20px)]" />
      </Tilt3D>
    </Reveal>
  </li>
);

export default ExperienceItem;
