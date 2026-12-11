"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";

const tabs = ["Problem", "Approach", "Result", "Stack"] as const;
type Tab = (typeof tabs)[number];

function tabFromHash(slug: string): Tab {
  const [section, project, tab] = window.location.hash.replace(/^#\/?/, "").split("/");
  if (section === "projects" && project === slug) {
    return tabs.find((option) => option.toLowerCase() === tab?.toLowerCase()) ?? "Problem";
  }
  return "Problem";
}

export default function CaseStudyTabs({ project, slug }: { project: Project; slug: string }) {
  const [active, setActive] = useState<Tab>("Problem");
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const sync = () => setActive(tabFromHash(slug));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [slug]);

  function select(tab: Tab) {
    setActive(tab);
    const hash = `#projects/${slug}/${tab.toLowerCase()}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
  }

  return (
    <>
      <div role="tablist" aria-label={`${project.name} case study`} className="case-tabs">
        {tabs.map((tab, index) => (
          <button key={tab} ref={(button) => { buttons.current[index] = button; }}
            id={`${slug}-tab-${tab}`} type="button" role="tab"
            aria-selected={active === tab} aria-controls={`${slug}-panel-${tab}`}
            tabIndex={active === tab ? 0 : -1} onClick={() => select(tab)}
            onKeyDown={(event) => {
              const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };
              let next = index;
              if (event.key === "Home") next = 0;
              else if (event.key === "End") next = tabs.length - 1;
              else if (event.key in offsets) next = (index + offsets[event.key] + tabs.length) % tabs.length;
              else return;
              event.preventDefault();
              buttons.current[next]?.focus();
              select(tabs[next]);
            }}>
            {tab}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab} id={`${slug}-panel-${tab}`} role="tabpanel" aria-labelledby={`${slug}-tab-${tab}`}
          hidden={tab !== active} tabIndex={0} className="case-panel">
          {tab === "Stack" ? <p>{project.stack.join(" · ")}</p> : (
            <p>{project[tab.toLowerCase() as "problem" | "approach" | "result"]}</p>
          )}
        </div>
      ))}
    </>
  );
}
