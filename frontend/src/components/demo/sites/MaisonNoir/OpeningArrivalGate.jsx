import React, { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useMaisonScroll } from "./scroll/MaisonScrollDirector";
import { MAISON_SCROLL_LOCKS } from "./scroll/scrollChoreography";

const OPENING_VIDEO_SRC = "/images/MaisonNoir/videos/hero/maison-noir-opening.mp4";
const POSTER_SRC = "/images/MaisonNoir/branding/hero.webp";

const wordmarkLetters = "MAISON NOIR".split("");
const taglineWords = ["STEAKHOUSE", "•", "COCKTAILS", "•", "PRIVATE DINING"];

function WordmarkLetter({ letter, index, progress, reduce }) {
  const isSpace = letter === " ";

  const center = wordmarkLetters.length / 2;
  const distanceFromCenter = index - center;

  const startX = distanceFromCenter * 8;
  const startY = index % 2 === 0 ? 18 : -18;
  const startRotate = index % 2 === 0 ? -2.5 : 2.5;

  const start = 0.20 + index * 0.008;
  const end = 0.60 + index * 0.008;

  const letterX = useTransform(progress, [start, end], [startX, 0]);
  const letterY = useTransform(progress, [start, end], [startY, 0]);
  const letterRotate = useTransform(progress, [start, end], [startRotate, 0]);

  const letterOpacity = useTransform(
    progress,
    [0.1, start, end],
    [isSpace ? 0 : 0.12, isSpace ? 0 : 0.38, isSpace ? 0 : 1]
  );

  return (
    <motion.span
      style={
        reduce
          ? undefined
          : {
              x: letterX,
              y: letterY,
              rotate: letterRotate,
              opacity: letterOpacity,
            }
      }
      className={isSpace ? "inline-block w-[0.28em] shrink-0" : "inline-block shrink-0"}
    >
      {isSpace ? "\u00A0" : letter}
    </motion.span>
  );
}

