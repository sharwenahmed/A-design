import { useEffect } from "react";

// Attach source near the viewport, play only while actually visible.
export default function useVisibleVideo(ref, src, paused = false) {
  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return undefined;
    let prepared = false;
    let visible = false;
    const prepare = () => {
      if (prepared || paused || document.hidden) return;
      prepared = true;
      video.preload = "metadata";
      video.src = src;
      video.load();
    };
    const sync = () => {
      if (!paused && visible && !document.hidden) {
        prepare();
        if (prepared && video.paused && !video.error) video.play().catch(() => {});
      } else video.pause();
    };
    if (paused) {
      video.pause();
      return undefined;
    }

    const preloadObserver = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) {
        prepare();
        preloadObserver.disconnect();
      }
    }, { rootMargin: "600px 0px" });
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.08;
      sync();
    }, { threshold: [0, 0.08] });
    preloadObserver?.observe(video);
    observer?.observe(video);
    if (!observer) { visible = true; sync(); }
    document.addEventListener("visibilitychange", sync);
    return () => {
      preloadObserver?.disconnect();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
      if (prepared) {
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [ref, src, paused]);
}
