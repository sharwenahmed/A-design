import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function SignatureToFullMenuTransition() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: cinematicProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end end"],
  });

  const darkness = useTransform(
    cinematicProgress,
    [0, 0.12, 0.28, 0.72, 0.9, 1],
    [0, 0.42, 1, 1, 0.68, 0]
  );

  const roomOpacity = useTransform(
    cinematicProgress,
    [0.12, 0.28, 0.58, 0.82, 1],
    [0, 0.18, 0.42, 0.26, 0]
  );

  const roomScale = useTransform(
    cinematicProgress,
    [0.12, 0.48, 0.82, 1],
    [0.88, 1, 1.08, 1.18]
  );

  const topCurtainY = useTransform(
    cinematicProgress,
    [0.04, 0.24, 0.64, 0.84, 1],
    ["-115%", "0%", "0%", "-42%", "-115%"]
  );

  const bottomCurtainY = useTransform(
    cinematicProgress,
    [0.04, 0.24, 0.64, 0.84, 1],
    ["115%", "0%", "0%", "42%", "115%"]
  );

  const markOpacity = useTransform(
    cinematicProgress,
    [0.2, 0.34, 0.66, 0.82],
    [0, 0.62, 0.62, 0]
  );

  const markScale = useTransform(
    cinematicProgress,
    [0.2, 0.48, 0.72, 0.9],
    [0.72, 0.96, 1.06, 1.34]
  );

  const markRotate = useTransform(cinematicProgress, [0.18, 0.82], [-2, 2]);

  const titleOpacity = useTransform(
    cinematicProgress,
    [0.34, 0.46, 0.72, 0.88],
    [0, 1, 1, 0]
  );

  const titleY = useTransform(
    cinematicProgress,
    [0.34, 0.5, 0.74, 0.9],
    [70, 0, 0, -70]
  );

  const titleScale = useTransform(
    cinematicProgress,
    [0.34, 0.5, 0.74, 0.9],
    [0.92, 1, 1, 1.08]
  );

  const titleClip = useTransform(
    cinematicProgress,
    [0.34, 0.5, 0.76, 0.9],
    [
      "inset(50% 0% 50% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 100% 0%)",
    ]
  );

  const sweepX = useTransform(cinematicProgress, [0.28, 0.82], ["-165%", "165%"]);

  const sweepOpacity = useTransform(
    cinematicProgress,
    [0.22, 0.38, 0.64, 0.84],
    [0, 0.95, 0.78, 0]
  );

  const apertureScaleX = useTransform(
    cinematicProgress,
    [0.48, 0.68, 0.86, 1],
    [0, 0.34, 0.82, 1.35]
  );

  const apertureOpacity = useTransform(
    cinematicProgress,
    [0.42, 0.62, 0.88, 1],
    [0, 0.9, 0.58, 0]
  );

  const progressScale = useTransform(cinematicProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Opening the full menu"
      className={`relative z-30 bg-[#050404] ${reduce ? "h-[70svh]" : "h-[185svh]"}`}
    >
      <div className={`top-0 overflow-hidden bg-[#050404] ${reduce ? "relative h-full" : "sticky h-[100svh]"}`}>
        
        <motion.div
          style={reduce ? undefined : { opacity: darkness }}
          className="absolute inset-0 z-10 bg-black"
        />

        <motion.div
          style={
            reduce
              ? {
                  backgroundImage: "url('/images/MaisonNoir/branding/hero.webp')",
                }
              : {
                  opacity: roomOpacity,
                  scale: roomScale,
                  backgroundImage: "url('/images/MaisonNoir/branding/hero.webp')",
                }
          }
          className="absolute inset-0 z-[11] bg-cover bg-center"
        />

        <div className="absolute inset-0 z-[12] bg-[radial-gradient(circle_at_50%_44%,transparent,rgba(0,0,0,0.96)_64%)]" />
        <div className="absolute inset-0 z-[13] bg-[linear-gradient(90deg,rgba(0,0,0,0.94),transparent_42%,rgba(0,0,0,0.94))]" />
        <div className="absolute inset-0 z-[14] shadow-[inset_0_0_180px_rgba(0,0,0,1)]" />

        <div className="pointer-events-none absolute inset-0 z-[15] opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />

        <motion.div
          style={reduce ? undefined : { y: topCurtainY }}
          className="absolute left-0 right-0 top-0 z-20 h-[56%] bg-[linear-gradient(180deg,#000000,rgba(3,3,3,1),rgba(8,6,5,0.98))]"
        />

        <motion.div
          style={reduce ? undefined : { y: bottomCurtainY }}
          className="absolute bottom-0 left-0 right-0 z-20 h-[56%] bg-[linear-gradient(0deg,#000000,rgba(3,3,3,1),rgba(8,6,5,0.98))]"
        />

        <motion.div
          style={reduce ? undefined : { scaleX: apertureScaleX, opacity: apertureOpacity }}
          className="absolute left-1/2 top-1/2 z-[26] h-px w-[92vw] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-[#C9A25B] to-transparent shadow-[0_0_56px_rgba(201,162,91,0.85)]"
        />

        <motion.div
          style={reduce ? undefined : { scaleX: apertureScaleX, opacity: apertureOpacity }}
          className="absolute left-1/2 top-[calc(50%-18px)] z-[26] h-px w-[70vw] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-purple-300/40 to-transparent"
        />

        <motion.div
          style={reduce ? undefined : { scaleX: apertureScaleX, opacity: apertureOpacity }}
          className="absolute left-1/2 top-[calc(50%+18px)] z-[26] h-px w-[70vw] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-purple-300/25 to-transparent"
        />

        <motion.div
          style={reduce ? undefined : { x: sweepX, opacity: sweepOpacity }}
          className="absolute inset-y-0 left-[-44%] z-30 w-[72vw] rotate-[-13deg] bg-gradient-to-r from-transparent via-[#C9A25B]/75 to-transparent blur-xl"
        />

        <motion.div
          style={reduce ? undefined : { x: sweepX, opacity: sweepOpacity }}
          className="absolute inset-y-0 left-[-64%] z-30 w-[96vw] rotate-[8deg] bg-gradient-to-r from-transparent via-purple-400/28 to-transparent blur-2xl"
        />

        <div className="absolute inset-0 z-40 flex items-center justify-center px-6 text-center">
          <motion.div
            style={
              reduce
                ? undefined
                : {
                    opacity: markOpacity,
                    scale: markScale,
                    rotate: markRotate,
                  }
            }
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[clamp(8rem,25vw,28rem)] leading-none tracking-[-0.12em] text-white/[0.08]"
          >
            MN
          </motion.div>

          <motion.div
            style={
              reduce
                ? undefined
                : {
                    opacity: titleOpacity,
                    y: titleY,
                    scale: titleScale,
                    clipPath: titleClip,
                  }
            }
            className="relative z-10"
          >
            <p className="mb-5 text-[10px] uppercase tracking-[0.5em] text-[#C9A25B]">
              Maison Noir
            </p>

            <h2 className="font-serif text-[clamp(4rem,12vw,11rem)] leading-[0.76] tracking-[-0.09em] text-white">
              The Menu
            </h2>

            <div className="mx-auto mt-8 h-px w-[min(36rem,74vw)] origin-center bg-gradient-to-r from-transparent via-[#C9A25B] to-transparent" />

            <p className="mx-auto mt-6 max-w-xl text-xs uppercase leading-relaxed tracking-[0.28em] text-white/42">
              A new chapter opens — fire, cellar, course, and ritual.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-[60] h-px w-[min(36rem,72vw)] -translate-x-1/2 overflow-hidden bg-white/10">
          <motion.div
            style={reduce ? undefined : { scaleX: progressScale }}
            className="h-full w-full origin-left bg-gradient-to-r from-transparent via-[#C9A25B] to-transparent"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-8 top-8 z-50 hidden h-px bg-gradient-to-r from-transparent via-[#C9A25B]/35 to-transparent md:block" />
        <div className="pointer-events-none absolute bottom-8 left-8 top-8 z-50 hidden w-px bg-gradient-to-b from-transparent via-[#C9A25B]/28 to-transparent md:block" />
        <div className="pointer-events-none absolute bottom-8 right-8 top-8 z-50 hidden w-px bg-gradient-to-b from-transparent via-purple-300/18 to-transparent md:block" />
      </div>
    </section>
  );
}
