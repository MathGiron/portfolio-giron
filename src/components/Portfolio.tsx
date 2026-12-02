"use client";

import { MotionConfig } from "framer-motion";
import About from "./About";
import Aurora from "./Aurora";
import Contact from "./Contact";
import Dock from "./Dock";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import { I18nProvider, useI18n } from "./i18n";
import LangSwitch from "./LangSwitch";
import Skills from "./Skills";

function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#sobre"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-ink"
    >
      {t.meta.skip}
    </a>
  );
}

export default function Portfolio() {
  return (
    <I18nProvider>
    <MotionConfig reducedMotion="user">
      <Aurora />
      <SkipLink />
      <LangSwitch />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Dock />
    </MotionConfig>
    </I18nProvider>
  );
}
