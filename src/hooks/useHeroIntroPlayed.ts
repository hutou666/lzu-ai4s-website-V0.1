"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ENTRY_DURATION,
  INTRO_SESSION_KEY,
  INTRO_REPLAY_EVENT,
  type EntryPhase,
} from "@/components/hero/heroIntroConfig";
import { useSystemReducedMotion } from "./useReducedMotion";

export function useHeroIntroPlayed() {
  const [phase, setPhase] = useState<EntryPhase>("home");
  const [started, setStarted] = useState(0);
  const reduced = useSystemReducedMotion();

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "played");
    } catch {}
    setPhase("home");
  }, []);

  const play = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setStarted(performance.now());
    setPhase("running");
  }, [finish]);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setPhase("ready");
    else play();
  }, [play]);

  useEffect(() => {
    function openFromLocation() {
      if (location.hash === "#intro") {
        setPhase("ready");
        return;
      }
      if (location.hash || window.scrollY > 32) {
        setPhase("home");
        return;
      }
      let played = false;
      try {
        played = sessionStorage.getItem(INTRO_SESSION_KEY) === "played";
      } catch {}
      setPhase(played ? "home" : "ready");
    }
    openFromLocation();
    window.addEventListener("hashchange", openFromLocation);
    window.addEventListener(INTRO_REPLAY_EVENT, replay);
    return () => {
      window.removeEventListener("hashchange", openFromLocation);
      window.removeEventListener(INTRO_REPLAY_EVENT, replay);
    };
  }, [replay]);

  useEffect(() => {
    if (phase !== "running") return;
    if (reduced) {
      finish();
      return;
    }
    const timer = window.setTimeout(
      finish,
      Math.max(0, started + ENTRY_DURATION - performance.now()),
    );
    return () => clearTimeout(timer);
  }, [phase, reduced, started, finish]);

  return { phase, started, play, replay, finish };
}
