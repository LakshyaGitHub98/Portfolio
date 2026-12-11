"use client";

import { useEffect, useRef, useState } from "react";
import { sections } from "@/data/sections";

export default function CommandBar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const filtered = sections.filter(({ id, label }) =>
    `${id} ${label}`.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || dialog.current?.open) return;
      if (event.target instanceof HTMLElement && (event.target.matches("input, textarea, select") || event.target.isContentEditable)) return;
      event.preventDefault();
      dialog.current?.showModal();
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <dialog className="jump-dialog" ref={dialog} aria-labelledby="jump-title" onClose={() => setQuery("")}>
      <div className="flex items-center justify-between gap-4">
        <h2 id="jump-title">Jump to section</h2>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </div>
      <input aria-label="Filter sections" placeholder="Filter sections" value={query} autoFocus
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && filtered[0]) {
            dialog.current?.close();
            window.location.hash = filtered[0].id;
          }
        }} />
      <ul>
        {filtered.map(({ id, label }) => (
          <li key={id}><a href={`#${id}`} onClick={() => dialog.current?.close()}>{label}</a></li>
        ))}
      </ul>
      {!filtered.length && <p>No matching sections</p>}
    </dialog>
  );
}
