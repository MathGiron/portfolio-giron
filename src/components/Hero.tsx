"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useCopy } from "./useCopy";
import { useI18n } from "./i18n";

const LINES = profile.name.split(" "); // ["Matheus", "Giron"]
const INTRO_END = 1.1; // segundos até as letras assentarem

function NameLines({ colored = false, animate = false }: { colored?: boolean; animate?: boolean }) {
  let i = 0;
  return (
    <>
      {LINES.map((line) => (
        <span key={line} className="block whitespace-nowrap">
          {line.split("").map((ch) => {
            const idx = i++;
            return (
              <motion.span
                key={idx}
                className={
                  "inline-block " +
                  (colored
                    ? "bg-[linear-gradient(120deg,#8fd3ff_10%,#b9a7ff_50%,#ffc9a8_90%)] bg-clip-text text-transparent"
                    : "")
                }
                initial={animate ? { y: "0.6em", opacity: 0, filter: "blur(12px)" } : false}
                animate={animate ? { y: 0, opacity: 1, filter: "blur(0px)" } : undefined}
                transition={{ delay: 0.15 + idx * 0.045, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const nameRef = useRef<HTMLDivElement>(null);
  const following = useRef(false);
  const [radius, setRadius] = useState(120);
  const [lensOn, setLensOn] = useState(false);
  const { t, lang } = useI18n();
  const { copied, copy } = useCopy(profile.email);

  const rawX = useMotionValue(200);
  const rawY = useMotionValue(120);
  const x = useSpring(rawX, { stiffness: 140, damping: 22, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 140, damping: 22, mass: 0.7 });

  const clip = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`;
  const origin = useMotionTemplate`${x}px ${y}px`;
  const lensX = useTransform(x, (v) => v - radius);
  const lensY = useTransform(y, (v) => v - radius);

  useEffect(() => {
    const el = nameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      setRadius(Math.round(Math.max(64, Math.min(150, w * 0.13))));
    });
    ro.observe(el);
    const t = setTimeout(
      () => {
        // a lente nasce onde já está o alvo, sem atravessar a tela
        x.jump(rawX.get());
        y.jump(rawY.get());
        setLensOn(true);
      },
      reduce ? 0 : INTRO_END * 1000,
    );
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, [reduce, x, y, rawX, rawY]);

  // Sem mouse (ou mouse fora), a lente passeia sozinha pelo nome
  useAnimationFrame((t) => {
    if (following.current || !nameRef.current) return;
    const { width, height } = nameRef.current.getBoundingClientRect();
    const s = reduce ? 0.6 : t / 1000;
    rawX.set(width * (0.5 + 0.34 * Math.sin(s * 0.42)));
    rawY.set(height * (0.5 + 0.3 * Math.sin(s * 0.77 + 1.2)));
  });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !nameRef.current) return;
    following.current = true;
    const r = nameRef.current.getBoundingClientRect();
    rawX.set(e.clientX - r.left);
    rawY.set(e.clientY - r.top);
  };

  return (
    <section
      id="inicio"
      onPointerMove={onMove}
      onPointerLeave={() => (following.current = false)}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip px-5 pb-6 pt-6 sm:px-10 sm:pb-8 sm:pt-8"
    >
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="flex items-center justify-between gap-4"
      >
        <a
          href="#inicio"
          className="font-display text-lg font-semibold tracking-tight"
          aria-label="Matheus Giron, início"
        >
          mg<span className="text-lilac">.</span>
        </a>
      </motion.header>

      {/* Nome + lente */}
      <div className="my-10 flex flex-1 flex-col justify-center gap-7 sm:my-12">
        <h1 className="sr-only">
          {profile.fullName}, {t.hero.role}
        </h1>
        {profile.available && (
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass-thin flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-fg/85"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            {t.hero.available}
          </motion.p>
        )}
        <div
          ref={nameRef}
          aria-hidden
          className="relative w-fit max-w-full select-none font-display text-[clamp(3.25rem,min(calc((100vw-2.5rem)*0.29),30svh),26rem)] sm:text-[clamp(3.25rem,min(calc((100vw-5rem)*0.29),30svh),26rem)] [@media(min-width:640px)_and_(max-height:820px)]:text-[clamp(3.25rem,min(calc((100vw-5rem)*0.29),25svh),26rem)] font-bold leading-[0.84] tracking-[-0.055em] [font-variation-settings:'wdth'_80]"
        >
          <NameLines animate={!reduce} />

          <AnimatePresence>
            {lensOn && (
              <motion.div
                key="lens-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="pointer-events-none absolute inset-0"
              >
                {/* Camada colorida e ampliada, recortada pela lente */}
                <motion.div className="absolute inset-0" style={{ clipPath: clip, WebkitClipPath: clip }}>
                  {/* interior da lente: esconde o texto branco e cria profundidade */}
                  <div className="absolute -inset-[50%] bg-[#0d1130]/90" />
                  <motion.div
                    className="absolute inset-0"
                    style={{ transformOrigin: origin, scale: 1.14 }}
                  >
                    <NameLines colored />
                  </motion.div>
                </motion.div>

                {/* O vidro da lente */}
                <motion.div
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 160, damping: 16 }}
                  className="absolute left-0 top-0 rounded-full"
                  style={{
                    x: lensX,
                    y: lensY,
                    width: radius * 2,
                    height: radius * 2,
                    background:
                      "radial-gradient(circle at 30% 22%, rgb(255 255 255 / .22), transparent 42%), radial-gradient(circle at 72% 82%, rgb(143 211 255 / .14), transparent 52%)",
                    boxShadow:
                      "inset 0 0 0 1px rgb(255 255 255 / .22), inset 0 -18px 40px rgb(185 167 255 / .18), inset 0 10px 24px rgb(255 255 255 / .08), 0 30px 70px -20px rgb(3 5 20 / .65)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Faixa de vidro com papel, intro e ações */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: INTRO_END - 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass grid grid-cols-1 gap-6 rounded-[28px] p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-x-10 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_auto] xl:items-center"
      >
        <div>
          <p className="font-display text-[clamp(1.35rem,5vw,1.5rem)] font-semibold leading-tight tracking-tight [text-wrap:balance]">
            {t.hero.role.replace("front-end", "front\u2011end")}
          </p>
          <p className="text-muted">{t.hero.location}</p>
          <p className="text-muted">{t.hero.move}</p>
        </div>
        <p className="max-w-[56ch] text-fg/80">{t.hero.intro}</p>
        <div className="flex flex-wrap gap-3 md:col-span-2 xl:col-span-1">
          <a
            href={profile.cv[lang]}
            download
            className="flex-1 whitespace-nowrap rounded-full bg-fg px-5 py-3 text-center font-medium text-ink sm:flex-none transition-transform duration-300 ease-glass hover:-translate-y-0.5"
          >
            {t.hero.cv}
          </a>
          <button
            onClick={copy}
            className="glass-thin relative min-w-[9.5rem] flex-1 overflow-hidden whitespace-nowrap rounded-full px-5 py-3 font-medium sm:flex-none transition-colors hover:bg-white/10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "ok" : "copy"}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="block"
              >
                {copied ? t.hero.copied : t.hero.copy}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
