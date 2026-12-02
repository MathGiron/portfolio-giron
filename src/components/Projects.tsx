"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/profile";
import { useI18n } from "./i18n";

function ExtIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 opacity-70">
      <path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Links({ p, external }: { p: Project; external: string }) {
  if (!p.links.length) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {p.links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${l.label} (${external})`}
            className="glass-thin inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm transition-colors hover:bg-white/10"
          >
            {l.label}
            <ExtIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-sm text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Mostrador de potência: o ponteiro sobe quando o card entra na tela. */
function Gauge({ label }: { label: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const R = 80;
  const arc = `M ${100 - R} 100 A ${R} ${R} 0 0 1 ${100 + R} 100`;
  // ângulo em graus: 180 = esquerda, 0 = direita
  const deg = useSpring(180, { stiffness: 55, damping: 14 });
  useEffect(() => {
    if (on) deg.set(180 - 180 * 0.72);
  }, [on, deg]);
  const NL = R - 30;
  const x2 = useTransform(deg, (d) => 100 + NL * Math.cos((d * Math.PI) / 180));
  const y2 = useTransform(deg, (d) => 100 - NL * Math.sin((d * Math.PI) / 180));
  return (
    <figure className="flex flex-col items-center">
      <svg ref={ref} viewBox="0 0 200 116" className="w-full max-w-[260px]" aria-hidden>
        <defs>
          <linearGradient id="g-arc" x1="0" x2="1">
            <stop offset="0" stopColor="#8fd3ff" />
            <stop offset=".55" stopColor="#b9a7ff" />
            <stop offset="1" stopColor="#ffc9a8" />
          </linearGradient>
        </defs>
        <path d={arc} fill="none" stroke="rgb(255 255 255 / .09)" strokeWidth="14" strokeLinecap="round" />
        <motion.path
          d={arc}
          fill="none"
          stroke="url(#g-arc)"
          strokeWidth="14"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: on ? 0.72 : 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI - (Math.PI * i) / 10;
          const r1 = R - 18, r2 = R - (i % 5 === 0 ? 28 : 23);
          return (
            <line
              key={i}
              x1={100 + r1 * Math.cos(a)}
              y1={100 - r1 * Math.sin(a)}
              x2={100 + r2 * Math.cos(a)}
              y2={100 - r2 * Math.sin(a)}
              stroke="rgb(255 255 255 / .28)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          );
        })}
        <motion.line x1={100} y1={100} x2={x2} y2={y2} stroke="#eef0ff" strokeWidth={3} strokeLinecap="round" />
        <circle cx="100" cy="100" r="7" fill="#eef0ff" />
      </svg>
      <figcaption className="mt-1 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

export default function Projects() {
  const { t } = useI18n();
  const p = t.projects;
  const f = p.featured;

  return (
    <section id="projetos" className="section mx-auto max-w-6xl px-5 sm:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="h2">{p.title}</h2>
        <p className="text-muted">{p.intro}</p>
      </div>

      <article className="glass mt-12 grid grid-cols-1 items-center gap-10 rounded-[36px] p-7 sm:p-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          {f.status && (
            <p className="flex w-fit items-center gap-2 rounded-full bg-emerald-300/10 px-3 py-1 text-sm text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {f.status}
            </p>
          )}
          <h3 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] [font-variation-settings:'wdth'_88]">
            {f.name}
          </h3>
          <p className="mt-4 max-w-[58ch] text-lg text-fg/80">{f.text}</p>
          <Tags tags={f.tags} />
          <Links p={f} external={t.meta.external} />
        </div>
        <div className="rounded-[28px] bg-white/[0.035] px-6 py-8">
          <Gauge label={p.gauge} />
        </div>
      </article>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {p.others.map((o) => (
          <article key={o.name} className="glass-thin flex flex-col rounded-[28px] p-6 sm:p-7">
            <h3 className="font-display text-2xl font-semibold tracking-tight">{o.name}</h3>
            <p className="mt-2 text-fg/75">{o.text}</p>
            <div className="mt-auto">
              <Tags tags={o.tags} />
              <Links p={o} external={t.meta.external} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
