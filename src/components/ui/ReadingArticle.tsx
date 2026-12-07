"use client";

import { useRef, type ReactNode } from "react";
import { FieldLines } from "./FieldLines";
import { motion, useScroll } from "framer-motion";

export function ReadingArticle({ children }: { children: ReactNode }) {
  const article = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: article,
    offset: ["start end", "end end"],
  });
  return (
    <div className="field-surface reading-surface"><FieldLines tone="light" pattern="traces"/><article ref={article} className="reading-column">
      <motion.div
        aria-hidden="true"
        className="reading-progress"
        style={{ scaleX: scrollYProgress }}
      />
      {children}
    </article></div>
  );
}
