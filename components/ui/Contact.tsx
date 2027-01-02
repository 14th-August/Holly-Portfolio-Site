"use client";

import { motion, Variants } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";
import Logo from "@/components/web/Logo";
import { contact, navLinks, site } from "@/utils/site";

/* NEEDS REFACTOR: unchanged in design since the Iris site (only the logo and
   colours are new). Needs the new fonts and the pink swipe on its links.

   Contact details, shown on the /contact page only. The landing page ends with
   Footer.tsx instead. */

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const rowVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};
function ContactRow({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="flex items-start gap-3 text-soft"
    >
      <span className="mt-px flex-shrink-0 text-foreground">{icon}</span>
      <span className="text-[13px] leading-relaxed tracking-[0.1em]">
        {children}
      </span>
    </motion.div>
  );
}
function AnimatedLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group relative inline-block"
    >
      {children}
      <span className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-foreground transition-transform duration-300 group-hover:scale-x-98 group-active:scale-x-100" />
    </a>
  );
}

const hasDetails =
  contact.addressLines.length > 0 || !!contact.email || !!contact.instagramUrl;

export default function Contact() {
  return (
    <section className="w-full">
      <motion.div
        className="mx-auto flex max-w-7xl flex-col px-6 pb-16 pt-12 sm:px-10 md:px-16 md:pb-20 md:pt-16 lg:px-24"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          variants={rowVariants}
          className="mx-auto grid w-full max-w-4xl grid-cols-1 items-center gap-y-10 py-12 md:grid-cols-[1fr_auto_1fr] md:gap-x-12"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center text-center md:items-end md:text-right"
          >
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
              <Logo />
            </h2>
            <span className="mt-5 text-sm uppercase tracking-[0.3em] text-soft md:-mr-[0.3em]">
              Contact
            </span>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mx-auto h-px w-24 origin-center bg-foreground md:mx-0 md:h-40 md:w-px"
          />

          <motion.div
            variants={rowVariants}
            className="flex flex-col items-center gap-7 md:items-start"
          >
            {!hasDetails && (
              <motion.p variants={itemVariants} className="text-sm text-soft">
                Booking details coming soon.
              </motion.p>
            )}

            {contact.addressLines.length > 0 && (
              <ContactRow icon={<MapPin size={18} strokeWidth={1.5} />}>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </ContactRow>
            )}

            {contact.email && (
              <ContactRow icon={<Mail size={18} strokeWidth={1.5} />}>
                <AnimatedLink href={`mailto:${contact.email}`}>
                  {contact.email}
                </AnimatedLink>
              </ContactRow>
            )}

            {contact.instagramUrl && (
              <ContactRow icon={<FaInstagram size={18} />}>
                <AnimatedLink href={contact.instagramUrl} external>
                  Follow on Instagram
                </AnimatedLink>
              </ContactRow>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          variants={rowVariants}
          className="flex flex-col items-center gap-2 pt-12 text-center"
        >
          <motion.nav
            variants={itemVariants}
            aria-label="Footer"
            className="mb-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-foreground"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:underline underline-offset-4">
                {link.label}
              </Link>
            ))}
          </motion.nav>

          <motion.span
            variants={itemVariants}
            className="text-[11px] tracking-[0.1em] text-faint"
          >
            {site.copyright}
          </motion.span>

          <motion.span
            variants={itemVariants}
            className="text-[11px] tracking-[0.1em] text-faint"
          >
            {site.editorNote}
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}