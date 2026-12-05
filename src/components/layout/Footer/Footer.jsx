import { motion } from "framer-motion";
import { EASE } from "../../../constants/motion";
import FooterBackdrop from "./FooterBackdrop";
import FooterCta from "./FooterCta";
import FooterLinks from "./FooterLinks";
import FooterMarquee from "./FooterMarquee";
import FooterSignature from "./FooterSignature";

const Footer = () => (
  <footer className="space-y-2.5 px-2.5 pb-2.5 sm:space-y-4 sm:px-4 sm:pb-4 lg:space-y-5 lg:px-5 lg:pb-5">
    <FooterMarquee />

    {/* main card in the hero's split: orange call-to-action on the left, white panel on the right */}
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="relative isolate overflow-hidden rounded-[1.75rem] lg:rounded-[2rem]"
    >
      <FooterBackdrop glowClass="-bottom-1/4 left-[20%] h-[80%] w-[40%]" />

      {/* white panel slides in from the right, like the hero's */}
      <motion.div
        aria-hidden
        variants={{ hidden: { x: "100%" }, show: { x: 0 } }}
        transition={{ duration: 1.1, ease: EASE }}
        className="absolute inset-y-0 right-0 -z-10 hidden w-[48.6%] rounded-l-[2rem] bg-paper lg:block"
      />

      <div className="grid lg:grid-cols-[51.4%_48.6%]">
        <FooterCta />
        <FooterLinks />
      </div>
    </motion.div>

    <FooterSignature />
  </footer>
);

export default Footer;
