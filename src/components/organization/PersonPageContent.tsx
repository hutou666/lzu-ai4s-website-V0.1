import Link from "next/link";
import type { Cohort, Person } from "@/content/organization/people-types";
import { PersonProfileImage } from "./PersonProfileImage";
import { PageBanner } from "@/components/ui/PageBanner";
import { FieldLines } from "@/components/ui/FieldLines";

export function PersonPageContent({
  person,
  cohort,
}: {
  person: Person;
  cohort?: Cohort;
}) {
  const facts = [
    ["职务", person.role],
    ["所属单位", person.unit],
    ["学院", person.college],
    ["年级", person.grade],
    ["专业", person.major],
    ["主要负责", person.focus],
  ];
  return (
    <>
      <PageBanner
        motif="constellation"
        label="Member profile"
        title={person.name}
        description={[
          cohort?.label,
          cohort?.academicYear,
          person.academicTitle || person.role,
        ]
          .filter(Boolean)
          .join(" · ")}
      />
      <section className="field-surface paper-section catalog-section">
        <FieldLines tone="light" />
        <div className="editorial-wrap">
          <Link
            href={`/organization/cohorts/${person.cohortId}/`}
            className="return-link"
          >
            ← 返回{cohort?.label}成员名录
          </Link>
          <div className="member-spread">
            <aside>
              <PersonProfileImage
                name={person.name}
                role={person.role}
                avatar={person.avatar}
              />
            </aside>
            <article>
              <h2 className="project-title">成员简介</h2>
              <p className="editorial-prose mt-5">{person.bio}</p>
              <dl className="project-facts">
                {facts
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
              </dl>
              {person.tags.length > 0 && (
                <p className="reading-meta">{person.tags.join(" · ")}</p>
              )}
              {person.email && (
                <a className="editorial-link" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
              )}
              <div>
                <Link className="editorial-link mt-5" href="/join/">
                  加入社团 <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
