import { motion } from "framer-motion";
import { stackLayers } from "../../data";

// Top layer → bottom layer: the hero's white panel down to its deepest orange
const layerStyles = [
  { bg: "#FFFFFF", text: "#1F1A17", border: "#FFD7A8" },
  { bg: "#FFB03A", text: "#1F1A17", border: "#FFFFFF" },
  { bg: "#F26A0C", text: "#FFFFFF", border: "#FFB03A" },
  { bg: "#A8320A", text: "#FFFFFF", border: "#D4470C" },
];

const GAP = 64; // distance between layers once the stack "explodes"

/** Isometric, exploded 3D stack: Frontend / API / Database / Cloud. */
const IsoStack = ({ active, setActive, inView }) => {
  const n = stackLayers.length;

  return (
    <div className="relative mx-auto grid h-[360px] w-full max-w-[520px] place-items-center [perspective:1600px] max-sm:scale-[0.78] max-[360px]:scale-[0.64] sm:h-[520px]">
      {/* ground shadow */}
      <div className="absolute bottom-6 left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-[50%] bg-ember-deep/30 blur-2xl" />

      <motion.div
        animate={{ rotate: [-40, -32, -40] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ rotateX: 58, transformStyle: "preserve-3d" }}
        className="relative mt-24 h-[220px] w-[220px] sm:h-[270px] sm:w-[270px]"
      >
        {stackLayers.map((layer, i) => {
          const level = n - 1 - i; // Frontend sits on top
          const s = layerStyles[i];
          const isActive = active === i;
          return (
            <motion.button
              key={layer.name}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              initial={{ z: 0, opacity: 0 }}
              animate={inView ? { z: level * GAP + (isActive ? 26 : 0), opacity: 1 } : { z: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 110, damping: 16, delay: inView ? (n - level) * 0.1 : 0 }}
              style={{
                background: s.bg,
                color: s.text,
                borderColor: s.border,
                transformStyle: "preserve-3d",
                boxShadow: isActive
                  ? "0 0 0 3px #FFB03A, 0 30px 60px -10px rgba(120,35,0,0.55)"
                  : "0 24px 40px -18px rgba(120,35,0,0.5)",
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-[28px] border-2 p-5 text-left outline-none transition-shadow duration-300"
              aria-label={`${layer.name}: ${layer.detail}`}
            >
              <div className="flex gap-2">
                {layer.logos.map((logo) => (
                  <span key={logo} className="grid h-11 w-11 place-items-center rounded-xl bg-white shadow-soft">
                    <img src={logo} alt="" className="h-6 w-6 object-contain" />
                  </span>
                ))}
              </div>
              <span className="font-display text-3xl uppercase leading-none sm:text-4xl">{layer.name}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
};

export default IsoStack;
