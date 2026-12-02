"use client";

import { profile } from "@/data/profile";
import { useI18n } from "./i18n";

export default function About() {
  const { t } = useI18n();
  const a = t.about;
  return (
    <section id="sobre" className="section mx-auto grid grid-cols-1 max-w-6xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <h2 className="h2">{a.title}</h2>
        <div className="mt-8 space-y-5 text-lg text-fg/80">
          {a.paragraphs.map((p) => (
            <p key={p} className="max-w-[60ch]">
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className="glass self-start rounded-[32px] p-2">
        {profile.photo && (
          <div className="relative overflow-hidden rounded-[26px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photo}
              alt={a.photoAlt}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3.4] w-full object-cover object-[50%_30%] saturate-[.85]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(10_13_36/.55)),linear-gradient(120deg,rgb(143_211_255/.12),transparent_40%,rgb(185_167_255/.14))] mix-blend-normal"
            />
          </div>
        )}
        {a.principles.map((p, i) => (
          <div
            key={p.title}
            className={"rounded-[24px] px-6 py-6 " + (i > 0 || profile.photo ? "border-t border-white/[0.07]" : "")}
          >
            <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-1.5 text-muted">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
