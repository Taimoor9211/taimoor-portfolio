import { useState } from "react";
import { allSkills } from "../../data";
import { Marquee, Reveal, SectionHeading, SectionShell } from "../../components/ui";
import CoreStack from "./CoreStack";
import SkillPanel from "./SkillPanel";
import SkillTabs from "./SkillTabs";

const Skills = () => {
  const [active, setActive] = useState(0);

  return (
    <SectionShell id="skills" tone="orange">
      <div className="container">
        <SectionHeading
          tone="dark"
          eyebrow="Skills"
          title="My tech"
          highlight="toolkit"
          description="Frontend, backend, databases, mobile and DevOps — the full stack I use to ship production apps."
        />

        {/* tabs + core stack on the left, the selected category's tools on the right */}
        <Reveal>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[300px_1fr] lg:gap-6 xl:grid-cols-[330px_1fr]">
            <div className="flex min-w-0 flex-col gap-5">
              <SkillTabs active={active} onChange={setActive} />
              <div className="hidden lg:block">
                <CoreStack />
              </div>
            </div>
            <SkillPanel active={active} />
            <div className="lg:hidden">
              <CoreStack />
            </div>
          </div>
        </Reveal>
      </div>

      {/* every tool, gently scrolling */}
      <Reveal className="mt-14">
        <Marquee>
          {allSkills.map((s) => (
            <span key={s.name} className="flex items-center gap-3 px-2">
              <img src={s.logo} alt="" className="h-7 w-7 rounded-md bg-white object-contain p-1" loading="lazy" />
              <span className="whitespace-nowrap font-display text-2xl uppercase text-white/90">{s.name}</span>
              <span className="ml-3 h-1.5 w-1.5 rounded-full bg-white/70" />
            </span>
          ))}
        </Marquee>
      </Reveal>
    </SectionShell>
  );
};

export default Skills;
