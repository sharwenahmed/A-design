import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { menuItems } from "./FullMenu";

const cardShapes = [
  {
    mobileShape: "aspect-[16/10]",
    width: "clamp(5.6rem, 6.6vw, 8.8rem)",
    height: "clamp(3.5rem, 4.4vw, 5.6rem)",
  },
  {
    mobileShape: "aspect-[4/5]",
    width: "clamp(4.45rem, 5.2vw, 6.9rem)",
    height: "clamp(5.65rem, 6.7vw, 8.8rem)",
  },
  {
    mobileShape: "aspect-[16/9]",
    width: "clamp(5.9rem, 7vw, 9.4rem)",
    height: "clamp(3.35rem, 4vw, 5.3rem)",
  },
  {
    mobileShape: "aspect-square",
    width: "clamp(4.9rem, 5.8vw, 7.6rem)",
    height: "clamp(4.9rem, 5.8vw, 7.6rem)",
  },
];

const buildRunwayLayout = (index, total) => {
  const itemsPerRing = 5;
  const ringCount = Math.ceil(total / itemsPerRing);
  const ring = Math.floor(index / itemsPerRing);
  const slot = index % itemsPerRing;
  const ringProgress = ringCount <= 1 ? 0 : ring / (ringCount - 1);
  const angle = (slot / itemsPerRing) * Math.PI * 2 + ring * 0.76 - Math.PI / 2;
  const side = Math.cos(angle);
  const depth = Math.sin(angle);
  const shape = cardShapes[index % cardShapes.length];
  const cone = 0.38 + ringProgress * 0.62;
  const radiusX = 260 + cone * 320 + (slot % 2) * 20;
  const radiusZ = 90 + cone * 190;
  const ySpan = 720;

  return {
    ...shape,
    x: side * radiusX + depth * 24,
    y:
      -ySpan / 2 +
      ringProgress * ySpan +
      depth * 34 +
      (slot % 2 === 0 ? -12 : 12),
    z: depth * radiusZ - 300,
    scale: 0.82 + Math.max(depth, 0) * 0.12 + ringProgress * 0.035,
    layer: Math.round((depth + 1) * 100) + ring,
    rotateX: ((slot % 3) - 1) * 1.2,
    rotateY: -side * 24 + depth * 6,
    rotateZ: ((slot % 4) - 1.5) * 1.1,
    scrollX: Math.cos(angle + Math.PI / 2) * (56 + ringProgress * 32),
    scrollY: (0.5 - ringProgress) * 92 + Math.sin(angle * 2) * 14,
    scrollZ: 74 + Math.cos(angle * 1.25) * 32,
    scrollRotY: -side * 16 + depth * 8,
    scrollRotZ: ((slot % 3) - 1) * 1.8,
  };
};

const smoothFocus = (value) => value * value * (3 - 2 * value);

const getFocusAmount = (index, activePosition) => {
  const distance = Math.abs(index - activePosition);

  if (distance <= 0.2) return 1;
  if (distance >= 1.08) return 0;

  return smoothFocus(1 - (distance - 0.2) / 0.88);
};

const menuEntries = Object.entries(menuItems).flatMap(([category, items]) =>
  items.map(([title, price, description, image]) => ({
    category,
    title,
    price,
    description,
    image,
  }))
);

const foodFilms = menuEntries.map((item, index) => ({
  ...item,
  ...buildRunwayLayout(index, menuEntries.length),
  id: `${item.category}-${item.title}`,
  number: String(index + 1).padStart(2, "0"),
  eyebrow: item.category,
}));

const thumbnailFor = (image) =>
  image.replace("/menu/", "/menu/runway-thumbnails/");

const clamp = (value) => Math.min(1, Math.max(0, value));

