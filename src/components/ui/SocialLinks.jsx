import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

const SocialLinks = ({ items, className, size = "md" }) => {
  const box = size === "sm" ? "h-9 w-9" : "h-11 w-11";

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {items.map(({ name, icon: Icon, url }) => (
        <li key={name}>
          <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className={cn(
              "grid place-items-center rounded-full border border-line bg-surface text-ink-soft transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white",
              box
            )}
          >
            <Icon className="h-4 w-4" />
          </motion.a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
