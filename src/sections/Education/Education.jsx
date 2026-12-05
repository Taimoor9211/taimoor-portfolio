import { education } from "../../data";
import { SectionHeading, SectionShell } from "../../components/ui";
import EducationCard from "./EducationCard";

const Education = () => (
  <SectionShell id="education" tone="light">
    <div className="container">
      <SectionHeading
        eyebrow="Education"
        title="Academic"
        highlight="journey"
        description="A Computer Science degree that grounds everything I build — algorithms, databases and software engineering."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((item, i) => (
          <EducationCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  </SectionShell>
);

export default Education;
