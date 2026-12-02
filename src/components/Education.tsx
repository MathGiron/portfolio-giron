"use client";

import { useI18n } from "./i18n";

export default function Education() {
  const { t } = useI18n();
  const education = t.education;
  const total = education.certs.reduce((s, c) => s + c.hours, 0);
  return (
    <section id="formacao" className="section mx-auto max-w-6xl px-5 sm:px-10">
      <h2 className="h2">{education.title}</h2>

      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="grid grid-cols-1 gap-4">
          <div className="glass flex flex-col justify-between gap-8 rounded-[32px] p-7 sm:p-10">
            <p className="text-muted">{education.degreeLabel}</p>
            <div>
              <h3 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                {education.degree.title}
              </h3>
              <p className="mt-2 text-fg/75">{education.degree.detail}</p>
            </div>
          </div>
          <div className="glass-thin rounded-[28px] p-6 sm:px-8">
            <p className="text-muted">{education.languagesLabel}</p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {education.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-display text-xl font-semibold tracking-tight">{l.name}</span>{" "}
                  <span className="text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glass-thin self-start rounded-[32px] p-3">
          <div className="flex items-baseline justify-between px-4 pb-2 pt-3">
            <p className="text-muted">{education.coursesLabel}</p>
            <p className="text-sm text-muted tabular-nums">{education.total(total)}</p>
          </div>
          <ul>
            {education.certs.map((c) => (
              <li
                key={c.title}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 rounded-2xl px-4 py-4 transition-colors hover:bg-white/[0.04]"
              >
                <div>
                  <p className="font-display text-xl font-semibold tracking-tight">{c.title}</p>
                  <p className="text-sm text-muted">{c.org}</p>
                </div>
                <p className="text-right text-sm text-fg/75 tabular-nums">
                  {c.hours}h <span className="text-muted">{education.in} {c.year}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
