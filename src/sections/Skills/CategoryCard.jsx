import { Code2, Database, Languages, Server, Smartphone, Wrench } from "lucide-react";
import { Reveal, Tilt3D } from "../../components/ui";
import { cn } from "../../utils/cn";

// Icon + grid placement for each category card (lg = 4‑column bento grid)
const layout = {
  Frontend: { icon: Code2, span: "sm:col-span-2 lg:col-span-2" },
  Backend: { icon: Server, span: "lg:col-span-1" },
  Database: { icon: Database, span: "lg:col-span-1" },
  "DevOps & Tools": { icon: Wrench, span: "sm:col-span-2 lg:col-span-2" },
  Mobile: { icon: Smartphone, span: "lg:col-span-1" },
  Languages: { icon: Languages, span: "lg:col-span-1" },
};

/** One category in the bento grid. */
const CategoryCard = ({ category, index }) => {
  const { icon: Icon, span } = layout[category.title] ?? { icon: Code2, span: "" };
  const wide = span.includes("lg:col-span-2");

  return (
    <Reveal delay={(index % 3) * 0.08} className={cn("h-full", span)}>
      <Tilt3D className="card group flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-soft text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-bold tracking-tight text-ink">{category.title}</h3>
          </div>
          <span className="font-display text-3xl leading-none text-ember/20 transition-colors duration-500 group-hover:text-ember/50">
            {String(category.skills.length).padStart(2, "0")}
          </span>
        </div>

        {wide ? (
          // wide cards: icon tiles
          <ul className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="group/tile flex flex-col items-center gap-2 rounded-2xl border border-transparent bg-accent-soft/60 px-2 py-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-light/60 hover:bg-white"
              >
                <img
                  src={skill.logo}
                  alt=""
                  loading="lazy"
                  className="h-7 w-7 object-contain transition-transform duration-300 group-hover/tile:scale-110"
                />
                <span className="text-[11px] font-semibold leading-tight text-ink-soft">{skill.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          // narrow cards: compact rows that size to the label
          <ul className="mt-6 flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="group/tile flex items-center gap-2 rounded-xl border border-transparent bg-accent-soft/60 py-2 pl-2 pr-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-light/60 hover:bg-white"
              >
                <img
                  src={skill.logo}
                  alt=""
                  loading="lazy"
                  className="h-5 w-5 object-contain transition-transform duration-300 group-hover/tile:scale-110"
                />
                <span className="whitespace-nowrap text-xs font-semibold text-ink-soft">{skill.name}</span>
              </li>
            ))}
          </ul>
        )}
      </Tilt3D>
    </Reveal>
  );
};

export default CategoryCard;
