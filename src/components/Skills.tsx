"use client";

import { useI18n } from "./i18n";

export default function Skills() {
  const { t } = useI18n();
  const [main, ...rest] = t.skills.groups;
  return (
    <section id="skills" className="section mx-auto max-w-6xl px-5 sm:px-10">
      <h2 className="h2">{t.skills.title}</h2>
      <p className="mt-4 max-w-[52ch] text-muted">
        {t.skills.intro}
      </p>

      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="glass rounded-[32px] p-7 sm:p-10">
          <h3 className="text-muted">{main.group}</h3>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {main.items.map((s) => (
              <li
                key={s}
                className="font-display text-[clamp(1.9rem,4.2vw,3rem)] font-semibold leading-tight tracking-[-0.03em] [font-variation-settings:'wdth'_85]"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {rest.map((g) => (
            <div key={g.group} className="glass-thin rounded-[24px] p-6">
              <h3 className="text-muted">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[0.95rem]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
