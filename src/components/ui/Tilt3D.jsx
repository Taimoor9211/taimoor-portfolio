import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "../../utils/cn";

/**
 * Interactive card: lifts gently on hover and shows a soft spotlight that
 * follows the cursor. (No tilting — kept calm and premium.)
 * Name kept as Tilt3D so existing imports keep working.
 */
// eslint-disable-next-line no-unused-vars
const Tilt3D = ({ children, className, max, glare = true, as = "div", ...props }) => {
  const Component = motion[as] ?? motion.div;
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(242,106,12,0.10), transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <Component
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={cn("relative", className)}
      {...props}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 [.group:hover_&]:opacity-100"
        />
      )}
    </Component>
  );
};

export default Tilt3D;
