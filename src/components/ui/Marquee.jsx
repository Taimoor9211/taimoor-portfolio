import { cn } from "../../utils/cn";

/** Infinite horizontal ticker. Content is duplicated so the loop is seamless. */
const Marquee = ({ children, className, reverse = false }) => (
  <div className={cn("group flex overflow-hidden mask-fade-x", className)}>
    {[0, 1].map((i) => (
      <div
        key={i}
        aria-hidden={i === 1}
        className={cn(
          "flex shrink-0 animate-marquee items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {children}
      </div>
    ))}
  </div>
);

export default Marquee;
