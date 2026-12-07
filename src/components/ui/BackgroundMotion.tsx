"use client";

import { useEffect, useState } from "react";

export function BackgroundMotion() {
  const [paused, setPaused] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setSystemReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    let saved = false;
    try {
      saved = localStorage.getItem("club-background-motion") === "paused";
    } catch {}
    setPaused(saved);
    document.documentElement.toggleAttribute("data-pause-field", saved);
    return () => media.removeEventListener("change", sync);
  }, []);
  if (systemReduced) return null;
  return (
    <button
      type="button"
      className="ambient-toggle"
      aria-pressed={paused}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        document.documentElement.toggleAttribute("data-pause-field", next);
        try {
          localStorage.setItem(
            "club-background-motion",
            next ? "paused" : "on",
          );
        } catch {}
      }}
    >
      {paused ? "恢复背景动效" : "暂停背景动效"}
    </button>
  );
}
