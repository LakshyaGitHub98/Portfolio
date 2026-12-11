"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";

const Scene = dynamic(() => import("@/three/Scene"), { ssr: false });

export default function SceneWrapper() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let timer = 0;
    const update = () => {
      window.clearTimeout(timer);
      if (media.matches) timer = window.setTimeout(() => setEnabled(true), 250);
      else setEnabled(false);
    };
    update();
    media.addEventListener("change", update);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="story-visual" aria-hidden="true">
      <div className="static-core"><span /></div>
      {enabled && <ErrorBoundary fallback={<></>}><Scene /></ErrorBoundary>}
    </div>
  );
}
