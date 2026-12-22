import { useEffect, useState } from "react";

export default function useVisibleEffects(ref, margin = "0px", threshold = 0) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const target = ref.current;
    if (!target) return undefined;
    let visible = typeof IntersectionObserver === "undefined";
    const sync = () => setActive(visible && !document.hidden);
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      sync();
    }, { rootMargin: margin, threshold });
    observer?.observe(target);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref, margin, threshold]);
  return active;
}
