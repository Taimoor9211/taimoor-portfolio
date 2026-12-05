import { services } from "../../data";
import { Reveal } from "../../components/ui";

const ServiceCard = ({ icon: Icon, title, desc, index }) => (
  <Reveal delay={(index % 3) * 0.08} className="h-full">
    <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-7 shadow-[0_18px_40px_-24px_rgba(120,40,0,0.5)] transition-transform duration-500 hover:-translate-y-1.5">
      {/* orange fill rises on hover */}
      <span className="absolute inset-x-0 bottom-0 h-0 bg-[linear-gradient(135deg,#D4470C,#FF8A14)] transition-all duration-500 ease-out group-hover:h-full" />
      <div className="relative">
        <div className="mb-7 flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember/10 text-ember transition-colors duration-500 group-hover:bg-white">
            <Icon className="h-5 w-5" />
          </span>
          <span className="font-display text-3xl text-ember/20 transition-colors duration-500 group-hover:text-white/30">
            0{index + 1}
          </span>
        </div>
        <h3 className="text-lg font-bold tracking-tight text-neutral-900 transition-colors duration-500 group-hover:text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-500 transition-colors duration-500 group-hover:text-white/90">
          {desc}
        </p>
      </div>
    </div>
  </Reveal>
);

/** "What I do" grid below the About card. */
const Services = () => (
  <div className="px-2 py-16 sm:px-6 lg:px-9 lg:py-20">
    <Reveal>
      <p className="flex items-center gap-4 text-sm font-medium uppercase tracking-[0.14em] text-white/90 sm:text-base">
        <span className="h-2.5 w-2.5 rounded-full bg-white" />
        What I do
        <span className="h-px w-12 bg-white/50 sm:w-20" />
      </p>
    </Reveal>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <ServiceCard key={s.title} {...s} index={i} />
      ))}
    </div>
  </div>
);

export default Services;
