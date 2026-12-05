import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { process, stackLayers } from "../../data";
import { Reveal, SectionHeading, SectionShell, Tilt3D } from "../../components/ui";
import { cn } from "../../utils/cn";
import IsoStack from "./IsoStack";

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

        {/* Process */}
        <div className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} className="h-full">
              <Tilt3D max={8} className="card group h-full overflow-hidden p-7">
                <span className="block font-display text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_#F26A0C] [transform:translateZ(40px)]">
                  0{i + 1}
                </span>
                <h3 className="mt-6 font-display text-3xl uppercase text-ink [transform:translateZ(30px)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted [transform:translateZ(20px)]">{step.desc}</p>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-ember transition-all duration-500 group-hover:w-full" />
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
};

export default Stack;
