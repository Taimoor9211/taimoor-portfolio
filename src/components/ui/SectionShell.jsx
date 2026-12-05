import { cn } from "../../utils/cn";

/**
 * Wraps a section in the hero's card style: a rounded card sitting on the bright-orange page,
 * with the same outer spacing as the hero and About.
 *  - tone="light":  the hero's white panel colour
 *  - tone="orange": the hero's orange gradient, dotted texture and warm glow
 *  flush: no vertical padding (for split layouts whose panels run edge to edge)
 */
const SectionShell = ({ id, tone = "light", flush = false, className, cardClassName, children }) => (
  <section id={id} className={cn("px-2.5 pb-2.5 sm:px-4 sm:pb-4 lg:px-5 lg:pb-5", className)}>
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[1.75rem] lg:rounded-[2rem]",
        !flush && "py-20 md:py-28",
        tone === "light" ? "bg-paper text-ink" : "text-white",
        cardClassName
      )}
    >
      {tone === "orange" && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-hero" />
          <div className="absolute inset-0 opacity-[0.16] bg-dots-white [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]" />
          <div className="absolute -bottom-[20%] right-[10%] h-[60%] w-[45%] rounded-full bg-[radial-gradient(circle,#FFB03A_0%,rgba(255,150,30,0.45)_40%,transparent_70%)] blur-2xl" />
        </div>
      )}
      {tone === "light" && (
        // faint orange dots fading in from the top-right corner
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(242,106,12,0.16)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_60%)]"
        />
      )}
      {children}
    </div>
  </section>
);

export default SectionShell;