function PremiumMonogram({ progress, reduce }) {
  const groupOpacity = useTransform(
    progress,
    [0, 0.12, 0.78, 0.94],
    [0.82, 1, 1, 0]
  );

  const groupScale = useTransform(progress, [0, 0.54, 0.92], [0.92, 1, 1.08]);
  const groupY = useTransform(progress, [0, 0.54, 0.94], [12, 0, -24]);

  const frameDraw = useTransform(progress, [0.12, 0.38], [0, 1]);
  const frameOpacity = useTransform(progress, [0.08, 0.3, 0.86], [0, 0.75, 0.55]);

  const mDraw = useTransform(progress, [0.04, 0.34], [0, 1]);
  const nDraw = useTransform(progress, [0.12, 0.44], [0, 1]);
  const slashDraw = useTransform(progress, [0.24, 0.52], [0, 1]);

  const mX = useTransform(progress, [0.02, 0.38], [-28, 0]);
  const mY = useTransform(progress, [0.02, 0.38], [-18, 0]);
  const mRotate = useTransform(progress, [0.02, 0.38], [-4, 0]);

  const nX = useTransform(progress, [0.08, 0.44], [28, 0]);
  const nY = useTransform(progress, [0.08, 0.44], [18, 0]);
  const nRotate = useTransform(progress, [0.08, 0.44], [4, 0]);

  const slashX = useTransform(progress, [0.2, 0.52], [18, 0]);
  const slashY = useTransform(progress, [0.2, 0.52], [-28, 0]);
  const slashRotate = useTransform(progress, [0.2, 0.52], [-7, 0]);

  const shineX = useTransform(progress, [0.42, 0.76], ["-135%", "135%"]);
  const shineOpacity = useTransform(progress, [0.38, 0.5, 0.72, 0.82], [0, 0.9, 0.9, 0]);

  const diamondOpacity = useTransform(progress, [0.42, 0.58, 0.86], [0, 1, 0.7]);
  const diamondScale = useTransform(progress, [0.42, 0.58], [0.45, 1]);

  return (
    <motion.div
      style={
        reduce
          ? undefined
          : {
              opacity: groupOpacity,
              scale: groupScale,
              y: groupY,
            }
      }
      className="relative h-[11.5rem] w-[18rem] sm:h-[14rem] sm:w-[22rem] lg:h-[15.5rem] lg:w-[24.5rem]"
    >
      <svg
        viewBox="0 0 420 310"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mnGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff2b8" />
            <stop offset="28%" stopColor="#d8b35f" />
            <stop offset="55%" stopColor="#9d6a28" />
            <stop offset="78%" stopColor="#f2d48a" />
            <stop offset="100%" stopColor="#b98636" />
          </linearGradient>

          <linearGradient id="mnDimGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6e4b20" />
            <stop offset="55%" stopColor="#c79d4b" />
            <stop offset="100%" stopColor="#4a3116" />
          </linearGradient>

          <filter id="mnGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="mnSoftGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0.82  0 1 0 0 0.58  0 0 1 0 0.24  0 0 0 0.55 0"
            />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d="M84 270 C84 270 121 286 210 286 C299 286 336 270 336 270"
          fill="none"
          stroke="url(#mnDimGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength: frameDraw, opacity: frameOpacity }}
        />

        <motion.path
          d="M84 42 C84 42 121 24 210 24 C299 24 336 42 336 42"
          fill="none"
          stroke="url(#mnDimGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength: frameDraw, opacity: frameOpacity }}
        />

        <path
          d="M98 250 L98 62 L160 172 L222 62 L222 250"
          fill="none"
          stroke="#4d3317"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.28"
        />

        <path
          d="M198 250 L198 62 L322 250 L322 62"
          fill="none"
          stroke="#4d3317"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.25"
        />

        <motion.g
          style={
            reduce
              ? undefined
              : {
                  x: mX,
                  y: mY,
                  rotate: mRotate,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
          }
        >
          <motion.path
            d="M98 250 L98 62 L160 172 L222 62 L222 250"
            fill="none"
            stroke="url(#mnGold)"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mnGlow)"
            style={reduce ? undefined : { pathLength: mDraw }}
          />

          <motion.path
            d="M98 250 L98 62 L160 172 L222 62 L222 250"
            fill="none"
            stroke="#fff4bd"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
            style={reduce ? undefined : { pathLength: mDraw }}
          />
        </motion.g>

        <motion.g
          style={
            reduce
              ? undefined
              : {
                  x: nX,
                  y: nY,
                  rotate: nRotate,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
          }
        >
          <motion.path
            d="M198 250 L198 62 L322 250 L322 62"
            fill="none"
            stroke="url(#mnGold)"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mnGlow)"
            style={reduce ? undefined : { pathLength: nDraw }}
          />

          <motion.path
            d="M198 250 L198 62 L322 250 L322 62"
            fill="none"
            stroke="#fff4bd"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.68"
            style={reduce ? undefined : { pathLength: nDraw }}
          />
        </motion.g>

        <motion.g
          style={
            reduce
              ? undefined
              : {
                  x: slashX,
                  y: slashY,
                  rotate: slashRotate,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
          }
        >
          <motion.path
            d="M250 68 L170 252"
            fill="none"
            stroke="url(#mnGold)"
            strokeWidth="8"
            strokeLinecap="round"
            filter="url(#mnSoftGlow)"
            style={reduce ? undefined : { pathLength: slashDraw }}
          />

          <motion.path
            d="M250 68 L170 252"
            fill="none"
            stroke="#fff6c7"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
            style={reduce ? undefined : { pathLength: slashDraw }}
          />
        </motion.g>

        <motion.g
          style={
            reduce
              ? undefined
              : {
                  opacity: diamondOpacity,
                  scale: diamondScale,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
          }
        >
          <path d="M210 7 L218 16 L210 25 L202 16 Z" fill="url(#mnGold)" />
          <path d="M210 285 L218 294 L210 303 L202 294 Z" fill="url(#mnGold)" opacity="0.82" />
        </motion.g>
      </svg>

      <motion.div
        style={reduce ? undefined : { x: shineX, opacity: shineOpacity }}
        className="pointer-events-none absolute inset-y-2 left-[-45%] w-[55%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-md"
      />
    </motion.div>
  );
}

export default function OpeningArrivalGate() {
  const sectionRef = useRef(null);
  const openingVideoRef = useRef(null);

  useEffect(() => {
    const video = openingVideoRef.current;
    if (!video) return;

    let isVisible = false;

    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    let observer;

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.intersectionRatio >= 0.05;
          syncPlayback();
        },
        { threshold: [0, 0.05] }
      );

      observer.observe(video);
    } else {
      isVisible = true;
      syncPlayback();
    }

    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);
  const reduce = useReducedMotion();

  const cinematicProgress = useMotionValue(0);
  const { lockScroll } = useMaisonScroll();

  useEffect(() => {
    if (reduce) return;

    let played = false;
    let running = false;
    let leftOpening = false;
    let animation;
    let timer;
    let release;
    let touchY = null;

    const excluded = "input, textarea, select, [contenteditable], [role='dialog'], [data-maison-scroll-prevent], [data-lenis-prevent]";

    const consume = (event) => {
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
    };

    const stopIntercepting = () => {
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", onTouchStart, true);
      window.removeEventListener("touchmove", onTouchMove, true);
      window.removeEventListener("keydown", onKeyDown, true);
    };

    const finish = (completed) => {
      if (!running) return;

      running = false;

      animation?.stop();
      window.clearTimeout(timer);

      stopIntercepting();

      release?.();
      release = null;

      cinematicProgress.set(completed ? 1 : 0.78);

      if (leftOpening) {
        cinematicProgress.set(0.78);
      }
    };

    const begin = (event) => {
      if (played) return;

      const rect = sectionRef.current?.getBoundingClientRect();

      if (
        !rect ||
        rect.top > window.innerHeight * 0.2 ||
        rect.bottom < window.innerHeight * 0.65
      ) return;

      consume(event);

      played = true;
      running = true;

      release = lockScroll(MAISON_SCROLL_LOCKS.openingArrival);

      timer = window.setTimeout(() => finish(true), 3000);

      animation = animate(
        cinematicProgress,
        1,
        {
          duration: 2.2,
          ease: "easeInOut",

          onComplete: () => finish(true),
        }
      );
    };

    const onWheel = (event) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.target?.closest?.(excluded)
      ) return;

      if (running) return consume(event);
      if (event.deltaY > 0) begin(event);
    };

    const onTouchStart = (event) => {
      touchY = event.touches.length === 1
        ? event.touches[0].clientY
        : null;
    };

    const onTouchMove = (event) => {
      if (
        event.touches.length !== 1 ||
        event.target?.closest?.(excluded)
      ) return;

      if (running) return consume(event);

      if (
        touchY !== null &&
        touchY - event.touches[0].clientY > 3
      ) begin(event);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape" && running) return finish(false);

      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        document.activeElement?.closest?.(excluded + ", a, button")
      ) return;

      const forward =
        ["ArrowDown", "PageDown", "End"].includes(event.key) ||
        (event.key === " " && !event.shiftKey);

      const backward =
        ["ArrowUp", "PageUp", "Home"].includes(event.key) ||
        (event.key === " " && event.shiftKey);

      if (running && (forward || backward)) return consume(event);
      if (forward) begin(event);
    };

    const onClick = (event) => {
      if (running && event.target?.closest?.("a, button")) {
        finish(false);
      }
    };

    const onVisibility = () => {
      if (document.hidden && running) finish(false);
    };

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          if (played && entry.intersectionRatio === 0) {
            leftOpening = true;

            if (!running) {
              cinematicProgress.set(0.78);
            }
          }
        }, { threshold: [0, 0.05] })
      : null;

    if (sectionRef.current) observer?.observe(sectionRef.current);

    window.addEventListener("wheel", onWheel, {
      capture: true, passive: false
    });

    window.addEventListener("touchstart", onTouchStart, {
      capture: true, passive: true
    });

    window.addEventListener("touchmove", onTouchMove, {
      capture: true, passive: false
    });

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer?.disconnect();
      animation?.stop();
      window.clearTimeout(timer);
      release?.();

      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", onTouchStart, true);
      window.removeEventListener("touchmove", onTouchMove, true);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [cinematicProgress, lockScroll, reduce]);

  const roomOpacity = useTransform(cinematicProgress, [0, 1], [1, 1]);

  const roomScale = useTransform(
    cinematicProgress,
    [0, 0.72, 1],
    [1.1, 1.04, 1]
  );

  const roomFilter = "brightness(1.62) contrast(1.05) saturate(1.18)";

  const darknessOpacity = useTransform(
    cinematicProgress,
    [0, 0.72, 0.92, 1],
    [0.12, 0.18, 0.08, 0]
  );

  const logoPlateOpacity = useTransform(
    cinematicProgress,
    [0, 0.2, 0.78, 0.96],
    [0.38, 0.46, 0.36, 0.36]
  );

  const logoGroupY = useTransform(cinematicProgress, [0, 0.72, 1], [8, 0, 0]);

  const logoGroupScale = useTransform(
    cinematicProgress,
    [0, 0.72, 1],
    [0.96, 1, 1]
  );

  const wordmarkOpacity = useTransform(
    cinematicProgress,
    [0.12, 0.42, 0.82, 0.95],
    [0.18, 1, 1, 1]
  );

  const wordmarkY = useTransform(
    cinematicProgress,
    [0.12, 0.52, 0.94],
    [28, 0, 0]
  );

  const lineScale = useTransform(cinematicProgress, [0.46, 0.66], [0, 1]);
  const lineOpacity = useTransform(cinematicProgress, [0.42, 0.66, 0.92], [0, 1, 1]);

  const diamondOpacity = useTransform(cinematicProgress, [0.52, 0.7, 0.92], [0, 1, 1]);
  const diamondRotate = useTransform(cinematicProgress, [0.52, 0.72], [45, 0]);

  const taglineOpacity = useTransform(
    cinematicProgress,
    [0.6, 0.78, 0.9, 0.98],
    [0, 1, 1, 1]
  );

  const taglineY = useTransform(cinematicProgress, [0.6, 0.78, 0.98], [18, 0, 0]);

  const curtainTopY = useTransform(
    cinematicProgress,
    [0, 0.34, 0.76, 0.94, 1],
    ["-62%", "-38%", "-38%", "-78%", "-116%"]
  );

  const curtainBottomY = useTransform(
    cinematicProgress,
    [0, 0.34, 0.76, 0.94, 1],
    ["62%", "38%", "38%", "78%", "116%"]
  );

  const apertureScaleX = useTransform(
    cinematicProgress,
    [0.72, 0.9, 1],
    [0, 1.1, 1.55]
  );

  const apertureOpacity = useTransform(
    cinematicProgress,
    [0.68, 0.88, 1],
    [0, 0.9, 0]
  );

  const doorLeftX = useTransform(
    cinematicProgress,
    [0.68, 0.84, 0.98, 1],
    ["0%", "-8%", "-78%", "-118%"]
  );

  const doorRightX = useTransform(
    cinematicProgress,
    [0.68, 0.84, 0.98, 1],
    ["0%", "8%", "78%", "118%"]
  );

  const doorOpacity = useTransform(
    cinematicProgress,
    [0.58, 0.84, 0.98, 1],
    [0.78, 0.95, 0.74, 0]
  );

  const doorLightOpacity = useTransform(
    cinematicProgress,
    [0.68, 0.88, 0.98],
    [0, 0.5, 0]
  );

  const sweepX = useTransform(cinematicProgress, [0.16, 0.94], ["-165%", "165%"]);

  const sweepOpacity = useTransform(
    cinematicProgress,
    [0.12, 0.34, 0.72, 0.96],
    [0, 0.72, 0.72, 0]
  );

  const progressScale = useTransform(cinematicProgress, [0, 1], [0, 1]);

  const statusOpacity = useTransform(
    cinematicProgress,
    [0.12, 0.3, 0.86, 0.98],
    [0, 1, 1, 0]
  );

  const statusY = useTransform(cinematicProgress, [0.12, 0.32, 1], [18, 0, -18]);

  return (
    <section
      ref={sectionRef}
      aria-label="Maison Noir logo assembly"
      className={reduce
        ? "relative z-40 h-[100dvh] min-h-[100svh] bg-[#050404] lg:h-screen lg:min-h-0"
        : "relative z-40 h-[100dvh] min-h-[100svh] bg-[#050404] lg:h-screen lg:min-h-0"
      }
    >
      <div className="sticky top-0 h-[100dvh] min-h-[100svh] overflow-hidden bg-[#050404] lg:h-screen lg:min-h-0">
        <motion.video
          ref={openingVideoRef}
          muted
          loop
          playsInline
          preload="auto"
          poster={POSTER_SRC}
          style={
            reduce
              ? {
                  opacity: 1,
                  filter: "brightness(1.35) contrast(1.04) saturate(1.14)",
                }
              : {
                  opacity: roomOpacity,
                  scale: roomScale,
                  filter: roomFilter,
                }
          }
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        >
          <source src={OPENING_VIDEO_SRC} type="video/mp4" />
        </motion.video>

        <motion.div
          style={reduce ? undefined : { opacity: darknessOpacity }}
          className="absolute inset-0 z-10 bg-black"
        />

        <div className="absolute inset-0 z-[11] bg-[radial-gradient(circle_at_50%_45%,transparent,rgba(0,0,0,0.48)_74%)]" />
        <div className="absolute inset-0 z-[12] bg-[linear-gradient(90deg,rgba(0,0,0,0.34),transparent_42%,rgba(0,0,0,0.38))]" />
        <div className="absolute inset-0 z-[13] shadow-[inset_0_0_90px_rgba(0,0,0,0.55)]" />

        <div className="pointer-events-none absolute inset-0 z-[14] opacity-[0.06] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />

        <motion.div
          style={reduce ? undefined : { y: curtainTopY }}
          className="absolute left-0 right-0 top-0 z-20 h-[56%] bg-[linear-gradient(180deg,#000000,rgba(3,3,3,0.86),rgba(8,6,5,0.52))]"
        />

        <motion.div
          style={reduce ? undefined : { y: curtainBottomY }}
          className="absolute bottom-0 left-0 right-0 z-20 h-[56%] bg-[linear-gradient(0deg,#000000,rgba(3,3,3,0.86),rgba(8,6,5,0.52))]"
        />

        <motion.div
          style={reduce ? undefined : { scaleX: apertureScaleX, opacity: apertureOpacity }}
          className="absolute left-1/2 top-1/2 z-[28] h-px w-[92vw] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-[#D8B35F] to-transparent shadow-[0_0_56px_rgba(216,179,95,0.85)]"
        />

        <motion.div
          style={reduce ? undefined : { scaleX: apertureScaleX, opacity: apertureOpacity }}
          className="absolute left-1/2 top-[calc(50%-18px)] z-[28] h-px w-[70vw] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <motion.div
          style={reduce ? undefined : { scaleX: apertureScaleX, opacity: apertureOpacity }}
          className="absolute left-1/2 top-[calc(50%+18px)] z-[28] h-px w-[70vw] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-[#D8B35F]/35 to-transparent"
        />

        <motion.div
          style={reduce ? undefined : { x: doorLeftX, opacity: doorOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 z-[27] w-[52vw] bg-[linear-gradient(90deg,#020202_0%,rgba(0,0,0,0.94)_58%,rgba(26,19,14,0.72)_100%)] shadow-[22px_0_70px_rgba(0,0,0,0.82)]"
        />

        <motion.div
          style={reduce ? undefined : { x: doorRightX, opacity: doorOpacity }}
          className="pointer-events-none absolute inset-y-0 right-0 z-[27] w-[52vw] bg-[linear-gradient(270deg,#020202_0%,rgba(0,0,0,0.94)_58%,rgba(26,19,14,0.72)_100%)] shadow-[-22px_0_70px_rgba(0,0,0,0.82)]"
        />

        <motion.div
          style={reduce ? undefined : { opacity: doorLightOpacity }}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[29] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D8B35F] to-transparent shadow-[0_0_42px_rgba(216,179,95,0.86)]"
        />

        <motion.div
          style={reduce ? undefined : { x: sweepX, opacity: sweepOpacity }}
          className="absolute inset-y-0 left-[-44%] z-30 w-[72vw] rotate-[-13deg] bg-gradient-to-r from-transparent via-[#D8B35F]/65 to-transparent blur-xl"
        />

        <motion.div
          style={reduce ? undefined : { x: sweepX, opacity: sweepOpacity }}
          className="absolute inset-y-0 left-[-64%] z-30 w-[96vw] rotate-[8deg] bg-gradient-to-r from-transparent via-white/18 to-transparent blur-2xl"
        />

        <motion.div
          style={reduce ? undefined : { opacity: logoPlateOpacity }}
          className="absolute left-1/2 top-1/2 z-[35] h-[min(36rem,82vh)] w-[min(54rem,94vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.5)_38%,transparent_72%)] blur-sm"
        />

        <div className="absolute inset-0 z-40 flex items-center justify-center px-5 text-center">
          <motion.div
            style={
              reduce
                ? undefined
                : {
                    y: logoGroupY,
                    scale: logoGroupScale,
                  }
            }
            className="relative z-10 flex w-full max-w-5xl flex-col items-center"
          >
            <PremiumMonogram progress={cinematicProgress} reduce={reduce} />

            <motion.div
              style={reduce ? undefined : { opacity: wordmarkOpacity, y: wordmarkY }}
              className="mt-1 flex max-w-[96vw] flex-nowrap justify-center gap-[0.12em] whitespace-nowrap font-serif text-[clamp(1.55rem,4.8vw,5.1rem)] leading-none tracking-[0.08em] text-[#D8B35F] drop-shadow-[0_0_22px_rgba(216,179,95,0.28)] sm:gap-[0.2em] sm:tracking-[0.13em] lg:gap-[0.26em] lg:tracking-[0.16em]"
            >
              {wordmarkLetters.map((letter, index) => (
                <WordmarkLetter
                  key={`${letter}-${index}`}
                  letter={letter}
                  index={index}
                  progress={cinematicProgress}
                  reduce={reduce}
                />
              ))}
            </motion.div>

            <div className="mt-7 flex w-[min(32rem,76vw)] items-center justify-center gap-3">
              <motion.div
                style={reduce ? undefined : { scaleX: lineScale, opacity: lineOpacity }}
                className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-[#D8B35F] to-[#D8B35F]"
              />

              <motion.div
                style={reduce ? undefined : { opacity: diamondOpacity, rotate: diamondRotate }}
                className="relative h-5 w-5"
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#D8B35F]" />
                <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#D8B35F]/75" />
                <span className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#D8B35F]/55" />
                <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#D8B35F]/55" />
              </motion.div>

              <motion.div
                style={reduce ? undefined : { scaleX: lineScale, opacity: lineOpacity }}
                className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-[#D8B35F] to-[#D8B35F]"
              />
            </div>

            <motion.div
              style={reduce ? undefined : { opacity: taglineOpacity, y: taglineY }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[9px] uppercase tracking-[0.38em] text-[#D8B35F]/90 sm:text-[11px] sm:tracking-[0.46em]"
            >
              {taglineWords.map((word, index) => (
                <span key={`${word}-${index}`}>{word}</span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          style={reduce ? undefined : { opacity: statusOpacity, y: statusY }}
          className="absolute bottom-12 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-4 rounded-full border border-[#D8B35F]/15 bg-black/36 px-5 py-3 text-[10px] uppercase tracking-[0.3em] text-white/48 backdrop-blur-2xl md:flex"
        >
          <span>Maison Noir</span>
          <span className="h-px w-10 bg-[#D8B35F]/60" />
          <span className="text-[#D8B35F]">Scroll to compose</span>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 z-[60] h-px w-[min(36rem,72vw)] -translate-x-1/2 overflow-hidden bg-white/10">
          <motion.div
            style={reduce ? undefined : { scaleX: progressScale }}
            className="h-full w-full origin-left bg-gradient-to-r from-transparent via-[#D8B35F] to-transparent"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-8 top-8 z-50 hidden h-px bg-gradient-to-r from-transparent via-[#D8B35F]/30 to-transparent md:block" />
        <div className="pointer-events-none absolute bottom-8 left-8 top-8 z-50 hidden w-px bg-gradient-to-b from-transparent via-[#D8B35F]/24 to-transparent md:block" />
        <div className="pointer-events-none absolute bottom-8 right-8 top-8 z-50 hidden w-px bg-gradient-to-b from-transparent via-white/12 to-transparent md:block" />
      </div>
    </section>
  );
}
