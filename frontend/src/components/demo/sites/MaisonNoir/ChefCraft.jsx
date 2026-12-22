import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";


const FALLBACK_VISUAL = "/images/MaisonNoir/people/chef.webp";
const CHEF_VIDEO_SRC = "/images/MaisonNoir/videos/chef/chef-steak-flip.mp4";
const CHEF_POSTER_SRC = "/images/MaisonNoir/videos/chef/chef-steak-flip-poster.webp";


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
              src={CHEF_POSTER_SRC}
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
  const videoRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;

    const section = sectionRef.current;
    const video = videoRef.current;

    if (!section || !video) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    let prepared = false;
    let visible = false;

    const prepare = () => {
      if (prepared) return;

      prepared = true;
      video.muted = true;
      video.preload = "auto";
      video.src = CHEF_VIDEO_SRC;
      video.load();
    };

    const syncPlayback = () => {
      if (visible && !document.hidden && !video.error) {
        prepare();

        if (!video.ended) {
          video.play().catch(() => {});
        }
      } else {
        video.pause();
      }
    };

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          prepare();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "600px 0px", threshold: 0 }
    );

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible =
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.15;

        syncPlayback();
      },
      { threshold: [0, 0.15] }
    );

    preloadObserver.observe(section);
    visibilityObserver.observe(section);

    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener(
        "visibilitychange",
        syncPlayback
      );

      video.pause();
      video.removeAttribute("src");
      video.load();
      video.style.opacity = "0";
    };
  }, [reduce]);

  if (reduce) return <StaticChefCraft />;

  return (
    <section
      id="chef"
      ref={sectionRef}
      aria-labelledby="chef-craft-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#040303] text-white"
    >
      <img
        src={CHEF_POSTER_SRC}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        onError={(event) => {
          if (!event.currentTarget.src.endsWith(FALLBACK_VISUAL)) {
            event.currentTarget.src = FALLBACK_VISUAL;
          }
        }}
      />

      <video
        ref={videoRef}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
        poster={CHEF_POSTER_SRC}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover opacity-0 transition-opacity duration-500"
        onPlaying={(event) => {
          event.currentTarget.style.opacity = "1";
        }}
        onError={(event) => {
          event.currentTarget.style.opacity = "0";
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-black/80 via-black/25 to-black/15" />

      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

      <div className="relative z-30 mx-auto w-full max-w-7xl px-6 py-28 md:py-32">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#C9A25B]">
          The Craft
        </p>

        <h2
          id="chef-craft-title"
          className="max-w-2xl font-serif text-[clamp(3.5rem,8.6vw,8.4rem)] leading-[0.86]"
        >
          Fire.
          <br />
          Steel.
          <br />
          Precision.
        </h2>

        <p className="mt-7 max-w-md text-base leading-7 text-white/70 md:text-lg md:leading-8">
          Open flame, steady hands, and a final pass of restraint before
          the room ever sees the plate.
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-10 right-10 z-30 hidden max-w-xs text-right md:block">
        <p className="text-[10px] uppercase tracking-[0.36em] text-[#C9A25B]">
          The Result
        </p>
        <p className="mt-3 font-serif text-3xl text-white">
          Finished over fire.
        </p>
      </div>
    </section>
  );
}
