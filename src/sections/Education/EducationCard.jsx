import { Reveal, Tilt3D } from "../../components/ui";

const EducationCard = ({ item, index }) => (
  <Reveal delay={index * 0.1} className="h-full">
    <Tilt3D max={8} as="article" className="card group flex h-full flex-col overflow-hidden p-7 transition-shadow duration-500 hover:shadow-lift">
      {/* Top accent bar grows on hover */}
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-ember-dark to-ember-glow transition-transform duration-500 group-hover:scale-x-100" />

      <div className="flex items-start justify-between [transform:translateZ(35px)]">
        <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border border-line bg-white p-2">
          <img src={item.logo} alt={item.school} className="h-full w-full object-contain" loading="lazy" />
        </span>
        <div className="text-right">
          <p className="font-display text-3xl leading-none text-accent">{item.grade}</p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">Result</p>
        </div>
      </div>

      <div className="[transform:translateZ(20px)]">
        <h3 className="mt-6 text-lg font-bold leading-snug tracking-tight text-ink">{item.degree}</h3>
        <p className="mt-1 text-sm font-medium text-ink-soft">{item.school}</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent">{item.date}</p>
        <p className="mt-5 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
      </div>
    </Tilt3D>
  </Reveal>
);

export default EducationCard;
