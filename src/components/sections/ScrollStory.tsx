"use client";

import { FieldLines } from "@/components/ui/FieldLines";
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { storySlides } from "@/content/story";
import { researchDirections } from "@/content/researchDirections";
import { MembersVisual, ActivitiesVisual } from "./story/StoryVisuals";

export function ScrollStory() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const slide = storySlides[index];
  return (
    <section id="story" className="home-story field-surface"><FieldLines pattern="traces"/>
      <div className="editorial-wrap">
        <h2 className="editorial-heading">社团概况</h2>
        <div
          className="story-controls"
          role="group"
          aria-label="选择社团概况主题"
        >
          {["成员", "活动", "科研"].map((name, i) => (
            <button
              key={name}
              onClick={() => setIndex(i)}
              aria-pressed={index === i}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="home-story-grid">
          <div>
            <h3>{slide.title}</h3>
            <p className="editorial-prose mt-5">{slide.description}</p>
            {"deadline" in slide && (
              <p className="mt-4 text-sm text-white/65">
                活动统计截至{slide.deadline}
              </p>
            )}
            <Link href={slide.cta.href} className="editorial-link mt-5">
              {slide.cta.label} <span aria-hidden>→</span>
            </Link>
          </div>
          <motion.div
            key={slide.id}
            initial={reduced ? false : { y: 5 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.23 }}
          >
            {index === 0 && <MembersVisual />}
            {index === 1 && <ActivitiesVisual />}
            {index === 2 && (
              <ul className="story-directions">
                {researchDirections.map((d) => (
                  <li key={d.id}>
                    <Link href={`/projects/#${d.project.slug}`}>
                      {d.shortName}
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
