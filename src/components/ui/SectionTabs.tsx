"use client";

import { useId, type CSSProperties } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";

interface SectionTab {
  value: string;
  label: string;
  id: string;
  panel: string;
  href: string;
}

export function SectionTabs({
  label,
  tabs,
  active,
  onSelect,
}: {
  label: string;
  tabs: SectionTab[];
  active: string;
  onSelect: (value: string) => void;
}) {
  const group = useId();
  const reduced = useReducedMotion();
  return (
    <LayoutGroup id={group}>
      <div className="direction-bar">
        <div
          role="tablist"
          aria-label={label}
          className="editorial-wrap direction-tabs"
          style={{ "--tab-count": tabs.length } as CSSProperties}
        >
          {tabs.map((tab, index) => (
            <a
              role="tab"
              key={tab.id}
              href={tab.href}
              id={tab.id}
              aria-selected={active === tab.value}
              aria-controls={tab.panel}
              tabIndex={active === tab.value ? 0 : -1}
              onClick={(event) => {
                if (
                  event.ctrlKey ||
                  event.metaKey ||
                  event.altKey ||
                  event.shiftKey
                )
                  return;
                event.preventDefault();
                onSelect(tab.value);
              }}
              onKeyDown={(event) => {
                const counts = tabs.length;
                const positions: Record<string, number> = {
                  ArrowLeft: (index + counts - 1) % counts,
                  ArrowRight: (index + 1) % counts,
                  Home: 0,
                  End: counts - 1,
                };
                const next = positions[event.key];
                if (next === undefined) return;
                event.preventDefault();
                const target = tabs[next];
                onSelect(target.value);
                document.getElementById(target.id)?.focus();
              }}
            >
              {tab.label}
              {tab.value === active && (
                <motion.span
                  className="tab-rule"
                  layoutId="active"
                  transition={{ duration: reduced ? 0 : 0.22 }}
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </LayoutGroup>
  );
}
