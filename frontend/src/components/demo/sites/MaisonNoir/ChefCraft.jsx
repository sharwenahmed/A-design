import React, { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 120;
const FRAME_BASE_PATH = "/images/MaisonNoir/chef-scroll";
const STRONG_FRAME = `${FRAME_BASE_PATH}/frame-0060.webp`;
const FALLBACK_VISUAL = "/images/MaisonNoir/people/chef.webp";

function getFrameSrc(index) {
  return `${FRAME_BASE_PATH}/frame-${String(index + 1).padStart(4, "0")}.webp`;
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
              src={STRONG_FRAME}
              alt="Maison Noir open-flame cooking sequence"
              onError={(event) => {
                event.currentTarget.src = FALLBACK_VISUAL;
              }}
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
  const canvasRef = useRef(null);
  const fallbackVisualRef = useRef(null);
  const introRef = useRef(null);
  const resultRef = useRef(null);
  const progressFillRef = useRef(null);
  const framesRef = useRef([]);
  const fallbackImageRef = useRef(null);
  const requestedFrameRef = useRef(0);
  const currentFrameRef = useRef(-1);
  const lastValidFrameRef = useRef(-1);
  const hasRenderedFrameRef = useRef(false);
  const resizeFrameRef = useRef(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (reduce || typeof window === "undefined") return undefined;

    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) return undefined;

    const context2d = canvas.getContext("2d", { alpha: false });
    if (!context2d) return undefined;

    let disposed = false;
    let context;
    const timeoutIds = [];
    const idleIds = [];
    const clamp = gsap.utils.clamp(0, 1);

    const hideFallbackVisual = () => {
      if (fallbackVisualRef.current) {
        fallbackVisualRef.current.style.opacity = "0";
      }
    };

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      return { width, height };
    };

    const drawImageCover = (image) => {
      if (!image || !image.naturalWidth || !image.naturalHeight) return false;

      const { width, height } = syncCanvasSize();
      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = width / height;
      let sourceWidth = image.naturalWidth;
      let sourceHeight = image.naturalHeight;
      let sourceX = 0;
      let sourceY = 0;

      if (imageRatio > canvasRatio) {
        sourceWidth = image.naturalHeight * canvasRatio;
        sourceX = (image.naturalWidth - sourceWidth) / 2;
      } else {
        sourceHeight = image.naturalWidth / canvasRatio;
        sourceY = (image.naturalHeight - sourceHeight) / 2;
      }

      context2d.imageSmoothingEnabled = true;
      context2d.imageSmoothingQuality = "high";
      context2d.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        width,
        height
      );

      hasRenderedFrameRef.current = true;
      hideFallbackVisual();
      return true;
    };

    const drawFallbackImage = () => {
      if (fallbackImageRef.current?.complete) {
        drawImageCover(fallbackImageRef.current);
        return;
      }

      const fallbackImage = new Image();
      fallbackImage.decoding = "async";
      fallbackImage.onload = () => {
        if (!disposed && !hasRenderedFrameRef.current) {
          drawImageCover(fallbackImage);
        }
      };
      fallbackImage.src = FALLBACK_VISUAL;
      fallbackImageRef.current = fallbackImage;
    };

    const loadFrame = (index) => {
      if (index < 0 || index >= FRAME_COUNT) return null;

      const existing = framesRef.current[index];
      if (existing) return existing;

      const entry = {
        image: new Image(),
        loaded: false,
        failed: false,
      };

      entry.image.decoding = "async";
      entry.image.onload = () => {
        if (disposed) return;

        entry.loaded = true;

        const shouldDraw =
          requestedFrameRef.current === index ||
          (!hasRenderedFrameRef.current && index === 0);

        if (shouldDraw) {
          drawFrame(index);
        }
      };
      entry.image.onerror = () => {
        entry.failed = true;

        if (!hasRenderedFrameRef.current && index === 0) {
          drawFallbackImage();
        }
      };
      entry.image.src = getFrameSrc(index);
      framesRef.current[index] = entry;

      return entry;
    };

    const preloadNearbyFrames = (index) => {
      for (let offset = 1; offset <= 4; offset += 1) {
        loadFrame(index + offset);
        loadFrame(index - offset);
      }
    };

    const drawFrame = (index) => {
      const entry = loadFrame(index);
      preloadNearbyFrames(index);

      if (!entry?.loaded || entry.failed) return false;

      const drew = drawImageCover(entry.image);
      if (drew) {
        currentFrameRef.current = index;
        lastValidFrameRef.current = index;
      }

      return drew;
    };

    const scheduleIdle = (callback) => {
      if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(callback, { timeout: 1200 });
        idleIds.push(id);
        return;
      }

      const id = window.setTimeout(
        () => callback({ timeRemaining: () => 16 }),
        24
      );
      timeoutIds.push(id);
    };

    const preloadRange = (start, end, delay = 0) => {
      const timeoutId = window.setTimeout(() => {
        let index = start;

        const pump = (deadline) => {
          if (disposed) return;

          let loadedThisTurn = 0;
          while (
            index < end &&
            (loadedThisTurn < 6 || deadline.timeRemaining() > 4)
          ) {
            loadFrame(index);
            index += 1;
            loadedThisTurn += 1;
          }

          if (index < end) {
            scheduleIdle(pump);
          }
        };

        scheduleIdle(pump);
      }, delay);

      timeoutIds.push(timeoutId);
    };

    const updateVisualProgress = (progress) => {
      const nextProgress = clamp(progress);
      const frameIndex = Math.round(nextProgress * (FRAME_COUNT - 1));

      requestedFrameRef.current = frameIndex;

      if (frameIndex !== currentFrameRef.current || !hasRenderedFrameRef.current) {
        drawFrame(frameIndex);
      }

      if (introRef.current) {
        const introVisibility = 1 - clamp((nextProgress - 0.12) / 0.08);
        gsap.set(introRef.current, {
          autoAlpha: introVisibility,
          y: -26 * (1 - introVisibility),
        });
      }

      if (resultRef.current) {
        const resultVisibility = clamp((nextProgress - 0.9) / 0.08);
        gsap.set(resultRef.current, {
          autoAlpha: resultVisibility,
          y: 16 * (1 - resultVisibility),
        });
      }

      if (progressFillRef.current) {
        gsap.set(progressFillRef.current, {
          scaleX: nextProgress,
        });
      }
    };

    const scheduleResizeDraw = () => {
      if (resizeFrameRef.current) {
        window.cancelAnimationFrame(resizeFrameRef.current);
      }

      resizeFrameRef.current = window.requestAnimationFrame(() => {
        resizeFrameRef.current = null;

        const frameToDraw =
          lastValidFrameRef.current >= 0
            ? lastValidFrameRef.current
            : requestedFrameRef.current;

        drawFrame(frameToDraw);
      });
    };

    loadFrame(0);
    preloadRange(1, 20, 80);
    preloadRange(20, 60, 360);
    preloadRange(60, FRAME_COUNT, 900);

    window.addEventListener("resize", scheduleResizeDraw, { passive: true });

    context = gsap.context(() => {
      gsap.set(progressFillRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });
      gsap.set(resultRef.current, { autoAlpha: 0, y: 16 });

      ScrollTrigger.create({
        id: "maison-chef-frame-sequence",
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => updateVisualProgress(self.progress),
        onRefresh: (self) => updateVisualProgress(self.progress),
      });
    }, section);

    updateVisualProgress(0);

    return () => {
      disposed = true;
      window.removeEventListener("resize", scheduleResizeDraw);

      timeoutIds.forEach((id) => window.clearTimeout(id));

      if ("cancelIdleCallback" in window) {
        idleIds.forEach((id) => window.cancelIdleCallback(id));
      }

      if (resizeFrameRef.current) {
        window.cancelAnimationFrame(resizeFrameRef.current);
      }

      framesRef.current = [];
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
      className="relative h-[190vh] overflow-visible bg-[#040303] text-white md:h-[220vh] xl:h-[260vh]"
      aria-labelledby="chef-craft-title"
    >
      <div className="sticky top-0 h-[100dvh] min-h-screen overflow-hidden bg-[#040303]">
        <img
          ref={fallbackVisualRef}
          src={getFrameSrc(0)}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-100 transition-opacity duration-500"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_VISUAL;
          }}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 z-10 h-full w-full"
        />

        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-black/36 via-black/10 to-black/28" />
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/34 via-transparent to-black/16" />
        <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_52%_48%,transparent_0%,rgba(0,0,0,0.12)_60%,rgba(0,0,0,0.58)_100%)]" />
        <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_68%_58%,rgba(201,162,91,0.16),transparent_30%),linear-gradient(90deg,rgba(74,20,24,0.16),transparent_45%,rgba(201,162,91,0.08))]" />

        <div
          ref={introRef}
          className="pointer-events-none relative z-30 flex h-full items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-6 pb-10">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#C9A25B]">
              The Craft
            </p>

            <h2
              id="chef-craft-title"
              className="max-w-2xl font-serif text-[clamp(4rem,8.6vw,8.4rem)] leading-[0.86]"
            >
              Fire.
              <br />
              Steel.
              <br />
              Precision.
            </h2>

            <p className="mt-7 max-w-md text-base leading-7 text-white/60 md:text-lg md:leading-8">
              Open flame, steady hands, and a final pass of restraint before
              the room ever sees the plate.
            </p>
          </div>
        </div>

        <div
          ref={resultRef}
          className="pointer-events-none absolute right-6 top-28 z-30 hidden max-w-xs text-right md:block"
        >
          <p className="text-[10px] uppercase tracking-[0.36em] text-[#C9A25B]">
            The Result
          </p>
          <p className="mt-3 font-serif text-3xl leading-tight text-white">
            Finished over fire.
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-6 right-6 z-30 md:bottom-10">
          <div className="mx-auto flex max-w-7xl items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-white/42">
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
    </section>
  );
}
