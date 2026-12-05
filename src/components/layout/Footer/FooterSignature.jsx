import { motion } from "framer-motion";
import { profile } from "../../../data";
import { EASE } from "../../../constants/motion";
import { cn } from "../../../utils/cn";
import FooterBackdrop from "./FooterBackdrop";

const NAME = profile.firstName.toUpperCase().split("");

/** Giant first name rising letter by letter, with the copyright line underneath. */
const FooterSignature = () => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    className="relative isolate overflow-hidden rounded-[1.75rem] px-5 pb-6 pt-8 text-white sm:px-10 lg:rounded-[2rem] lg:px-14 lg:pt-10"
  >
    <FooterBackdrop glowClass="-bottom-1/2 right-[15%] h-[120%] w-[45%]" />

    <h3
      aria-label={profile.firstName}
      className="flex justify-between font-display text-[clamp(5rem,24vw,22rem)] uppercase leading-[0.8]"
    >
      {NAME.map((ch, i) => (
        <span key={i} className="block overflow-hidden" aria-hidden>
          <motion.span
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 1, delay: i * 0.07, ease: EASE }}
            whileHover={{ y: -12 }}
            className={cn(
              "block cursor-default",
              i % 2 === 1 ? "text-transparent [-webkit-text-stroke:2px_#fff]" : "text-white"
            )}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </h3>

    <motion.div
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/30 pt-5 text-sm text-white/85 sm:flex-row sm:items-center"
    >
      <p>
        © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
      </p>
      <p className="flex items-center gap-2">
        Designed &amp; built with
        <motion.span
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white"
        >
          ♥
        </motion.span>
        in {profile.location}
      </p>
    </motion.div>
  </motion.div>
);

export default FooterSignature;
