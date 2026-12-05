import { profile } from "../../data";
import { cn } from "../../utils/cn";
import { scrollToId } from "../../utils/scroll";

/** The hero's "tf" monogram + name. `light` renders it white for orange backgrounds. */
const Logo = ({ light = false, className }) => (
  <button
    onClick={() => scrollToId("home")}
    aria-label="Back to top"
    className={cn("group flex items-center gap-3", className)}
  >
    <span
      className={cn(
        "font-serif text-[3rem] italic leading-none tracking-[-0.1em] transition-transform duration-500 group-hover:-rotate-6",
        light ? "text-white" : "text-ember"
      )}
    >
      tf
    </span>
    <span className="text-left leading-tight">
      <span className={cn("block text-lg font-semibold", light ? "text-white" : "text-ink")}>{profile.fullName}</span>
      <span
        className={cn(
          "block text-[10px] font-medium uppercase tracking-[0.14em] sm:text-[11px]",
          light ? "text-white/80" : "text-ink-muted"
        )}
      >
        {profile.role}
      </span>
    </span>
  </button>
);

export default Logo;
