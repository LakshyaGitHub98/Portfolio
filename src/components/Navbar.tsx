"use client";

import { useEffect, useRef, useState } from "react";
import { chapterLinks, sections } from "@/data/sections";
import ResumeExport from "@/components/ResumeExport";

export default function Navbar() {
  const [active, setActive] = useState<string>("hero");
  const progress = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.current?.style.setProperty("--progress", String(ratio));
      let section: string = "hero";
      for (const element of elements) {
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          section = element.id;
        }
      }
      setActive(ratio >= 0.999 ? "contact" : section === "stack" ? "engineering" : section);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const links = chapterLinks.map(({ id, label }) => (
    <li key={id}>
      <a href={`#${id}`} aria-current={active === id ? "location" : undefined}
        onClick={() => { if (menu.current) menu.current.open = false; }}>
        {label}
      </a>
    </li>
  ));

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="site-nav">
        <a className="wordmark" href="#hero">Lakshya<span>.</span></a>
        <ul className="desktop-links">{links}</ul>
        <div className="nav-actions">
          <ResumeExport compact />
          <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
            if (event.key === "Escape" && menu.current?.open) {
              menu.current.open = false;
              menu.current.querySelector("summary")?.focus();
            }
          }}>
            <summary>Menu</summary>
            <ul>{links}</ul>
          </details>
        </div>
      </nav>
      <div className="reading-progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
