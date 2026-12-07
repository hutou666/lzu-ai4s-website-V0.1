"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PERSON_ROLES,
  type Cohort,
  type Person,
} from "@/content/organization/people-types";
import { PersonAvatar } from "./PersonAvatar";
import { FieldLines } from "@/components/ui/FieldLines";

export function CohortPeopleDirectory({
  cohort,
  people,
}: {
  cohort: Cohort;
  people: Person[];
}) {
  const [role, setRole] = useState(""),
    [unit, setUnit] = useState(""),
    [search, setSearch] = useState("");
  const roles = PERSON_ROLES.filter((r) => people.some((p) => p.role === r));
  const units = [...new Set(people.map((p) => p.unit).filter(Boolean))];
  const query = search.trim().toLowerCase();
  const filtered = people.filter(
    (p) =>
      (!role || p.role === role) &&
      (!unit || p.unit === unit) &&
      (!query ||
        [p.name, p.unit, p.focus, ...p.tags].some((value) =>
          value.toLowerCase().includes(query),
        )),
  );
  return (
    <section className="field-surface paper-section catalog-section">
      <FieldLines tone="light" pattern="traces" />
      <div className="editorial-wrap">
        <Link href="/organization/#archive" className="return-link">
          ← 历届档案
        </Link>
        <div className="directory-tools">
          <label>
            查找成员
            <input
              type="search"
              value={search}
              placeholder="姓名、单位或关键词"
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <label>
            职务
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="">全部职务</option>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label>
            单位
            <select value={unit} onChange={(e) => setUnit(e.target.value)}>
              <option value="">全部单位</option>
              {units.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="catalog-count roster-count" aria-live="polite">
          {cohort.label} · {filtered.length} 名成员
        </p>
        {roles.map((group) => {
          const matches = filtered.filter((p) => p.role === group);
          if (!matches.length) return null;
          return (
            <section className="roster-group" key={group}>
              <h2>{group}</h2>
              <ul>
                {matches.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/organization/people/${encodeURIComponent(p.slug)}/`}
                    >
                      <PersonAvatar
                        name={p.name}
                        role={p.role}
                        avatar={p.avatar}
                        size="thumb"
                        className="roster-avatar"
                      />
                      <div>
                        <h3>{p.name}</h3>
                        <p>
                          {[p.academicTitle, p.unit]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                      <span aria-hidden>↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {!filtered.length && (
          <div className="empty-records">
            <p>未找到匹配成员。</p>
            <button
              className="editorial-link"
              onClick={() => {
                setRole("");
                setUnit("");
                setSearch("");
              }}
            >
              清除筛选
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
