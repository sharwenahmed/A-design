import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Flame,
  Utensils,
  Users,
  Wine,
  X,
} from "lucide-react";

import { useMaisonScroll } from "./scroll/MaisonScrollDirector";

const privateFormats = [
  {
    id: "private-room",
    title: "Private Room",
    detail: "6–12 guests",
    copy: "A candlelit room for anniversaries, birthdays, and executive dinners.",
    eyebrow: "Private Dining · Private Room",
    heroTitle: "The room behind the room.",
    heroCopy:
      "A private setting designed for intimate celebrations, discreet dinners and evenings that deserve their own atmosphere.",
    capacity: "6–12 guests",
    bestFor: ["Birthdays", "Anniversaries", "Executive dinners", "Private celebrations"],
    serviceStyle: "Dedicated table pacing, cellar-guided pairings, and a quieter service rhythm.",
    diningExperience:
      "The Private Room keeps the Maison Noir fire close while giving the table its own quiet orbit: arrival drinks, a deliberate first course, steak or seafood at the center, and a dessert finish shaped around the occasion.",
    cta: "Request the Private Room",
    reservationNote:
      "Private dining request: Private Room — intimate celebration or executive dinner.",
    media: {
      type: "image",
      src: "/images/MaisonNoir/gallery/private-dining-room.webp",
      alt: "Private dining room with candlelit seating",
    },
    gallery: [
      {
        src: "/images/MaisonNoir/gallery/private-dining-room.webp",
        alt: "Candlelit Maison Noir private dining room",
      },
      {
        src: "/images/MaisonNoir/branding/wine-cellar.webp",
        alt: "Maison Noir wine cellar atmosphere",
      },
      {
        src: "/images/MaisonNoir/gallery/interior.webp",
        alt: "Maison Noir dining room interior",
      },
    ],
  },
  {
    id: "chefs-table",
    title: "Chef’s Table",
    detail: "6–8 guests",
    copy: "A closer view of the kitchen, built around a guided tasting menu.",
    eyebrow: "Private Dining · Chef’s Table",
    heroTitle: "Closer to the craft.",
    heroCopy:
      "A firelit seat near the work: kitchen rhythm, chef-led storytelling, and a tasting-style evening built around the grill.",
    capacity: "2–8 guests",
    bestFor: ["Food-focused evenings", "Anniversaries", "Special occasions", "Small groups"],
    serviceStyle: "A guided culinary pace with closer attention to technique, fire, and finishing.",
    diningExperience:
      "The Chef’s Table leans into craft: the heat of the grill, the timing of the pass, the quiet tension before a plate lands. It is intimate, culinary, and shaped for guests who want to feel the kitchen moving around them.",
    cta: "Request the Chef’s Table",
    reservationNote:
      "Private dining request: Chef’s Table — culinary, chef-led private dining experience.",
    media: {
      type: "video",
      src: "/images/MaisonNoir/videos/hero/chef-grilling-steak.mp4",
      poster: "/images/MaisonNoir/branding/chef.webp",
      alt: "Chef preparing dinner over open flame",
    },
    gallery: [
      {
        src: "/images/MaisonNoir/people/chef.webp",
        alt: "Maison Noir chef at work",
      },
      {
        src: "/images/MaisonNoir/menu/steaks/45-day-dry-aged-ribeye.webp",
        alt: "Ribeye prepared for a private tasting",
      },
      {
        src: "/images/MaisonNoir/branding/chef.webp",
        alt: "Open flame kitchen atmosphere",
      },
    ],
  },
  {
    id: "full-evening",
    title: "Full Evening",
    detail: "By request",
    copy: "For brand dinners, celebrations, and private restaurant buyouts.",
    eyebrow: "Private Dining · Full Evening",
    heroTitle: "Maison Noir, entirely yours.",
    heroCopy:
      "A full private arc from arrival to the final bite: cocktails, dinner, wine, chef interaction, dessert, and the room held for your guests.",
    capacity: "By request",
    bestFor: ["Brand dinners", "Milestone celebrations", "Private restaurant evenings", "Hosted receptions"],
    serviceStyle: "A full-evening sequence built with the Maison Noir team around arrival, menu, wine, and finale.",
    diningExperience:
      "The Full Evening turns Maison Noir into a complete private story. The room opens with cocktails, settles into the table, moves through fire-led courses, and closes with dessert and a final pour.",
    cta: "Plan Your Full Evening",
    reservationNote:
      "Private dining request: Full Evening — private restaurant-style experience by request.",
    timeline: ["Arrival", "First Pour", "The Table", "The Menu", "The Finale"],
    media: {
      type: "image",
      src: "/images/MaisonNoir/gallery/interior.webp",
      alt: "Maison Noir dining room prepared for a private evening",
    },
    gallery: [
      {
        src: "/images/MaisonNoir/branding/interior.webp",
        alt: "Maison Noir dining room prepared for the evening",
      },
      {
        src: "/images/MaisonNoir/branding/cocktail.webp",
        alt: "Cocktail service for a private evening",
      },
      {
        src: "/images/MaisonNoir/branding/dessert.webp",
        alt: "Dessert finale for a private dinner",
      },
      {
        src: "/images/MaisonNoir/branding/privateDining.webp",
        alt: "Private dining atmosphere at Maison Noir",
      },
    ],
  },
];

