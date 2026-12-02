"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Fundo fixo: três manchas de luz que dão algo para o vidro refratar. */
export default function Aurora() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const drift = (d: number) =>
    reduce
      ? undefined
      : {
          x: ["0%", "6%", "-4%", "0%"],
          scale: [1, 1.08, 0.96, 1],
          transition: { duration: d, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        animate={drift(26)}
        className="absolute -left-[10%] -top-[15%] h-[70vmax] w-[70vmax] rounded-full opacity-[0.55] blur-[120px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#5b7cff_0%,#8fd3ff33_45%,transparent_70%)]" />
      </motion.div>
      <motion.div
        style={{ y: y2 }}
        animate={drift(32)}
        className="absolute -right-[15%] top-[10%] h-[60vmax] w-[60vmax] rounded-full opacity-50 blur-[120px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#b9a7ff_0%,#7d5cff33_45%,transparent_70%)]" />
      </motion.div>
      <motion.div
        animate={drift(38)}
        className="absolute bottom-[-25%] left-[20%] h-[55vmax] w-[55vmax] rounded-full opacity-[0.32] blur-[130px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#ffc9a8_0%,#ff9fb033_45%,transparent_70%)]" />
      </motion.div>
      {/* vinheta para manter contraste do texto */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0d24_95%)]" />
    </div>
  );
}
