"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "./i18n";

const LINKS = [
  { id: "inicio", hideMobile: true },
  { id: "sobre" },
  { id: "projetos" },
  { id: "experiencia" },
  { id: "skills", hideMobile: true },
  { id: "formacao", hideMobile: true },
  { id: "contato" },
] as const;

/** Dock flutuante: mostra onde você está e leva a qualquer seção. */
export default function Dock() {
  const [active, setActive] = useState("inicio");
  const reduce = useReducedMotion();
  const { t } = useI18n();

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Seções"
      initial={reduce ? false : { y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.3, type: "spring", stiffness: 120, damping: 18 }}
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6"
    >
      <ul className="glass flex items-center !bg-[#0d1130]/90 gap-0.5 rounded-full p-1.5 text-[0.8rem] sm:text-sm">
        {LINKS.map((l) => {
          const on = active === l.id;
          return (
            <li key={l.id} className={"hideMobile" in l ? "hidden sm:block" : ""}>
              <a
                href={`#${l.id}`}
                aria-current={on ? "true" : undefined}
                className={
                  "relative block whitespace-nowrap rounded-full px-3 py-2 transition-colors sm:px-4 " +
                  (on ? "text-ink" : "text-fg/70 hover:text-fg")
                }
              >
                {on && (
                  <motion.span
                    layoutId="dock-pill"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t.nav[l.id]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
