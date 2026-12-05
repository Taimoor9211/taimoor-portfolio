import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

// Pill buttons in the hero's style
const variants = {
  // dark pill, turns orange on hover (for white cards)
  primary: "bg-ink text-white shadow-soft hover:bg-ember",
  // orange pill (for white cards)
  accent: "bg-ember text-white shadow-button hover:bg-ember-dark",
  // thin orange outline (for white cards)
  outline: "border-2 border-ember/40 text-ember-dark hover:border-ember hover:bg-ember hover:text-white",
  ghost: "text-ink hover:text-ember",
  // white pill with a light sweep — the hero's "View my work" (for orange cards)
  dark: "bg-white text-neutral-900 shadow-button",
};

const sizes = {
  sm: "h-10 px-5 text-xs",
  md: "h-12 px-7 text-[13px]",
  lg: "h-14 px-8 text-sm sm:h-16 sm:px-9 sm:text-[15px]",
};

/** Renders an <a> when `href` is given, otherwise a <button>. */
const Button = ({ href, children, variant = "primary", size = "md", icon: Icon, className, external, ...props }) => {
  const Component = href ? motion.a : motion.button;
  const linkProps = href
    ? { href, ...(external && { target: "_blank", rel: "noopener noreferrer" }) }
    : {};

  return (
    <Component
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-semibold uppercase tracking-[0.1em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60",
        variants[variant],
        sizes[size],
        className
      )}
      {...linkProps}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative inline-flex items-center gap-3">
        {children}
        {Icon && (
          <Icon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </span>
    </Component>
  );
};

export default Button;
