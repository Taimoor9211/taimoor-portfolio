import Reveal from "./Reveal";
import { cn } from "../../utils/cn";

/**
 * Section header in the hero's style:
 * "● EYEBROW ——" line + big condensed uppercase title with an outlined highlight word.
 * tone="light" for the white cards, tone="dark" (or "orange") for the orange cards.
 */
const SectionHeading = ({ eyebrow, title, highlight, description, align = "split", tone = "light" }) => {
  const centered = align === "center";
  const onOrange = tone === "dark" || tone === "orange";

  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 md:mb-16",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between md:gap-12"
      )}
    >
      <div>
        <Reveal>
          <p
            className={cn(
              "flex items-center gap-4 text-sm font-medium uppercase tracking-[0.14em] sm:text-base",
              centered && "justify-center",
              onOrange ? "text-white/90" : "text-ember-dark"
            )}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className={cn(
                  "absolute inline-flex h-full w-full animate-ping rounded-full",
                  onOrange ? "bg-white/70" : "bg-ember/50"
                )}
              />
              <span className={cn("relative h-2.5 w-2.5 rounded-full", onOrange ? "bg-white" : "bg-ember")} />
            </span>
            {eyebrow}
            <span className={cn("h-px w-12 sm:w-20", onOrange ? "bg-white/50" : "bg-ember/40")} />
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            className={cn(
              "mt-4 font-display text-[clamp(3rem,9vw,7rem)] uppercase leading-[0.92]",
              onOrange ? "text-white" : "text-ink"
            )}
          >
            {title}{" "}
            {highlight && (
              <span
                className={cn(
                  "text-transparent",
                  onOrange ? "[-webkit-text-stroke:2px_#fff]" : "[-webkit-text-stroke:2px_#F26A0C]"
                )}
              >
                {highlight}
              </span>
            )}
          </h2>
        </Reveal>
      </div>

      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "max-w-md text-base leading-relaxed md:text-lg",
              onOrange ? "text-white/85" : "text-ink-muted",
              !centered && "md:pb-3 md:text-right"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeading;
