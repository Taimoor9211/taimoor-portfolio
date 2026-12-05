import { allSkills, skillCategories } from "../../data";
import { Marquee, Reveal, SectionHeading, SectionShell } from "../../components/ui";
import CoreStackCard from "./CoreStackCard";
import CategoryCard from "./CategoryCard";

const Skills = () => (
  <SectionShell id="skills" tone="orange">
    <div className="container">
      <SectionHeading
        tone="dark"
        eyebrow="Skills"
        title="My tech"
        highlight="toolkit"
        description="Frontend, backend, databases, mobile and DevOps — the full stack I use to ship production apps."
      />

      <div className="grid grid-flow-row-dense gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <CoreStackCard />
        {skillCategories.map((category, i) => (
          <CategoryCard key={category.title} category={category} index={i} />
        ))}
      </div>
    </div>

    {/* every tool, gently scrolling */}
    <Reveal className="mt-16">
      <Marquee>
        {allSkills.map((s) => (
          <span key={s.name} className="flex items-center gap-3 px-2">
            <img src={s.logo} alt="" className="h-7 w-7 rounded-md bg-white p-1 object-contain" loading="lazy" />
            <span className="whitespace-nowrap font-display text-2xl uppercase text-white/90">{s.name}</span>
            <span className="ml-3 h-1.5 w-1.5 rounded-full bg-white/70" />
          </span>
        ))}
      </Marquee>
    </Reveal>
  </SectionShell>
);

export default Skills;
