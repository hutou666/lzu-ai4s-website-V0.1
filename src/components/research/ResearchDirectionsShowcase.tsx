"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { researchDirections } from "@/content/researchDirections";

import { SectionTabs } from "@/components/ui/SectionTabs";
import { FieldLines } from "@/components/ui/FieldLines";

const initialSlug = "embodied-robot-team";

function selectedFromUrl() {
  const slug = window.location.hash.slice(1);
  return (
    researchDirections.find((d) => d.project.slug === slug)?.project.slug ??
    initialSlug
  );
}

export function ResearchDirectionsShowcase() {
  const [active, setActive] = useState(initialSlug);
  const [interacted, setInteracted] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sync = () => setActive(selectedFromUrl());
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  function select(slug: string) {
    if (location.hash !== "#" + slug)
      history.pushState(history.state, "", "#" + slug);
    setInteracted(true);
    setActive(slug);
  }

  return (
    <section id="research-directions" className="direction-section">
      <SectionTabs label="科研方向" tabs={researchDirections.map(d=>({value:d.project.slug,id:d.project.slug,href:"#"+d.project.slug,panel:"panel-"+d.id,label:d.shortName}))} active={active} onSelect={select}/>
      {researchDirections.map((d) => (
        <div
          role="tabpanel"
          key={d.id}
          tabIndex={0}
          id={`panel-${d.id}`}
          aria-labelledby={d.project.slug}
          hidden={d.project.slug !== active}
          className="paper-section direction-panel field-surface"
        >
          {active===d.project.slug && <FieldLines tone="light" pattern="mesh"/>}
          <div className="editorial-wrap intro-spread">
            <div>
              <p className="reading-meta">
                {d.project.status} · {d.partner}
              </p>
              <h2 className="project-title">{d.project.title}</h2>
              <p className="editorial-prose mt-5">{d.feature.intro}</p>
              <dl className="project-facts">
                <div>
                  <dt>适合谁</dt>
                  <dd>{d.suitableMembers}</dd>
                </div>
                {d.id === "embodied-ai" && (
                  <div>
                    <dt>小组负责人</dt>
                    <dd>{d.leaderPlaceholder}</dd>
                  </div>
                )}
              </dl>
              <Link className="action-ink" href="/join/#research">
                申请加入科研方向 <span aria-hidden>→</span>
              </Link>
            </div>
            <motion.figure
              initial={false}
              animate={
                active === d.project.slug && interacted && !reduced
                  ? { y: [5, 0], opacity: [0.85, 1] }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 0.25 }}
            >
              <div className="project-photo">
                <Image
                  src={d.feature.src}
                  fill
                  unoptimized
                  alt={d.feature.caption}
                  sizes="(min-width:940px) 48vw, 90vw"
                />
              </div>
              <figcaption className="photo-caption">
                {d.feature.caption}
              </figcaption>
              <Link
                className="editorial-link mt-2"
                href={`/news/${d.feature.newsSlug}/`}
              >
                {d.feature.linkLabel} <span aria-hidden>→</span>
              </Link>
            </motion.figure>
          </div>
        </div>
      ))}
      <noscript>
        <style>
          {
            ".direction-panel[hidden]{display:block}.direction-bar{display:none}"
          }
        </style>
      </noscript>
    </section>
  );
}
