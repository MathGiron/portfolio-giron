"use client";

import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useCopy } from "./useCopy";
import { useI18n } from "./i18n";

export default function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const { copied, copy } = useCopy(profile.email);

  const links = [
    { label: c.email, href: `mailto:${profile.email}` },
    { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}` },
    profile.linkedin && { label: "LinkedIn", href: profile.linkedin },
    profile.github && { label: "GitHub", href: profile.github },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contato" className="section px-5 pb-40 sm:px-10">
      <div className="glass relative mx-auto max-w-6xl overflow-hidden rounded-[40px] px-6 py-14 sm:px-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lilac/25 blur-[90px]"
        />
        <h2 className="h2 max-w-[15ch]">{c.title}</h2>
        <p className="mt-5 max-w-[50ch] text-lg text-fg/75">
          {c.intro}
        </p>

        <button
          onClick={copy}
          className="group mt-12 block max-w-full text-left"
          aria-label={c.copyAria(profile.email)}
        >
          <span className="block break-all font-display text-[clamp(1.6rem,5.6vw,4.25rem)] font-semibold leading-none tracking-[-0.04em] [font-variation-settings:'wdth'_85] decoration-lilac/60 decoration-2 underline-offset-[0.18em] group-hover:underline">
            {profile.email}
          </span>
          <span className="mt-3 flex h-6 items-center text-muted" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "ok" : "idle"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className={copied ? "text-emerald-300" : ""}
              >
                {copied ? c.copied : c.copyHint}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>

        <ul className="mt-12 flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="glass-thin block rounded-full px-5 py-3 font-medium transition-colors hover:bg-white/10"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="flex items-center px-2 text-muted">{profile.phone}</li>
        </ul>
      </div>

      <footer className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-2 px-2 text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <p>{c.footer}</p>
      </footer>
    </section>
  );
}
