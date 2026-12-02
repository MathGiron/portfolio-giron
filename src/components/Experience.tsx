"use client";

import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { type Job } from "@/data/profile";
import { useI18n } from "./i18n";

function Dot() {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { margin: "0px 0px -45% 0px" });
  return (
    <span ref={ref} className="absolute left-0 top-8 flex h-4 w-4 -translate-x-1/2 items-center justify-center">
      <motion.span
        className="h-3 w-3 rounded-full border border-white/30"
        animate={{
          backgroundColor: seen ? "#eef0ff" : "rgba(10,13,36,1)",
          boxShadow: seen ? "0 0 0 6px rgba(185,167,255,.18), 0 0 24px rgba(143,211,255,.6)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.5 }}
      />
    </span>
  );
}

function Item({ job, techLabel }: { job: Job; techLabel: string }) {
  return (
    <li className="relative pl-8 sm:pl-12">
      <Dot />
      <article className={"rounded-[28px] p-6 sm:p-8 " + (job.highlights.length ? "glass" : "glass-thin")}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="font-display text-2xl font-semibold tracking-tight [text-wrap:balance] sm:text-[1.75rem]">
            {job.role.replace("front-end", "front\u2011end")}
          </h3>
          <p className="text-sm text-muted tabular-nums">
            <time>{job.start}</time> – <time>{job.end}</time>
          </p>
        </div>
        <p className="mt-0.5 text-fg/90">{job.company}</p>
        <p className="mt-4 max-w-[62ch] text-fg/75">{job.summary}</p>
        {job.highlights.length > 0 && (
        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {job.highlights.map((h) => (
            <li key={h} className="rounded-2xl bg-white/[0.035] px-4 py-3.5 text-[0.95rem] leading-snug text-fg/85">
              {h}
            </li>
          ))}
        </ul>
        )}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={techLabel}>
          {job.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-sm text-muted">
              {t}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export default function Experience() {
  const { t } = useI18n();
  const e = t.experience;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experiencia" className="section mx-auto max-w-5xl px-5 sm:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="h2">{e.title}</h2>
        <p className="text-muted">{e.order}</p>
      </div>

      <ol ref={ref} className="relative mt-14 space-y-8">
        {/* trilho + preenchimento ligado ao scroll */}
        <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-ice via-lilac to-peach"
        />
        {e.jobs.map((job) => (
          <Item key={job.company} job={job} techLabel={e.techLabel} />
        ))}
      </ol>
    </section>
  );
}
