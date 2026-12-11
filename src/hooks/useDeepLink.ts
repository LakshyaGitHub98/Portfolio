"use client";

import { useEffect } from "react";

export function useDeepLink() {
  useEffect(() => {
    let frame = 0;
    function navigate() {
      cancelAnimationFrame(frame);
      const [section, slug] = window.location.hash.replace(/^#\/?/, "").split("/");
      if (section !== "projects" || !slug) return;
      const card = document.getElementById(`project-${slug}`);
      if (!card) return;
      const details = card.querySelector<HTMLDetailsElement>("details.case-study");
      if (details) details.open = true;
      frame = requestAnimationFrame(() => card.scrollIntoView({ block: "start", behavior: "instant" }));
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);
}
