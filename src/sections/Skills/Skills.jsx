import { Reveal, SectionHeading, SectionShell } from "../../components/ui";
import ToolkitSlider from "./ToolkitSlider";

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
    </div>

    {/* one glass card per tool, sliding on its own */}
    <Reveal className="px-5 sm:px-8 lg:px-10">
      <ToolkitSlider />
    </Reveal>

  </SectionShell>
);

export default Skills;
