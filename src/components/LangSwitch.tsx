"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LANGS } from "@/data/profile";
import { useI18n } from "./i18n";

/** Seletor de idioma fixo no topo, em vidro. */
export default function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <motion.div
      role="group"
      aria-label={t.meta.langLabel}
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="glass !bg-[#0d1130]/90 fixed right-4 top-4 z-50 flex rounded-full p-1 sm:right-8 sm:top-6"
    >
      {LANGS.map((l) => {
        const on = l.code === lang;
        return (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={on}
            aria-label={l.name}
            title={l.name}
            lang={l.code}
            className={
              "relative min-h-9 min-w-11 rounded-full px-2.5 text-sm font-medium transition-colors " +
              (on ? "text-ink" : "text-fg/70 hover:text-fg")
            }
          >
            {on && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded-full bg-fg"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{l.label}</span>
          </button>
        );
      })}
    </motion.div>
  );
}
