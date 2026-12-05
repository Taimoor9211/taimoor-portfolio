import { cn } from "../../utils/cn";

/** Clean inline list of technologies — "React · Node.js · MongoDB" — instead of pill badges. */
const TechList = ({ items, className }) => (
  <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold text-accent", className)}>
    {items.map((item, i) => (
      <span key={item} className="flex items-center gap-2">
        {i > 0 && <span className="h-1 w-1 rounded-full bg-accent-light" aria-hidden />}
        {item}
      </span>
    ))}
  </p>
);

export default TechList;
