"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useSystemReducedMotion } from "@/hooks/useReducedMotion";
import type { ArchiveEntry } from "@/content/archiveEntries";
import { EntryArtwork } from "@/components/news/EntryArtwork";

export function UpdatesCarousel({ items }: { items: ArchiveEntry[] }) {
  const region = useRef<HTMLElement>(null);
  const inView = useInView(region, { amount: 0.2 });
  const reduced = useSystemReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const ignoreClick = useRef(false);
  useEffect(() => {
    const sync = () => setVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  useEffect(() => {
    if (items.length < 2 || !playing || hover || !inView || !visible || reduced)
      return;
    const timer = window.setTimeout(
      () => setIndex((index + 1) % items.length),
      6500,
    );
    return () => window.clearTimeout(timer);
  }, [index, playing, hover, inView, visible, reduced, items.length]);
  function move(by: number) {
    setPlaying(false);
    setIndex((i) => (i + by + items.length) % items.length);
  }
  return (
    <section
      ref={region}
      aria-label="新闻动态"
      aria-roledescription="轮播"
      className="updates-news"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onFocusCapture={(e) => {
        if (
          !e.currentTarget.contains(e.relatedTarget) &&
          e.target.matches(":focus-visible")
        )
          setPlaying(false);
      }}
    >
      <div className="hub-heading">
        <h2>新闻动态</h2>
        <Link href="/news/">
          全部新闻 <span aria-hidden>↗</span>
        </Link>
      </div>
      {items.length > 0 && (
        <div
          className="updates-deck"
          onPointerDown={(e) => {
            ignoreClick.current = false;
            if (e.pointerType === "touch")
              start.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerCancel={() => {
            start.current = null;
          }}
          onPointerUp={(e) => {
            if (!start.current) return;
            const dx = e.clientX - start.current.x,
              dy = e.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              ignoreClick.current = true;
              move(dx > 0 ? -1 : 1);
            }
          }}
          onClickCapture={(e) => {
            if (ignoreClick.current) {
              ignoreClick.current = false;
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          {items.map((item, i) => (
            <motion.article
              key={item.href}
              role="group"
              aria-roledescription="幻灯片"
              aria-label={`第 ${i + 1} 条，共 ${items.length} 条`}
              inert={index !== i}
              aria-hidden={index !== i}
              className="updates-slide"
              style={{ zIndex: index === i ? 1 : 0 }}
              initial={false}
              animate={{
                opacity: index === i ? 1 : 0,
                x: reduced || index === i ? 0 : 14,
              }}
              transition={{ duration: reduced ? 0 : 0.28 }}
            >
              <Link
                className="updates-image-link"
                href={item.href}
                tabIndex={-1}
                aria-hidden="true"
              >
                <EntryArtwork entry={item} />
              </Link>
              <div className="updates-copy">
                <p className="reading-meta">
                  {item.category}· <time dateTime={item.date}>{item.date}</time>
                </p>
                <h3>
                  <Link href={item.href}>{item.title}</Link>
                </h3>
                <p className="editorial-prose">{item.summary}</p>
                <Link className="editorial-link" href={item.href}>
                  {item.href.startsWith("http") ? "前往原文" : "阅读全文"}{" "}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      )}
      {items.length > 1 && (
        <div className="updates-controls">
          <div className="slide-ticks" role="group" aria-label="选择资讯">
            {items.map((item, i) => (
              <button
                key={item.href}
                aria-label={"查看：" + item.title}
                aria-pressed={index === i}
                onClick={() => {
                  setPlaying(false);
                  setIndex(i);
                }}
              />
            ))}
          </div>
          <span className="slide-count" aria-live={playing ? "off" : "polite"}>
            {index + 1} / {items.length}
          </span>
          <button aria-label="上一条资讯" onClick={() => move(-1)}>
            ←
          </button>
          <button aria-label="下一条资讯" onClick={() => move(1)}>
            →
          </button>
          {!reduced && (
            <button
              aria-label={playing ? "暂停自动轮播" : "继续自动轮播"}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? "暂停" : "播放"}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
