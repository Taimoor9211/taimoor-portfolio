import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { ArrowUpRight, Loader2, MapPin, MessageSquare, Send } from "lucide-react";
import { profile, socials } from "../../data";
import { emailConfig } from "../../config/emailjs";
import { Button, Reveal, SectionHeading, SectionShell, SocialLinks } from "../../components/ui";
import Field from "./Field";

const Contact = () => {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const f = form.current;
    setSending(true);

    try {
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          name: f.user_name.value,
          email: f.user_email.value,
          subject: f.subject.value,
          message: f.message.value,
          time: new Date().toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" }),
        },
        emailConfig.publicKey
      );
      f.reset();
      toast.success("Message sent! I'll get back to you soon.");
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <SectionShell id="contact" tone="orange" flush>
      {/* hero layout: info on the orange (left), form on the white panel (right) */}
      <div className="grid lg:grid-cols-[51.4%_48.6%]">
        {/* ---------- info ---------- */}
        <div className="flex flex-col px-5 pb-12 pt-20 sm:px-10 md:pt-24 lg:px-14 lg:pb-16">
          <SectionHeading
            tone="dark"
            eyebrow="Contact"
            title="Let's work"
            highlight="together"
          />
          <Reveal className="-mt-4 md:-mt-8">
            <p className="max-w-md text-lg leading-relaxed text-white/90">
              Open to full‑time full‑stack roles, freelance MERN projects and long‑term collaborations. Tell me about
              your idea and let&apos;s build it.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-4 text-[15px]">
              <li className="flex items-center gap-4 text-white/90">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 backdrop-blur">
                  <MapPin className="h-5 w-5" />
                </span>
                {profile.location}
              </li>
              <li>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 text-white/90 transition-colors hover:text-white"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-ember">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  View my resume
                </a>
              </li>
              <li className="flex items-center gap-4 text-white/90">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 backdrop-blur">
                  <MessageSquare className="h-5 w-5" />
                </span>
                Usually replies within a day
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 lg:mt-auto lg:pt-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Find me on</p>
            <SocialLinks
              items={socials}
              className="flex-wrap [&_a]:border-white/30 [&_a]:bg-white/10 [&_a]:text-white [&_a:hover]:!border-white [&_a:hover]:!bg-white [&_a:hover]:!text-ember"
            />
          </Reveal>
        </div>

        {/* ---------- form on the white panel ---------- */}
        <div className="rounded-t-[1.75rem] bg-paper px-5 py-10 sm:px-10 sm:py-12 lg:rounded-l-[2rem] lg:rounded-tr-none lg:px-[clamp(2rem,4vw,4.5rem)] lg:py-20">
          <Reveal>
            <p className="font-display text-[clamp(2.2rem,4vw,3.4rem)] uppercase leading-none text-ink">
              Send a <span className="text-transparent [-webkit-text-stroke:1.5px_#F26A0C]">message</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.form ref={form} onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="user_name" placeholder="John Doe" required autoComplete="name" />
                <Field
                  label="Email address"
                  name="user_email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  autoComplete="email"
                />
              </div>
              <Field label="Subject" name="subject" placeholder="Project inquiry" required />
              <Field
                label="Message"
                name="message"
                as="textarea"
                rows={5}
                placeholder="Tell me a little about your project..."
                required
                style={{ resize: "vertical" }}
              />
              <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto" disabled={sending}>
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send message <Send className="h-4 w-4" />
                  </>
                )}
              </Button>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
};

export default Contact;
