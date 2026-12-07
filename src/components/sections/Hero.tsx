"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { getLatestNews } from "@/content/news";
import { HeroIntroOverlay } from "@/components/hero/HeroIntroOverlay";
import { NeuralField } from "@/components/hero/NeuralField";
import { useHeroIntroPlayed } from "@/hooks/useHeroIntroPlayed";

export function Hero() {
  const { phase, started, play, replay, finish } = useHeroIntroPlayed();
  const host = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const trigger = useRef(false);
  const latest = getLatestNews(1)[0];

  useEffect(() => {
    if (phase === "home" && trigger.current) {
      trigger.current = false;
      if (
        host.current?.contains(document.activeElement) ||
        document.activeElement === document.body
      )
        title.current?.focus({ preventScroll: true });
    }
  }, [phase]);
  const enter = () => {
    trigger.current = true;
    play();
  };
  const skip = () => {
    trigger.current = true;
    finish();
  };

  useEffect(() => {
    if (phase === "home") return;
    function handleEscape(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        (host.current?.getBoundingClientRect().bottom ?? 0) < 0
      )
        return;
      trigger.current = true;
      finish();
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [phase, finish]);

  return (
    <section id="intro" className="network-hero" ref={host} data-phase={phase}>
      <NeuralField phase={phase} started={started} />
      <div aria-hidden="true" className="network-frame" />
      <div
        className="network-content editorial-wrap"
        inert={phase !== "home"}
        aria-hidden={phase !== "home"}
      >
        <div className="network-copy">
          <p className="network-english" lang="en">
            AI for Science · Lanzhou University
          </p>
          <h1 ref={title} tabIndex={-1}>
            <span data-glyph-line>兰州大学</span>
            <span data-glyph-line>AI 探索者联盟</span>
          </h1>
          <p className="network-deck">
            挂靠兰州大学人工智能学院，围绕大模型、具身智能与行业智能体开展科研训练和项目实践。
          </p>
          <nav aria-label="了解联盟" className="network-links">
            <Link href="/about/">
              了解社团 <span aria-hidden>↗</span>
            </Link>
            <Link href="/news/">
              新闻动态 <span aria-hidden>→</span>
            </Link>
          </nav>
        </div>
      </div>
      {phase !== "home" && (
        <>
          <HeroIntroOverlay phase={phase} play={enter} />
          <button type="button" className="entry-skip" onClick={skip}>
            跳过入场 <span aria-hidden>→</span>
          </button>
        </>
      )}
      <div className="entry-foot editorial-wrap">
        <a href="#history" className="history-jump">
          <span aria-hidden>↓</span> 发展历程
        </a>
        {phase === "home" ? (
          <>
            {latest && (
              <Link className="network-latest" href={`/news/${latest.slug}/`}>
                {latest.title} <span aria-hidden>↗</span>
              </Link>
            )}
            <button onClick={replay} type="button" className="entry-replay">
              <span aria-hidden>↻</span> 重播入场
            </button>
          </>
        ) : (
          <div className="signal-steps" aria-hidden="true">
            <span>输入</span>
            <i />
            <span>传播</span>
            <i />
            <span>输出</span>
          </div>
        )}
      </div>
    </section>
  );
}
