import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { useMaisonScroll } from "./scroll/MaisonScrollDirector";
import { MAISON_SCROLL_LOCKS } from "./scroll/scrollChoreography";

const MOBILE_HERO_QUERY = "(max-width: 1023px), (pointer: coarse)";

function getPrefersNativeMobileHero() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(MOBILE_HERO_QUERY).matches;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const touchStartYRef = useRef(null);
  const progressRef = useRef(0);
  const releaseScrollLockRef = useRef(null);
  const mobileRevealTimerRef = useRef(null);

  const reduce = useReducedMotion();
  const { lockScroll, unlockScroll } = useMaisonScroll();

  const [hasCompleted, setHasCompleted] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const [useNativeMobileScroll, setUseNativeMobileScroll] = useState(
    getPrefersNativeMobileHero
  );
  const atmosphereActive = !reduce && heroInView;

  const rawProgress = useMotionValue(0);

  const heroProgress = useSpring(rawProgress, {
    stiffness: 38,
    damping: 24,
    mass: 1.55,
  });

  const releaseHeroScrollLock = useCallback(() => {
    if (releaseScrollLockRef.current) {
      releaseScrollLockRef.current();
      releaseScrollLockRef.current = null;
      return;
    }

    unlockScroll(MAISON_SCROLL_LOCKS.hero);
  }, [unlockScroll]);

  const engageHeroScrollLock = useCallback(() => {
    if (releaseScrollLockRef.current) return;
    releaseScrollLockRef.current = lockScroll(MAISON_SCROLL_LOCKS.hero);
  }, [lockScroll]);

  const completeHeroReveal = useCallback(() => {
    progressRef.current = 1;
    rawProgress.set(1);
    setHasCompleted(true);
    releaseHeroScrollLock();
  }, [rawProgress, releaseHeroScrollLock]);

  const updateHeroProgress = useCallback(
    (delta) => {
      if (reduce || hasCompleted) return;

      const section = sectionRef.current;
      if (!section) return;

      engageHeroScrollLock();

      const rect = section.getBoundingClientRect();
      const targetY = window.scrollY + rect.top;

      window.scrollTo({
        top: targetY,
        behavior: "auto",
      });

      const cappedDelta = Math.max(Math.min(delta, 520), -520);
      const resistance = 4200;

      const nextProgress = Math.min(
        Math.max(progressRef.current + cappedDelta / resistance, 0),
        1
      );

      progressRef.current = nextProgress;
      rawProgress.set(nextProgress);

      if (nextProgress <= 0.001 && cappedDelta < 0) {
        releaseHeroScrollLock();
      }

      if (nextProgress >= 0.995) {
        completeHeroReveal();
      }
    },
    [
      completeHeroReveal,
      engageHeroScrollLock,
      hasCompleted,
      rawProgress,
      reduce,
      releaseHeroScrollLock,
    ]
  );

  const revealNativeMobileHero = useCallback(() => {
    if (!useNativeMobileScroll || reduce || progressRef.current >= 1) return;

    releaseHeroScrollLock();

    if (mobileRevealTimerRef.current) {
      window.clearTimeout(mobileRevealTimerRef.current);
    }

    mobileRevealTimerRef.current = window.setTimeout(() => {
      progressRef.current = 1;
      rawProgress.set(1);
      setHasCompleted(true);
      mobileRevealTimerRef.current = null;
    }, 120);
  }, [rawProgress, reduce, releaseHeroScrollLock, useNativeMobileScroll]);

  useEffect(() => {
    if (reduce || hasCompleted || useNativeMobileScroll) return undefined;

    const isAtHeroGate = () => {
      const section = sectionRef.current;
      if (!section) return false;

      const rect = section.getBoundingClientRect();

      return (
        rect.top <= window.innerHeight * 0.12 &&
        rect.bottom >= window.innerHeight * 0.7
      );
    };

    const handleWheel = (event) => {
      if (!isAtHeroGate()) return;

      const scrollingForward = event.deltaY > 0;
      const alreadyStarted = progressRef.current > 0;

      if (scrollingForward || alreadyStarted) {
        event.preventDefault();
        updateHeroProgress(event.deltaY);
      }
    };

    const handleTouchStart = (event) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event) => {
      if (!isAtHeroGate()) return;

      const currentY = event.touches[0]?.clientY ?? null;
      const startY = touchStartYRef.current;

      if (currentY === null || startY === null) return;

      const delta = startY - currentY;
      const scrollingForward = delta > 0;
      const alreadyStarted = progressRef.current > 0;

      if (scrollingForward || alreadyStarted) {
        event.preventDefault();
        updateHeroProgress(delta * 3.2);
      }

      touchStartYRef.current = currentY;
    };

    const handleKeyDown = (event) => {
      if (!isAtHeroGate()) return;

      const forwardKeys = ["ArrowDown", "PageDown", " ", "End"];
      const backwardKeys = ["ArrowUp", "PageUp", "Home"];

      if (forwardKeys.includes(event.key)) {
        event.preventDefault();
        updateHeroProgress(420);
      }

      if (backwardKeys.includes(event.key) && progressRef.current > 0) {
        event.preventDefault();
        updateHeroProgress(-420);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      releaseHeroScrollLock();

      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    hasCompleted,
    reduce,
    releaseHeroScrollLock,
    updateHeroProgress,
    useNativeMobileScroll,
  ]);

  const heroScale = useTransform(heroProgress, [0, 0.5, 1], [1.24, 1.1, 1.03]);
  const heroY = useTransform(heroProgress, [0, 1], [0, 34]);
  const heroRotate = useTransform(heroProgress, [0, 1], [0, -0.65]);

  const contentY = useTransform(heroProgress, [0, 0.34, 1], [34, 0, 0]);
  const contentOpacity = useTransform(heroProgress, [0, 0.12, 1], [0.92, 1, 1]);

  const giantY = useTransform(heroProgress, [0, 1], ["-8%", "5%"]);
  const giantX = useTransform(heroProgress, [0, 1], ["-2%", "2%"]);

  const frameScale = useTransform(heroProgress, [0, 1], [1, 0.94]);
  const frameOpacity = useTransform(heroProgress, [0, 1], [1, 0.56]);

  const progressScale = useTransform(heroProgress, [0, 1], [0, 1]);

  const thresholdLeftX = useTransform(heroProgress, [0, 0.5, 1], ["0%", "-18%", "-72%"]);
  const thresholdRightX = useTransform(heroProgress, [0, 0.5, 1], ["0%", "18%", "72%"]);
  const thresholdOpacity = useTransform(heroProgress, [0, 0.62, 1], [0.82, 0.48, 0.08]);
  const glowOpacity = useTransform(heroProgress, [0, 0.48, 1], [0.34, 0.78, 0.92]);

  const heroRevealOpacity = useTransform(
    heroProgress,
    [0, 0.28, 0.72],
    [0.68, 0.88, 1]
  );

  const arrivalShadeOpacity = useTransform(
    heroProgress,
    [0, 0.68, 1],
    [0.58, 0.24, 0]
  );

  const eyebrowOpacity = useTransform(heroProgress, [0.04, 0.16], [0, 1]);
  const eyebrowY = useTransform(heroProgress, [0.04, 0.16], [38, 0]);

  const headlineOneOpacity = useTransform(heroProgress, [0.16, 0.3], [0, 1]);
  const headlineOneY = useTransform(heroProgress, [0.16, 0.3], [76, 0]);

  const headlineTwoOpacity = useTransform(heroProgress, [0.3, 0.46], [0, 1]);
  const headlineTwoY = useTransform(heroProgress, [0.3, 0.46], [82, 0]);

  const headlineThreeOpacity = useTransform(heroProgress, [0.46, 0.62], [0, 1]);
  const headlineThreeY = useTransform(heroProgress, [0.46, 0.62], [88, 0]);

  const paragraphOpacity = useTransform(heroProgress, [0.62, 0.74], [0, 1]);
  const paragraphY = useTransform(heroProgress, [0.62, 0.74], [42, 0]);

  const ctaOpacity = useTransform(heroProgress, [0.74, 0.86], [0, 1]);
  const ctaY = useTransform(heroProgress, [0.74, 0.86], [38, 0]);

  const statsOpacity = useTransform(heroProgress, [0.84, 0.96], [0, 1]);
  const statsY = useTransform(heroProgress, [0.84, 0.96], [28, 0]);

  const scrollCueOpacity = useTransform(heroProgress, [0, 0.82, 1], [1, 0.7, 0]);
  const scrollCueY = useTransform(heroProgress, [0, 1], [0, 18]);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || typeof IntersectionObserver === "undefined") {
      setHeroInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      {
        rootMargin: "20% 0px 20% 0px",
        threshold: 0.05,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia(MOBILE_HERO_QUERY);
    const syncNativeMobileScroll = () => setUseNativeMobileScroll(mediaQuery.matches);

    syncNativeMobileScroll();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", syncNativeMobileScroll);
      return () => mediaQuery.removeEventListener("change", syncNativeMobileScroll);
    }

    mediaQuery.addListener(syncNativeMobileScroll);
    return () => mediaQuery.removeListener(syncNativeMobileScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (mobileRevealTimerRef.current) {
        window.clearTimeout(mobileRevealTimerRef.current);
      }
    };
  }, []);

  return (
    <motion.section
      id="top"
      ref={sectionRef}
      onViewportEnter={revealNativeMobileHero}
      viewport={{ amount: 0.32, margin: "0px" }}
      className="relative min-h-[100svh] overflow-hidden bg-[#050302] lg:h-screen lg:min-h-0"
    >
      {/* Scroll progress line */}
      <motion.div
        style={reduce ? undefined : { scaleX: progressScale }}
        className="fixed left-0 top-0 z-[9999] h-px w-full origin-left bg-gradient-to-r from-transparent via-[#C9A25B] to-transparent"
      />

      {/* Background image */}
      <motion.div
        style={
          reduce
            ? undefined
            : {
                scale: heroScale,
                y: heroY,
                rotate: heroRotate,
                opacity: heroRevealOpacity,
              }
        }
        className="absolute inset-0 origin-bottom"
      >
        <img
          src="/images/MaisonNoir/branding/hero.webp"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          alt="Luxury steak dinner at Maison Noir"
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-[52%_58%] opacity-100 sm:scale-[1.04] sm:object-[54%_61%] lg:scale-100 lg:object-[55%_64%]"
        />
      </motion.div>

      {/* Deep cinematic overlays */}
      <motion.div
        style={reduce ? undefined : { opacity: glowOpacity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_66%,rgba(255,176,74,0.46),transparent_36%)]"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_30%,rgba(201,162,91,0.18),transparent_30%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_38%,rgba(255,105,36,0.20),transparent_34%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_92%,rgba(201,162,91,0.16),transparent_36%)]" />

      {/* Dark shaping */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/34 to-[#050302]/82" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/10 to-black/72" />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-[#050302] via-[#050302]/60 to-transparent" />
      <div className="absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.96)]" />

      <motion.div
        style={reduce ? undefined : { opacity: arrivalShadeOpacity }}
        className="absolute inset-0 z-[4] bg-[radial-gradient(circle_at_50%_58%,rgba(0,0,0,0.42),rgba(0,0,0,0.9)_72%)]"
      />

      <motion.div
        style={
          reduce
            ? undefined
            : {
                x: thresholdLeftX,
                opacity: thresholdOpacity,
              }
        }
        className="pointer-events-none absolute inset-y-0 left-0 z-[5] hidden w-[24vw] bg-gradient-to-r from-black via-black/82 to-transparent md:block"
      />

      <motion.div
        style={
          reduce
            ? undefined
            : {
                x: thresholdRightX,
                opacity: thresholdOpacity,
              }
        }
        className="pointer-events-none absolute inset-y-0 right-0 z-[5] hidden w-[24vw] bg-gradient-to-l from-black via-black/82 to-transparent md:block"
      />

      {/* Subtle grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.055] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />

      {/* Giant ghost typography */}
      <motion.div
        style={reduce ? undefined : { y: giantY, x: giantX }}
        className="pointer-events-none absolute left-[-0.08em] top-[16%] z-[1] hidden select-none font-serif text-[clamp(8rem,19vw,21rem)] leading-none tracking-[-0.1em] text-white/[0.065] mix-blend-screen lg:block"
      >
        NOIR
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: giantY }}
        className="pointer-events-none absolute bottom-[9%] right-[-0.06em] z-[1] hidden select-none font-serif text-[clamp(5rem,13vw,15rem)] leading-none tracking-[-0.09em] text-[#C9A25B]/[0.055] md:block"
      >
        FIRE
      </motion.div>

      {/* Animated light beam */}
      <motion.div
        className="pointer-events-none absolute left-[-25%] top-[44%] z-[3] h-80 w-[150%] rotate-[-13deg] bg-gradient-to-r from-transparent via-[#FFD27A]/14 to-transparent blur-xl"
        initial={reduce ? false : { x: "-120%", opacity: 0 }}
        animate={reduce ? {} : { x: "120%", opacity: [0, 1, 0] }}
        transition={{ duration: 3.4, delay: 1.1, ease: "easeInOut" }}
      />

      {/* Floating atmosphere glows */}
      <motion.div
        className="absolute left-[9%] top-[24%] z-[3] h-32 w-32 rounded-full bg-[#C9A25B]/20 blur-3xl"
        animate={
          atmosphereActive
            ? {
                x: [0, 18, -10, 0],
                y: [0, -12, 10, 0],
                opacity: [0.22, 0.56, 0.32, 0.22],
              }
            : {
                x: 0,
                y: 0,
                opacity: 0.2,
              }
        }
        transition={{
          duration: atmosphereActive ? 8 : 0.45,
          repeat: atmosphereActive ? Infinity : 0,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-[8%] top-[46%] z-[3] h-40 w-40 rounded-full bg-orange-500/16 blur-3xl"
        animate={
          atmosphereActive
            ? {
                x: [0, -16, 10, 0],
                y: [0, 14, -8, 0],
                opacity: [0.2, 0.48, 0.3, 0.2],
              }
            : {
                x: 0,
                y: 0,
                opacity: 0.18,
              }
        }
        transition={{
          duration: atmosphereActive ? 10 : 0.45,
          repeat: atmosphereActive ? Infinity : 0,
          ease: "easeInOut",
        }}
      />

      {/* Interface frame */}
      <motion.div
        style={reduce ? undefined : { opacity: frameOpacity }}
        className="pointer-events-none absolute inset-x-5 top-5 z-20 hidden h-[calc(100svh-2.5rem)] rounded-[2rem] border border-white/10 md:block"
      />

      <motion.div
        style={reduce ? undefined : { scaleX: frameScale, opacity: frameOpacity }}
        className="pointer-events-none absolute left-8 right-8 top-8 z-20 hidden h-px origin-left bg-gradient-to-r from-transparent via-[#C9A25B]/70 to-transparent md:block"
      />

      <motion.div
        style={reduce ? undefined : { scaleY: frameScale, opacity: frameOpacity }}
        className="pointer-events-none absolute bottom-8 left-8 top-8 z-20 hidden w-px origin-top bg-gradient-to-b from-transparent via-[#C9A25B]/60 to-transparent md:block"
      />

      <motion.div
        style={reduce ? undefined : { scaleY: frameScale, opacity: frameOpacity }}
        className="pointer-events-none absolute bottom-8 right-8 top-8 z-20 hidden w-px origin-bottom bg-gradient-to-b from-transparent via-[#C9A25B]/45 to-transparent md:block"
      />

      {/* Main content */}
      <motion.div
        style={
          reduce
            ? undefined
            : {
                y: contentY,
                opacity: contentOpacity,
              }
        }
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pb-[calc(5.75rem+env(safe-area-inset-bottom))] pt-[calc(5.25rem+env(safe-area-inset-top))] text-center sm:px-6 sm:pb-20 sm:pt-24 lg:absolute lg:inset-0 lg:min-h-0 lg:pb-12 lg:pt-24"
      >
        <motion.p
          style={reduce ? undefined : { opacity: eyebrowOpacity, y: eyebrowY }}
          className="mb-4 text-[11px] uppercase tracking-[0.52em] text-[#C9A25B] sm:mb-6 sm:text-xs"
        >
          Maison Noir
        </motion.p>

        <h1 className="max-w-[min(100%,42rem)] font-serif text-[clamp(3.15rem,14vw,4rem)] leading-[0.86] tracking-[-0.055em] text-white sm:text-[clamp(5.2rem,12vw,6.2rem)] lg:max-w-6xl lg:text-[8.1rem] lg:leading-[0.84] lg:tracking-[-0.06em]">
          <motion.span
            style={
              reduce
                ? undefined
                : {
                    opacity: headlineOneOpacity,
                    y: headlineOneY,
                  }
            }
            className="block"
          >
            The evening
          </motion.span>

          <motion.span
            style={
              reduce
                ? undefined
                : {
                    opacity: headlineTwoOpacity,
                    y: headlineTwoY,
                  }
            }
            className="block"
          >
            begins before
          </motion.span>

          <motion.span
            style={
              reduce
                ? undefined
                : {
                    opacity: headlineThreeOpacity,
                    y: headlineThreeY,
                  }
            }
            className="block"
          >
            you arrive.
          </motion.span>
        </h1>

        <motion.p
          style={reduce ? undefined : { opacity: paragraphOpacity, y: paragraphY }}
          className="mt-5 max-w-[30rem] text-[0.72rem] uppercase leading-[1.65] tracking-[0.14em] text-white/78 sm:mt-7 sm:max-w-2xl sm:text-base sm:leading-relaxed sm:tracking-[0.18em]"
        >
          Fire, cellar, atmosphere, and a table prepared for the night ahead.
        </motion.p>

        <motion.div
          style={reduce ? undefined : { opacity: ctaOpacity, y: ctaY }}
          className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:gap-4"
        >
          <a
            href="#reserve"
            className="group inline-flex min-h-12 w-full max-w-[17rem] items-center justify-center gap-3 rounded-full border border-[#C9A25B]/70 bg-[#C9A25B] px-6 py-3.5 text-sm text-black shadow-[0_0_65px_-24px_rgba(201,162,91,1)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8b36a] hover:shadow-[0_0_80px_-20px_rgba(201,162,91,1)] sm:w-auto sm:max-w-none sm:px-8 sm:py-4 sm:text-base"
          >
            Reserve the Evening
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="#full-menu"
            className="group inline-flex min-h-12 w-full max-w-[17rem] items-center justify-center gap-3 rounded-full border border-white/12 bg-black/32 px-6 py-3.5 text-sm text-[#C9A25B] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A25B]/70 hover:bg-black/48 sm:w-auto sm:max-w-none sm:px-8 sm:py-4 sm:text-base"
          >
            Explore the Menu
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { opacity: statsOpacity, y: statsY }}
          className="mt-5 flex flex-row flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-white/70 sm:mt-8 sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-[#C9A25B] text-[#C9A25B]" />
            4.9 Rating
          </span>

          <span className="text-[#C9A25B]/45">•</span>

          <span>2,000+ Guests</span>

          <span className="hidden text-[#C9A25B]/45 sm:inline">•</span>

          <span className="hidden sm:inline">Open Flame Dining</span>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={reduce ? undefined : { opacity: scrollCueOpacity, y: scrollCueY }}
        className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2 text-[#C9A25B] sm:bottom-9"
      >
        <motion.div
          animate={reduce ? {} : { y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-full border border-[#C9A25B]/35 bg-black/30 p-3 backdrop-blur-xl"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>

        <span className="text-[9px] uppercase tracking-[0.35em] text-white/45">
          Enter
        </span>
      </motion.div>
    </motion.section>
  );
}
