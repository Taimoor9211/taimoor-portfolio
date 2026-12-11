import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { stackLayers } from "../../data";
import { Reveal, SectionHeading, SectionShell } from "../../components/ui";
import { cn } from "../../utils/cn";
import IsoStack from "./IsoStack";
import ProcessTimeline from "./ProcessTimeline";

const Stack = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // cycle through the layers while in view
  useEffect(() => {
    if (!inView || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % stackLayers.length), 2400);
    return () => clearInterval(t);
  }, [inView, paused]);

  return (
    <SectionShell id="stack" tone="light">
      <div className="container">
        <SectionHeading
          eyebrow="How I build"
          title="Full‑stack"
          highlight="architecture"
          description="Every product I ship is built in layers — each one designed, tested and connected end‑to‑end."
        />

        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
        >
          <IsoStack active={active} setActive={setActive} inView={inView} />

          <ol className="space-y-3">
            {stackLayers.map((layer, i) => (
              <Reveal key={layer.name} delay={i * 0.08}>
                <li>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={cn(
                      "group flex w-full items-center gap-5 rounded-2xl border p-5 text-left transition-all duration-500",
                      active === i
                        ? "border-ember bg-[linear-gradient(135deg,#D4470C,#FF8A14)] text-white shadow-lift"
                        : "border-line bg-surface text-ink hover:border-accent/50"
                    )}
                  >
                    <span
                      className={cn(
                        "font-display text-4xl leading-none transition-colors duration-500",
                        active === i ? "text-white/60" : "text-ember/25"
                      )}
                    >
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block text-lg font-bold tracking-tight">{layer.name}</span>
                      <span
                        className={cn(
                          "mt-0.5 block text-sm transition-colors duration-500",
                          active === i ? "text-white/80" : "text-ink-muted"
                        )}
                      >
                        {layer.detail}
                      </span>
                    </span>
                  </button>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <ProcessTimeline />
      </div>
    </SectionShell>
  );
};

export default Stack;
