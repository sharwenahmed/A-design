import React, { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CRAFT_FILM = {
  src: "/images/MaisonNoir/videos/hero/chef-grilling-steak.mp4",
  poster: "/images/MaisonNoir/branding/chef.webp",
  fallback: "/images/MaisonNoir/people/chef.webp",
  durationSeconds: 8.05,
};

const VIDEO_COMPLETE_PROGRESS = 0.92;

const craftMarkers = [
  {
    label: "The Preparation",
    range: [0.04, 0.22],
  },
  {
    label: "The Cut",
    range: [0.3, 0.5],
  },
  {
    label: "The Finish",
    range: [0.58, 0.78],
  },
  {
    label: "The Plate",
    range: [0.84, 1],
  },
];

function markerOpacity(progress, [start, end]) {
  const center = (start + end) / 2;
  const halfRange = Math.max((end - start) / 2, 0.001);
  return gsap.utils.clamp(0, 1, 1 - Math.abs(progress - center) / halfRange);
}

function StaticChefCraft() {
  return (
    <section
      id="chef"
      className="relative overflow-hidden bg-[#050608] px-6 py-32 text-white"
    >
      <div className="absolute right-[-180px] top-24 hidden h-[500px] w-[500px] rounded-full bg-[#C9A25B]/10 blur-[140px] md:block" />
      <div className="absolute bottom-12 left-[-160px] h-[420px] w-[420px] rounded-full bg-[#4A1418]/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#C9A25B]">
            The Craft
          </p>

          <h2 className="font-serif text-6xl leading-[0.9] lg:text-7xl">
            Fire.
            <br />
            Steel.
            <br />
            Precision.
          </h2>

          <p className="mt-8 text-lg leading-8 text-white/60">
            Every evening service begins hours before the first reservation.
            Ingredients are inspected one by one, sauces simmer slowly, and
            every steak is cooked over open flame with precision, patience, and
            restraint.
          </p>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Luxury is not excess. It is consistency.
          </p>

          <a
            href="#story"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#C9A25B]/40 px-6 py-3 text-[#C9A25B] transition hover:bg-[#C9A25B] hover:text-black"
          >
            Meet Our Philosophy
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] shadow-[0_50px_140px_-70px_rgba(201,162,91,0.45)]">
            <img
              loading="lazy"
              decoding="async"
              src={CRAFT_FILM.fallback}
              alt="Maison Noir executive chef plating a dish"
              className="h-[720px] w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#C9A25B]/18 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ChefCraft() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const videoRef = useRef(null);
  const introRef = useRef(null);
  const progressFillRef = useRef(null);
  const vignetteRef = useRef(null);
  const warmthRef = useRef(null);
  const markerRefs = useRef([]);
  const durationRef = useRef(CRAFT_FILM.durationSeconds);
  const targetTimeRef = useRef(0);
  const progressRef = useRef(0);
  const tickerActiveRef = useRef(false);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (reduce || typeof window === "undefined") return undefined;

    const section = sectionRef.current;
    const pin = pinRef.current;
    const video = videoRef.current;

    if (!section || !pin || !video) return undefined;

    const clamp = gsap.utils.clamp(0, 1);
    let context;

    const getScrollDistance = () => {
      const viewport = window.innerHeight || 800;
      const width = window.innerWidth || 1440;

      if (width < 640) return Math.round(viewport * 2.35);
      if (width < 1024) return Math.round(viewport * 2.75);
      return Math.round(viewport * 3.2);
    };

    const setVideoTime = (time, immediate = false) => {
      const duration = durationRef.current;

      if (!Number.isFinite(duration) || duration <= 0) return;

      const safeTime = gsap.utils.clamp(0, Math.max(duration - 0.035, 0), time);
      targetTimeRef.current = safeTime;

      if (!immediate) return;

      try {
        video.currentTime = safeTime;
      } catch {
        // Some browsers reject currentTime before the video can seek.
      }
    };

    const syncVideoTarget = (progress, immediate = false) => {
      const filmProgress = clamp(progress / VIDEO_COMPLETE_PROGRESS);
      setVideoTime(durationRef.current * filmProgress, immediate);
    };

    const tickVideo = () => {
      const duration = durationRef.current;

      if (!Number.isFinite(duration) || duration <= 0) return;

      const current = video.currentTime || 0;
      const target = targetTimeRef.current;
      const delta = target - current;

      if (Math.abs(delta) < 0.018) {
        if (Math.abs(delta) > 0.004) {
          setVideoTime(target, true);
        }
        return;
      }

      setVideoTime(current + delta * 0.42, true);
    };

    const enableTicker = () => {
      if (tickerActiveRef.current) return;
      tickerActiveRef.current = true;
      gsap.ticker.add(tickVideo);
    };

    const disableTicker = () => {
      if (!tickerActiveRef.current) return;
      tickerActiveRef.current = false;
      gsap.ticker.remove(tickVideo);
    };

    const syncVisuals = (progress) => {
      progressRef.current = progress;
      syncVideoTarget(progress);

      const introFade = 1 - clamp((progress - 0.04) / 0.24);
      const finalFocus = clamp((progress - 0.82) / 0.18);

      if (introRef.current) {
        gsap.set(introRef.current, {
          autoAlpha: introFade,
          y: -34 * (1 - introFade),
        });
      }

      if (progressFillRef.current) {
        gsap.set(progressFillRef.current, {
          scaleX: progress,
        });
      }

      if (vignetteRef.current) {
        gsap.set(vignetteRef.current, {
          opacity: 0.4 + finalFocus * 0.38,
        });
      }

      if (warmthRef.current) {
        gsap.set(warmthRef.current, {
          opacity: finalFocus * 0.82,
        });
      }

      craftMarkers.forEach((marker, index) => {
        const element = markerRefs.current[index];
        if (!element) return;
        const opacity = markerOpacity(progress, marker.range);

        gsap.set(element, {
          autoAlpha: opacity,
          y: 14 * (1 - opacity),
        });
      });
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }

      video.pause();
      syncVideoTarget(progressRef.current, true);
    };

    video.pause();
    video.defaultMuted = true;
    video.muted = true;
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    context = gsap.context(() => {
      gsap.set(progressFillRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(markerRefs.current.filter(Boolean), { autoAlpha: 0, y: 14 });
      gsap.set(vignetteRef.current, { opacity: 0.4 });
      gsap.set(warmthRef.current, { opacity: 0 });

      ScrollTrigger.create({
        id: "maison-chef-craft-scrub",
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        pin,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => {
          video.pause();
          enableTicker();
        },
        onEnterBack: () => {
          video.pause();
          enableTicker();
        },
        onUpdate: (self) => {
          video.pause();
          syncVisuals(self.progress);
        },
        onLeave: () => {
          syncVisuals(1);
          syncVideoTarget(1, true);
          video.pause();
          disableTicker();
        },
        onLeaveBack: () => {
          syncVisuals(0);
          setVideoTime(0, true);
          video.pause();
          disableTicker();
        },
      });
    }, section);

    return () => {
      disableTicker();
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.pause();
      context?.revert();
    };
  }, [reduce]);

  if (reduce) {
    return <StaticChefCraft />;
  }

  return (
    <section
      id="chef"
      ref={sectionRef}
      className="relative bg-[#040303] text-white"
      aria-labelledby="chef-craft-title"
    >
      <div
        ref={pinRef}
        className="relative flex h-screen min-h-[100dvh] items-center overflow-hidden bg-[#040303]"
      >
        <img
          src={CRAFT_FILM.poster}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />

        <video
          ref={videoRef}
          src={CRAFT_FILM.src}
          poster={CRAFT_FILM.poster}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/84 via-black/22 to-black/62" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/18 to-black/54" />
        <div
          ref={vignetteRef}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_48%,transparent_0%,rgba(0,0,0,0.36)_52%,rgba(0,0,0,0.95)_100%)]"
        />
        <div
          ref={warmthRef}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_58%,rgba(201,162,91,0.32),transparent_34%),linear-gradient(90deg,rgba(74,20,24,0.5),transparent_42%,rgba(201,162,91,0.16))]"
        />

        <motion.div
          ref={introRef}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#C9A25B]">
            The Craft
          </p>

          <h2
            id="chef-craft-title"
            className="max-w-3xl font-serif text-[clamp(4.7rem,11vw,11rem)] leading-[0.84]"
          >
            Fire.
            <br />
            Steel.
            <br />
            Precision.
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-white/62">
            Scroll to direct the kitchen film: the frame advances, reverses, and
            rests with your movement.
          </p>
        </motion.div>

        <div className="pointer-events-none absolute bottom-8 left-6 right-6 z-20 md:bottom-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            <div className="relative h-10">
              {craftMarkers.map((marker, index) => (
                <p
                  key={marker.label}
                  ref={(element) => {
                    markerRefs.current[index] = element;
                  }}
                  className="absolute left-0 top-0 text-[10px] uppercase tracking-[0.32em] text-[#C9A25B]"
                >
                  {marker.label}
                </p>
              ))}
            </div>

            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-white/38">
              <span>Craft</span>
              <div className="h-px flex-1 overflow-hidden bg-white/12">
                <div
                  ref={progressFillRef}
                  className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#C9A25B] via-[#F6D38B] to-[#C9A25B]"
                />
              </div>
              <span>Finished dish</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
