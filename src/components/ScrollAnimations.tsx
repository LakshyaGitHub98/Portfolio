"use client";

import { useEffect } from "react";

export default function ScrollAnimations() {
  useEffect(() => {
    const work = document.querySelector(".more-work");
    if (!work || !("IntersectionObserver" in window)) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      void import("@/animations/scroll")
        .then(({ buildScrollAnimations }) => {
          if (!disposed) cleanup = buildScrollAnimations();
        })
        .catch(() => {
          // The project visuals remain visible if the motion module fails to load.
        });
    }, { rootMargin: "0px 0px 180px" });

    observer.observe(work);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);
  return null;
}
