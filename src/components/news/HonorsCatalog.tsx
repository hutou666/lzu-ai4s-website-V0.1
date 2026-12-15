"use client";

import { useEffect, useState } from "react";
import {
  achievements,
  achievementCategories as groups,
} from "@/content/achievements";
import { achievementsGallery } from "@/content/media/achievements.generated";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { EvidencePhoto } from "@/components/ui/EvidencePhoto";
import { FieldLines } from "@/components/ui/FieldLines";

function readSelection(hash: string) {
  const item =
    achievements.find((a) => a.id === hash) ??
    achievements.find((a) => a.type === hash) ??
    achievements[0];
  return item.id;
}

export function HonorsCatalog() {
  const [selected, setSelected] = useState(achievements[0].id);
  const item = achievements.find((a) => a.id === selected)!;
  const entries = achievements.filter((a) => a.type === item.type);
  const photoSrc = item.imageSrc ?? achievementsGallery.find(
    (image) => image.caption === item.imageCaption,
  )?.src;
  const title = groups.find((g) => g.value === item.type)!.label;
  useEffect(() => {
    const sync = () => setSelected(readSelection(location.hash.slice(1)));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);
  function select(value: string) {
    if (location.hash !== "#" + value)
      history.pushState(history.state, "", "#" + value);
    setSelected(readSelection(value));
  }
  return (
    <>
      <SectionTabs
        label="成果类别"
        tabs={groups.map((g) => ({
          ...g,
          id: g.value,
          href: "#" + g.value,
          panel: "honor-records",
        }))}
        active={item.type}
        onSelect={select}
      />
      <section
        className="field-surface paper-section catalog-section"
        id="honor-records"
        role="tabpanel"
        aria-labelledby={item.type}
      >
        <FieldLines tone="light" pattern="mesh" />
        <div className="editorial-wrap">
          <p className="catalog-count">
            {title} · {entries.length} 条记录
          </p>
          <label className="compact-record-picker">
            选择成果
            <select value={selected} onChange={(e) => select(e.target.value)}>
              {entries.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title}
                </option>
              ))}
            </select>
          </label>
          <div className="honor-catalog">
            <div className="honor-index" aria-label="成果列表">
              {entries.map((a) => (
                <a
                  key={a.id}
                  id={a.id}
                  href={"#" + a.id}
                  className="honor-index-item"
                  aria-current={a.id === selected ? "true" : undefined}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
                      return;
                    e.preventDefault();
                    select(a.id);
                  }}
                >
                  <span>{a.title}</span>
                  <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
            <article
              className="honor-record"
              key={item.id}
              aria-label={item.title}
            >
              <div className="record-art">
                {photoSrc && (
                  <EvidencePhoto src={photoSrc} caption={item.evidenceLabel} />
                )}
              </div>
              {item.imageCredit && <p className="mt-2 text-xs text-ink-muted">{item.imageCredit}</p>}
              <p className="reading-meta">
                {item.date} · {item.issuer} · {item.level}
              </p>
              <h2>{item.title}</h2>
              <p className="editorial-prose">{item.summary}</p>
              {item.evidenceUrl && item.evidenceUrl !== photoSrc && (
                <a className="editorial-link" href={item.evidenceUrl}>
                  {item.type === "media" ? (item.evidenceUrl.startsWith("https://mp.weixin.qq.com/") ? "阅读微信原文" : "阅读报道原文") : item.evidenceLabel} <span aria-hidden>↗</span>
                </a>
              )}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