const focusableSelector =
  "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])";

function getFocusableElements(container) {
  if (!container) return [];

  return Array.from(container.querySelectorAll(focusableSelector)).filter(
    (element) =>
      !element.hasAttribute("disabled") &&
      element.getAttribute("aria-hidden") !== "true" &&
      element.offsetParent !== null
  );
}

function VisibleVideo({ src, poster, alt, className = "", paused = false }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return undefined;

    if (paused) {
      video.pause?.();
      return undefined;
    }

    if (typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play?.().catch(() => {});
          return;
        }

        video.pause?.();
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause?.();
    };
  }, [paused]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      className={className}
    />
  );
}

function ExperienceMedia({ media, className = "", paused = false }) {
  if (media.type === "video") {
    return (
      <VisibleVideo
        src={media.src}
        poster={media.poster}
        alt={media.alt}
        paused={paused}
        className={className}
      />
    );
  }

  return (
    <img
      src={media.src}
      alt={media.alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.src = "/images/MaisonNoir/gallery/private-dining-room.webp";
      }}
      className={className}
    />
  );
}

function PrivateDiningExperience({ format, onClose, onRequest, reduce }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;

    if (!panel) return;

    panel.scrollTo({ top: 0, left: 0, behavior: "auto" });
    panel.focus({ preventScroll: true });
  }, [format.id]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = getFocusableElements(panelRef.current);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <motion.div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${format.id}-title`}
      data-maison-scroll-prevent
      onKeyDown={handleKeyDown}
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 isolate h-[100dvh] w-screen overflow-y-auto overscroll-contain bg-[#080604] text-[#F5F2EB]"
      style={{ zIndex: 2147483400, backgroundColor: "#080604" }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 42, scale: 0.985 }}
        animate={reduce ? {} : { opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.99 }}
        transition={{ duration: reduce ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="relative min-h-[100dvh] overflow-hidden bg-[#080604]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[#080604]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_14%,rgba(201,162,91,0.16),transparent_34%),radial-gradient(circle_at_18%_70%,rgba(74,20,24,0.3),transparent_36%)]" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_rgba(0,0,0,0.86)]" />

        <div className="sticky top-0 z-40 border-b border-white/10 bg-[#080604]/95 px-4 py-4 md:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition hover:border-[#C9A25B]/45 hover:text-[#C9A25B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A25B]"
            >
              <ArrowLeft className="h-4 w-4" />
              Private Dining
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${format.title} experience`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/65 transition hover:border-[#C9A25B]/45 hover:text-[#C9A25B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A25B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] bg-[#080604]"
          initial={reduce ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-[10px] uppercase tracking-[0.34em] text-[#C9A25B]">
                {format.eyebrow}
              </p>
              <h2
                id={`${format.id}-title`}
                className="mt-5 font-serif text-[clamp(3.6rem,8vw,8rem)] leading-[0.82] tracking-[-0.06em] text-white"
              >
                {format.heroTitle}
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/62">
                {format.heroCopy}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-[0_60px_150px_-80px_rgba(201,162,91,0.72)]">
                <ExperienceMedia
                  media={format.media}
                  className="h-[24rem] w-full object-cover brightness-105 contrast-105 md:h-[34rem]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 rounded-full border border-[#C9A25B]/24 bg-black/42 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[#C9A25B] backdrop-blur-xl">
                  {format.capacity}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 md:p-8">
              <div className="flex items-center gap-3 text-[#C9A25B]">
                <Users className="h-5 w-5" />
                <p className="text-[10px] uppercase tracking-[0.28em]">Best for</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {format.bestFor.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/62"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C9A25B]">
                  Service style
                </p>
                <p className="mt-3 leading-7 text-white/58">{format.serviceStyle}</p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#C9A25B]/18 bg-[#C9A25B]/8 p-6 md:p-8">
              <div className="flex items-center gap-3 text-[#C9A25B]">
                <Flame className="h-5 w-5" />
                <p className="text-[10px] uppercase tracking-[0.28em]">
                  Dining experience
                </p>
              </div>
              <p className="mt-6 font-serif text-3xl leading-tight text-white md:text-4xl">
                {format.diningExperience}
              </p>
            </div>
          </div>

          {format.timeline?.length ? (
            <div className="mt-12 border-y border-white/10 py-8">
              <div className="grid gap-4 md:grid-cols-5">
                {format.timeline.map((item, index) => (
                  <div key={item} className="border-l border-[#C9A25B]/24 pl-4">
                    <p className="font-serif text-4xl text-[#C9A25B]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/58">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {format.gallery.map((image, index) => (
              <motion.figure
                key={image.src}
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={reduce ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: reduce ? 0 : 0.72,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/35 ${
                  index === 0 && format.gallery.length > 3 ? "md:col-span-2" : ""
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src =
                      "/images/MaisonNoir/gallery/private-dining-room.webp";
                  }}
                  className="h-80 w-full object-cover brightness-105 contrast-105 transition duration-500 hover:scale-[1.02] hover:brightness-110"
                />
              </motion.figure>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-sm leading-7 text-white/48">
              Private dining requests are shaped with the restaurant team. This demo
              passes the selected experience into the existing reservation form without
              confirming availability.
            </p>

            <button
              type="button"
              onClick={() => onRequest(format)}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A25B] px-7 py-4 font-medium text-black transition hover:-translate-y-1 hover:bg-[#e0bd73] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6D38B]"
            >
              {format.cta}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PrivateDining({ onRequestExperience = () => {} }) {
  const ref = useRef(null);
  const openerRef = useRef(null);
  const restoreFocusRef = useRef(true);
  const scrollPositionRef = useRef(0);
  const [activeFormat, setActiveFormat] = useState(null);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();
  const { scrollTo } = useMaisonScroll();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-24, 28]);
  const imageX = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const roomDepth = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.01]);
  const frameLeftX = useTransform(scrollYProgress, [0.05, 0.48], ["0%", "-78%"]);
  const frameRightX = useTransform(scrollYProgress, [0.05, 0.48], ["0%", "78%"]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.42, 0.72], [0.78, 0.42, 0]);
  const copyLift = useTransform(scrollYProgress, [0.2, 0.7], [26, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.58, 0.82], [0, 1]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeFormat || typeof document === "undefined") return undefined;

    const body = document.body;
    const html = document.documentElement;
    const scrollY = scrollPositionRef.current || window.scrollY;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      overscrollBehavior: body.style.overscrollBehavior,
      backgroundColor: body.style.backgroundColor,
    };
    const previousHtmlStyles = {
      overflow: html.style.overflow,
      overscrollBehavior: html.style.overscrollBehavior,
      backgroundColor: html.style.backgroundColor,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    body.style.backgroundColor = "#080604";
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    html.style.backgroundColor = "#080604";

    return () => {
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      body.style.overscrollBehavior = previousBodyStyles.overscrollBehavior;
      body.style.backgroundColor = previousBodyStyles.backgroundColor;
      html.style.overflow = previousHtmlStyles.overflow;
      html.style.overscrollBehavior = previousHtmlStyles.overscrollBehavior;
      html.style.backgroundColor = previousHtmlStyles.backgroundColor;

      window.scrollTo(0, scrollY);

      if (restoreFocusRef.current) {
        openerRef.current?.focus({ preventScroll: true });
      }

      restoreFocusRef.current = true;
    };
  }, [activeFormat]);

  const openFormat = useCallback((format, event) => {
    scrollPositionRef.current = window.scrollY;
    openerRef.current = event.currentTarget;
    restoreFocusRef.current = true;
    setActiveFormat(format);
  }, []);

  const closeFormat = useCallback(() => {
    setActiveFormat(null);
  }, []);

  const requestExperience = useCallback(
    (format) => {
      restoreFocusRef.current = false;
      onRequestExperience(format);
      setActiveFormat(null);

      window.setTimeout(() => {
        const reserve = document.getElementById("reserve");
        if (!reserve) return;

        scrollTo(reserve, {
          offset: 76,
          behavior: reduce ? "auto" : "smooth",
          duration: 0.9,
        });

        window.setTimeout(() => {
          reserve
            .querySelector("textarea, input, button")
            ?.focus({ preventScroll: true });
        }, reduce ? 80 : 720);
      }, reduce ? 0 : 120);
    },
    [onRequestExperience, reduce, scrollTo]
  );

  return (
    <section
      id="private"
      ref={ref}
      className="relative overflow-hidden border-t border-white/10 bg-[#060303] px-6 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-[-180px] top-20 h-[520px] w-[520px] rounded-full bg-[#4A1418]/25 blur-[150px]" />
      <div className="pointer-events-none absolute right-[-180px] bottom-10 h-[520px] w-[520px] rounded-full bg-[#C9A25B]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 34 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#C9A25B]">
              Private Dining
            </p>

            <h2 className="font-serif text-[clamp(4rem,9vw,8rem)] leading-[0.86] tracking-[-0.06em] text-white">
              A room reserved
              <br />
              for the unforgettable.
            </h2>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 34 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-lg leading-8 text-white/58">
              Behind a velvet partition, Maison Noir hosts intimate dinners,
              business evenings, anniversaries, and tasting menus designed
              around the table.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 46, scale: 0.98 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.75rem] border border-white/10 bg-black/40 shadow-[0_60px_140px_-70px_rgba(201,162,91,0.45)] lg:col-span-8"
          >
            <div className="relative h-[560px] overflow-hidden md:h-[640px]">
              <motion.div
                aria-hidden="true"
                style={
                  reduce || activeFormat
                    ? undefined
                    : { x: frameLeftX, opacity: frameOpacity }
                }
                className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-[32%] bg-gradient-to-r from-black via-black/82 to-transparent md:block"
              />

              <motion.div
                aria-hidden="true"
                style={
                  reduce || activeFormat
                    ? undefined
                    : { x: frameRightX, opacity: frameOpacity }
                }
                className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-[32%] bg-gradient-to-l from-black via-black/82 to-transparent md:block"
              />

              <motion.img
                src="/images/MaisonNoir/gallery/private-dining-room.webp"
                alt="Private dining room at Maison Noir"
                style={
                  reduce || activeFormat
                    ? undefined
                    : { scale: roomDepth, x: imageX, y: imageY }
                }
                className="absolute inset-0 h-full w-full object-cover opacity-90 will-change-transform"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/34 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/8 to-black/28" />
              <div className="absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.88)]" />

              <div className="absolute bottom-7 left-7 right-7 md:bottom-10 md:left-10 md:right-10">
                <motion.div
                  style={reduce || activeFormat ? undefined : { y: copyLift }}
                  className="max-w-xl rounded-[2rem] border border-white/10 bg-black/58 p-6 backdrop-blur-xl md:p-7"
                >
                  <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#C9A25B]">
                    The Velvet Room
                  </p>

                  <p className="font-serif text-3xl leading-tight text-white md:text-4xl">
                    Candlelight, cellar pairings, and a table set away from the
                    room.
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 lg:col-span-4">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7"
            >
              <Users className="mb-5 h-5 w-5 text-[#C9A25B]" />
              <div className="font-serif text-6xl leading-none text-white">
                14
              </div>
              <p className="mt-3 text-white/50">Seats in the private room</p>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7"
            >
              <Wine className="mb-5 h-5 w-5 text-[#C9A25B]" />
              <div className="font-serif text-6xl leading-none text-white">
                120+
              </div>
              <p className="mt-3 text-white/50">Cellar-selected pairings</p>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="rounded-[2rem] border border-[#C9A25B]/20 bg-[#C9A25B]/8 p-7"
            >
              <Utensils className="mb-5 h-5 w-5 text-[#C9A25B]" />
              <div className="font-serif text-6xl leading-none text-white">
                3
              </div>
              <p className="mt-3 text-white/50">Private dining formats</p>
            </motion.div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {privateFormats.map((format, index) => (
            <motion.button
              key={format.title}
              type="button"
              onClick={(event) => openFormat(format, event)}
              aria-label={`Explore ${format.title} private dining experience`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              whileHover={reduce ? undefined : { y: -4 }}
              whileTap={reduce ? undefined : { scale: 0.992 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group cursor-pointer overflow-hidden rounded-[2rem] border border-white/10 bg-black/35 text-left transition duration-500 hover:border-[#C9A25B]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A25B]"
            >
              <div className="relative h-72 overflow-hidden border-b border-white/10">
                {format.media.type === "video" ? (
                  <VisibleVideo
                    src={format.media.src}
                    poster={format.media.poster}
                    alt={format.media.alt}
                    paused={Boolean(activeFormat)}
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.02]"
                  />
                ) : (
                  <img
                    src={format.media.src}
                    alt={format.media.alt}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src =
                        "/images/MaisonNoir/gallery/private-dining-room.webp";
                    }}
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.02]"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/18 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

                <p className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/35 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[#C9A25B] backdrop-blur-xl">
                  {format.detail}
                </p>
              </div>

              <div className="p-7">
                <h3 className="font-serif text-3xl leading-tight text-white transition duration-300 group-hover:translate-x-1 group-hover:text-[#F6D38B]">
                  {format.title}
                </h3>

                <p className="mt-4 leading-7 text-white/50">{format.copy}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#C9A25B]/0 transition duration-300 group-hover:text-[#C9A25B] group-focus-visible:text-[#C9A25B]">
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-white/45">
            Private dining is available by request. Our team will help shape the
            evening around the occasion, menu, wine, and pacing of service.
          </p>

          <motion.a
            href="#reserve"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={reduce || activeFormat ? undefined : { opacity: ctaOpacity }}
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A25B] px-7 py-4 font-medium text-black transition hover:-translate-y-1 hover:bg-[#e0bd73]"
          >
            Request Private Dining
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>
      </div>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {activeFormat ? (
                <PrivateDiningExperience
                  key={activeFormat.id}
                  format={activeFormat}
                  onClose={closeFormat}
                  onRequest={requestExperience}
                  reduce={reduce}
                />
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </section>
  );
}
