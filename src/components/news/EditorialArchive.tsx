"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ArchiveEntry } from "@/content/archiveEntries";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { FieldLines } from "@/components/ui/FieldLines";
import { EntryArtwork } from "./EntryArtwork";

export function EditorialArchive({
  entries,
  categories,
  section,
}: {
  entries: ArchiveEntry[];
  categories: readonly string[];
  section: "news" | "announcements";
}) {
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const options = [
    "",
    ...categories.filter((c) => entries.some((e) => e.category === c)),
  ];
  const filtered = entries.filter((e) => !category || e.category === category);
  const pages = Math.max(1, Math.ceil(filtered.length / 10));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * 10, current * 10);
  const panelId = section + "-results";
  function turnPage(next: number) {
    const url = new URL(location.href);
    if (next === 1) url.searchParams.delete("page");
    else url.searchParams.set("page", String(next));
    history.pushState(history.state, "", url);
    setPage(next);

    document
      .getElementById(panelId)
      ?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function choose(value: string) {
    if (value === category) return;
    const url = new URL(location.href);
    if (value) url.searchParams.set("category", value);
    else url.searchParams.delete("category");
    url.searchParams.delete("page");
    history.pushState(history.state, "", url);
    setCategory(value);
    setPage(1);
  }
  useEffect(() => {
    const sync = () => {
      const value = new URLSearchParams(location.search).get("category") ?? "";
      setCategory(categories.includes(value) ? value : "");
      const number = Number(new URLSearchParams(location.search).get("page"));
      setPage(Number.isInteger(number) && number > 0 ? number : 1);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [categories]);
  return (
    <>
      <SectionTabs
        label="按类别浏览"
        active={category}
        onSelect={choose}
        tabs={options.map((c, i) => ({
          value: c,
          id: section + "-type-" + i,
          panel: panelId,
          label: c || "全部",
          href: c ? "?category=" + encodeURIComponent(c) : "./",
        }))}
      />
      <section
        className="field-surface paper-section catalog-section"
        role="tabpanel"
        id={panelId}
        aria-labelledby={section + "-type-" + options.indexOf(category)}
      >
        <FieldLines tone="light" pattern="traces" />
        <div className="editorial-wrap">
          <p className="catalog-count" aria-live="polite">
            共 {filtered.length} 条{section === "news" ? "新闻" : "公告"}
          </p>
          <div className={section === "news" ? "press-grid" : "bulletin-grid"}>
            {shown.map((entry, index) => (
              <article
                className={
                  "press-item" +
                  (section === "news" && index === 0 ? " press-lead" : "")
                }
                key={entry.href}
              >
                <Link
                  href={entry.href}
                  aria-label={entry.title}
                  className="press-card"
                >
                  <EntryArtwork
                    entry={entry}
                    notice={section === "announcements"}
                  />
                  <div className="press-copy">
                    <p className="press-meta">
                      {entry.pinned && <strong>置顶</strong>}
                      {entry.category}
                      <span aria-hidden> / </span>
                      <time dateTime={entry.date}>{entry.date}</time>
                      {entry.dateNote && " " + entry.dateNote}
                    </p>
                    <h2>{entry.title}</h2>
                    <p className="press-summary">{entry.summary}</p>
                    {section === "announcements" && entry.publisher && (
                      <p className="press-publisher">{entry.publisher}</p>
                    )}
                    <span className="press-read">
                      {entry.href.startsWith("http")
                        ? "阅读原文 ↗"
                        : section === "news"
                          ? "阅读全文 →"
                          : "查看公告 →"}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          {pages > 1 && (
            <nav
              className="archive-pager"
              aria-label={section === "news" ? "新闻分页" : "公告分页"}
            >
              <button
                disabled={current === 1}
                onClick={() => turnPage(current - 1)}
              >
                上一页
              </button>
              <span aria-live="polite">
                {current} / {pages}
              </span>
              <button
                disabled={current === pages}
                onClick={() => turnPage(current + 1)}
              >
                下一页
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