const emberParticles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${5 + ((index * 11) % 90)}%`,
  delay: index * 0.26,
  duration: 7 + (index % 7),
  size: index % 5 === 0 ? "h-1.5 w-1.5" : "h-1 w-1",
}));

function DesktopVortexCard({ film, index, setCardRef, effectsActive }) {
  const showShine = index % 4 === 0;

  return (
    <article
      ref={(element) => setCardRef(element, index)}
      className="absolute left-1/2 top-1/2"
      style={{
        width: film.width,
        height: film.height,
        backfaceVisibility: "hidden",
        zIndex: film.layer,
        transformStyle: "preserve-3d",
        transform: `translate3d(calc(-50% + ${film.x}px), calc(-50% + ${film.y}px), ${film.z}px) rotateX(${film.rotateX}deg) rotateY(${film.rotateY}deg) rotateZ(${film.rotateZ}deg) scale(${film.scale})`,
      }}
    >
      <div className="group relative h-full w-full overflow-hidden rounded-[6px] border border-[#C9A25B]/30 bg-[#090604]/75 shadow-[0_30px_86px_-58px_rgba(201,162,91,0.85),0_18px_60px_-52px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.04]">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,91,0.12),transparent_68%)]" />
        <div className="pointer-events-none absolute -inset-px z-20 rounded-[6px] border border-white/[0.05]" />
        <div className="pointer-events-none absolute inset-[0.42rem] z-20 rounded-[4px] border border-[#C9A25B]/16" />

        {film.video ? (
          <video
            src={film.video}
            autoPlay={effectsActive}
            muted
            loop
            playsInline
            preload={effectsActive ? "metadata" : "none"}
            className="relative z-10 h-full w-full object-cover opacity-90 brightness-[0.92] contrast-[1.08] saturate-[0.86] transition [transition-duration:1800ms] group-hover:scale-[1.035] group-hover:opacity-100 group-hover:saturate-100"
          />
        ) : (
          <img
            src={thumbnailFor(film.image)}
            onError={(event) => {
              if (event.currentTarget.getAttribute("src") !== film.image) event.currentTarget.src = film.image;
            }}
            alt=""
            loading="lazy"
            decoding="async"
            className="relative z-10 h-full w-full object-cover opacity-90 brightness-[0.92] contrast-[1.08] saturate-[0.86] transition [transition-duration:1800ms] group-hover:scale-[1.035] group-hover:opacity-100 group-hover:saturate-100"
          />
        )}

        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/82 via-black/10 to-black/34" />
        <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_55%,transparent,rgba(0,0,0,0.52)_82%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-white/[0.08] to-transparent opacity-50" />

        {showShine && effectsActive ? (
          <motion.div
            initial={{ x: "-130%", opacity: 0 }}
            animate={{ x: "140%", opacity: [0, 0.28, 0] }}
            transition={{
              duration: 4.8 + index * 0.2,
              delay: index * 0.42,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-[-45%] z-30 w-[48%] rotate-[13deg] bg-gradient-to-r from-transparent via-white/14 to-transparent blur-xl"
          />
        ) : null}

      </div>
    </article>
  );
}

function DesktopSpotlightCard({ setSpotlightRef, setSpotlightImageRef }) {
  return (
    <article
      ref={setSpotlightRef}
      className="pointer-events-none absolute left-1/2 top-1/2 z-50 h-[min(56vh,34rem,92%)] w-[min(58vw,46rem)] isolate overflow-hidden rounded-[8px] border border-[#C9A25B]/36 bg-[#050302] opacity-0 shadow-[0_55px_170px_-60px_rgba(201,162,91,0.95),0_30px_100px_-55px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.06] "
      style={{
        transform: "translate3d(-50%, -50%, 0) scale(0.92)",
      }}
    >
      <div className="pointer-events-none absolute inset-[0.55rem] z-20 rounded-[5px] border border-[#C9A25B]/18" />

      <img
        ref={setSpotlightImageRef}
        src={thumbnailFor(foodFilms[0].image)}
        alt=""
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/[0.05] via-transparent to-transparent" />
    </article>
  );
}

function MobileFilmCard({ film }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0.65, y: 24 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,91,0.1),transparent_72%)]" />

      <div
        className={`relative overflow-hidden border border-[#C9A25B]/22 bg-black/40 shadow-[0_45px_120px_-70px_rgba(201,162,91,0.75)] ${film.mobileShape}`}
      >
        <div className="pointer-events-none absolute inset-3 z-20 border border-[#C9A25B]/16" />

        {film.video ? (
          <video
            src={film.video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover opacity-95"
          />
        ) : (
          <img
            src={film.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-95"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/12 to-black/18" />

        <div className="absolute bottom-5 left-5 right-5">
          <p className="mb-3 text-[9px] uppercase tracking-[0.38em] text-[#C9A25B]/78">
            {film.number} / {film.eyebrow}
          </p>

          <h3 className="font-serif text-5xl leading-[0.82] tracking-[-0.07em] text-white">
            {film.title}
          </h3>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-white/52">
        {film.description}
      </p>
    </motion.article>
  );
}

export function FoodFilmRunway() {
  const sectionRef = useRef(null);
  const vortexRef = useRef(null);
  const centerTextRef = useRef(null);
  const subTextRef = useRef(null);
  const progressFillRef = useRef(null);
  const progressLabelRef = useRef(null);
  const cardRefs = useRef([]);
  const spotlightRef = useRef(null);
  const spotlightImageRef = useRef(null);
  const [isDesktopRunway, setIsDesktopRunway] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(min-width: 1280px)").matches
  );
  const [runwayEffectsActive, setRunwayEffectsActive] = useState(false);

  const reduce = useReducedMotion();
  const desktopMotion = isDesktopRunway && !reduce;

  const setCardRef = (element, index) => {
    cardRefs.current[index] = element;
  };

  const setSpotlightRef = (element) => {
    spotlightRef.current = element;
  };

  const setSpotlightImageRef = (element) => {
    spotlightImageRef.current = element;
  };

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    const syncRunwayMode = () => {
      setIsDesktopRunway(mediaQuery.matches);
    };

    syncRunwayMode();
    mediaQuery.addEventListener?.("change", syncRunwayMode);

    return () => {
      mediaQuery.removeEventListener?.("change", syncRunwayMode);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !desktopMotion) return undefined;
    const stage = section.firstElementChild;
    if (typeof IntersectionObserver === "undefined") {
      setRunwayEffectsActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setRunwayEffectsActive(entry.isIntersecting);
    }, { rootMargin: "120px 0px", threshold: 0 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [desktopMotion]);

  useLayoutEffect(() => {
    if (!desktopMotion) return undefined;

    const section = sectionRef.current;
    const stage = section.firstElementChild;
    const vortex = vortexRef.current;
    const spotlight = spotlightRef.current;
    const image = spotlightImageRef.current;
    const cards = foodFilms.map((_, index) => cardRefs.current[index]);
    if (!vortex || !spotlight || !image || cards.some((card) => !card)) return undefined;

    let frame = null;
    let lastProgress = -1;
    let isAway = false;
    let activeIndex = -1;
    let detailTimer;
    let detailImage;
    let disposed = false;
    let start = 0;
    let travel = 1;

    const showSpotlight = (index) => {
      if (index === activeIndex) return;
      activeIndex = index;
      window.clearTimeout(detailTimer);
      if (detailImage) {
        detailImage.onload = null;
        detailImage.onerror = null;
        detailImage = null;
      }

      const fullSource = foodFilms[index].image;
      image.src = thumbnailFor(fullSource);

      // Upgrade only a dish the visitor actually pauses on. The small image is
      // shared with the surrounding cards, so the spotlight has a fast fallback.
      detailTimer = window.setTimeout(() => {
        const candidate = new window.Image();
        detailImage = candidate;
        candidate.decoding = "async";
        candidate.onload = async () => {
          try { await candidate.decode?.(); } catch {}
          if (!disposed && activeIndex === index && detailImage === candidate) {
            image.src = fullSource;
          }
        };
        candidate.src = fullSource;
      }, 100);
    };

    const render = (progress) => {
      if (progress === lastProgress) return;
      lastProgress = progress;
      const rotationY = -360 * progress;
      const rotationX = -5 + 3 * progress;
      const radiansY = rotationY * Math.PI / 180;
      const radiansX = rotationX * Math.PI / 180;
      const vortexY = 92 - 58 * progress;
      const focusDepth = 540;
      const focusX = -Math.sin(radiansY) * focusDepth;
      const focusY = (Math.sin(radiansX) * focusDepth - vortexY) / Math.cos(radiansX);
      const focusZ = Math.cos(radiansY) * focusDepth;
      const textIn = clamp((progress + 0.05) / 0.1);
      const textOut = clamp((progress - 0.08) / 0.14);
      const focusProgress = clamp((progress - 0.2) / (0.96 - 0.2));
      const focusStrength = clamp((progress - 0.18) / 0.08);
      const position = focusProgress * (foodFilms.length - 1);
      const index = Math.round(position);
      const spotlightFocus = getFocusAmount(index, position) * focusStrength;

      vortex.style.transform = `perspective(2800px) translate3d(0, ${vortexY}px, ${-500 + 160 * progress}px) rotateY(${rotationY}deg) rotateX(${rotationX}deg) scale(${1 + 0.1 * progress})`;
      cards.forEach((card, i) => {
        const film = foodFilms[i];
        const focus = getFocusAmount(i, position) * focusStrength;
        const rest = 1 - focus;
        const x = (film.x + film.scrollX * progress) * rest + focusX * focus;
        const y = (film.y + film.scrollY * progress) * rest + focusY * focus;
        const z = (film.z + film.scrollZ * progress) * rest + focusZ * focus;
        const rx = film.rotateX * rest - rotationX * focus;
        const ry = (film.rotateY + film.scrollRotY * progress) * rest - rotationY * focus;
        const rz = (film.rotateZ + film.scrollRotZ * progress) * rest;
        const scale = film.scale + (3.05 - film.scale) * focus;
        card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotate(${rz}deg) rotateY(${ry}deg) rotateX(${rx}deg) scale(${scale})`;
        card.style.opacity = String(0.74 + focus * 0.24);
        card.style.zIndex = String(Math.round(film.layer + focus * 1000));
      });

      spotlight.style.opacity = String(Math.pow(spotlightFocus, 1.7));
      spotlight.style.transform = `translate3d(-50%, -50%, 0) scale(${0.94 + spotlightFocus * 0.06})`;
      if (spotlightFocus > 0) showSpotlight(index);
      centerTextRef.current.style.opacity = String(textIn * (1 - textOut));
      centerTextRef.current.style.transform = `translateY(${38 * (1 - textIn) - 54 * textOut}px) scale(${1 - 0.08 * textOut})`;
      subTextRef.current.style.opacity = String(textIn * (1 - textOut * 0.95));
      subTextRef.current.style.transform = `translateY(${26 * (1 - textIn) - 34 * textOut}px)`;
      progressFillRef.current.style.transform = `scaleX(${progress})`;
      progressFillRef.current.style.opacity = String(0.48 + progress * 0.52);
      const label = `${Math.round(progress * 100).toString().padStart(2, "0")}%`;
      if (progressLabelRef.current.textContent !== label) progressLabelRef.current.textContent = label;
    };

    const update = () => {
      frame = null;
      const y = window.scrollY;
      if (document.hidden || (lastProgress >= 0 &&
        (y < start - window.innerHeight || y > start + travel + window.innerHeight * 2))) {
        window.clearTimeout(detailTimer);
        isAway = true;
        return;
      }
      if (isAway) { lastProgress = -1; activeIndex = -1; isAway = false; }
      render(clamp((y - start) / travel));
    };
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    const measure = () => {
      const rect = section.getBoundingClientRect();
      start = rect.top + window.scrollY;
      travel = Math.max(1, rect.height - stage.offsetHeight);
      schedule();
    };

    spotlight.style.zIndex = "1000";
    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);
    document.addEventListener("visibilitychange", schedule);
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(section);
    resizeObserver?.observe(document.body);

    return () => {
      disposed = true;
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.clearTimeout(detailTimer);
      if (detailImage) detailImage.onload = null;
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [desktopMotion]);

  return (
    <section
      id="food-film-runway"
      ref={sectionRef}
      className={`relative bg-[#050302] ${desktopMotion ? "h-[500svh]" : ""}`}
    >
      {/* XL screen 3D vortex */}
      {desktopMotion ? (
      <div className="sticky top-0 isolate h-[100svh] overflow-hidden bg-[#050302]">
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, scaleX: 0.7 }}
          whileInView={reduce ? {} : { opacity: 1, scaleX: 1 }}
          viewport={{ once: false, amount: 0.55 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-40 origin-center bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,162,91,0.18),rgba(74,20,24,0.2)_30%,transparent_70%)]"
        />
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={reduce ? {} : { opacity: 0.9, y: 0 }}
          viewport={{ once: false, amount: 0.82 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-52 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,162,91,0.16),rgba(5,3,2,0.7)_46%,#050302_78%)]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(201,162,91,0.14),transparent_42%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_70%,rgba(74,20,24,0.32),transparent_34%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_86%_20%,rgba(119,63,139,0.16),transparent_34%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060403] via-transparent to-[#050302]" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_210px_rgba(0,0,0,0.98)]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-black/70 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute left-1/2 top-[52%] z-10 h-[28rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 rotate-[-5deg] bg-gradient-to-r from-transparent via-[#C9A25B]/[0.08] to-transparent blur-3xl" />
        <div className="pointer-events-none absolute inset-x-10 top-12 z-20 h-px bg-gradient-to-r from-transparent via-[#C9A25B]/24 to-transparent" />
        <div className="pointer-events-none absolute inset-x-10 bottom-12 z-20 h-px bg-gradient-to-r from-transparent via-[#C9A25B]/18 to-transparent" />

        {!reduce &&
          runwayEffectsActive &&
          emberParticles.map((particle) => (
            <motion.span
              key={particle.id}
              className={`pointer-events-none absolute bottom-[-4rem] rounded-full bg-[#C9A25B]/55 blur-[1px] ${particle.size}`}
              style={{ left: particle.left }}
              animate={{
                y: ["0vh", "-110vh"],
                x: [0, particle.id % 2 === 0 ? 22 : -22, 0],
                opacity: [0, 0.3, 0.1, 0],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

        <div className="absolute bottom-7 left-8 right-8 z-40 grid grid-cols-[auto_1fr_auto] items-center gap-5 text-[10px] uppercase tracking-[0.32em] text-white/34">
          <span>Scroll to rotate</span>
          <div
            className="h-px overflow-hidden bg-white/10"
            aria-hidden="true"
          >
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#C9A25B]/25 via-[#F1D38A]/80 to-[#C9A25B]/25"
            />
          </div>
          <div className="flex items-center gap-3 text-right">
            <span
              ref={progressLabelRef}
              className="min-w-[3rem] text-[#C9A25B]/70"
            >
              00%
            </span>
            <span className="text-white/30">One full turn</span>
          </div>
        </div>

        <div
          className="absolute inset-x-0 top-[7.5rem] bottom-16 z-30 overflow-clip"
          style={{
            perspective: "2800px",
            perspectiveOrigin: "50% 56%",
          }}
        >
          <div
            ref={vortexRef}
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {foodFilms.map((film, index) => (
              <DesktopVortexCard
                key={film.id}
                film={film}
                index={index}
                setCardRef={setCardRef}
                effectsActive={runwayEffectsActive}
              />
            ))}
          </div>

          <DesktopSpotlightCard
            setSpotlightRef={setSpotlightRef}
            setSpotlightImageRef={setSpotlightImageRef}
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-[7.5rem] bottom-16 z-20 flex items-center justify-center px-6 text-center">
          <div className="max-w-5xl">
            <p
              ref={subTextRef}
              className="mb-7 text-xs uppercase tracking-[0.54em] text-[#C9A25B]"
            >
              Food Film Runway
            </p>

            <h2
              ref={centerTextRef}
              className="font-serif text-[clamp(4rem,8vw,8.5rem)] leading-[0.78] tracking-[-0.085em] text-[#F7F0E7] [text-shadow:0_32px_90px_rgba(0,0,0,0.82)]"
            >
              The night moves
              <br />
              around the flame.
            </h2>
          </div>
        </div>
      </div>
      ) : null}

      {/* Below XL: clean cinematic stack */}
      {!desktopMotion ? (
      <div className="relative bg-[#050302] px-6 py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgba(201,162,91,0.1),transparent_34%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_46%,rgba(74,20,24,0.28),transparent_36%)]" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.96)]" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-20 text-center"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.5em] text-[#C9A25B]">
              Food Film Runway
            </p>

            <h2 className="font-serif text-[clamp(4rem,10vw,7rem)] leading-[0.82] tracking-[-0.075em] text-white">
              The night moves around the flame.
            </h2>

            <p className="mx-auto mt-6 max-w-sm text-sm uppercase leading-relaxed tracking-[0.18em] text-white/42">
              A cinematic sequence of fire, texture, plating, and silence.
            </p>
          </motion.div>

          <div className="space-y-24">
            {foodFilms.map((film, index) => (
              <MobileFilmCard key={film.id} film={film} index={index} />
            ))}
          </div>
        </div>
      </div>
      ) : null}
    </section>
  );
}

export default FoodFilmRunway;
