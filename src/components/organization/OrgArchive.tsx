import Image from "next/image";
import Link from "next/link";
import type { Cohort } from "@/content/organization/people-types";
import { withCohortCover } from "@/lib/organization/cohortCovers";
import { FieldLines } from "@/components/ui/FieldLines";

export function OrgArchive({
  cohorts,
  memberCountsById,
  peopleSection,
}: {
  cohorts: Cohort[];
  memberCountsById: Record<string, number>;
  peopleSection: { title: string };
}) {
  const ordered = [...cohorts]
    .sort((a, b) => b.number - a.number)
    .map(withCohortCover);
  return (
    <section
      id="archive"
      className="paper-section field-surface cohort-archive"
    >
      <FieldLines tone="light" />
      <div className="editorial-wrap">
        <h2 className="editorial-heading">{peopleSection.title}</h2>
        <ol className="cohort-timeline">
          {ordered.map((cohort) => (
            <li key={cohort.id}>
              <Link
                className="term-entry"
                href={`/organization/cohorts/${cohort.id}/`}
              >
                {cohort.coverImage && (
                  <figure>
                    <Image
                      src={cohort.coverImage}
                      alt={
                        cohort.coverCaption?.includes("待补充")
                          ? cohort.label + "团队档案照片"
                          : (cohort.coverCaption ?? cohort.label)
                      }
                      width={1024}
                      height={720}
                      unoptimized
                      sizes="(min-width:800px) 41vw, 90vw"
                    />
                  </figure>
                )}
                <div className="term-copy">
                  <p className="reading-meta">
                    {cohort.academicYear}
                    {cohort.isCurrent && " · 当届"}
                  </p>
                  <h3>{cohort.label}骨干团队</h3>
                  <p className="editorial-prose">{cohort.summary}</p>
                  {cohort.highlights.length > 0 && (
                    <ul>
                      {cohort.highlights.slice(0, 3).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                  <span className="editorial-link">
                    查看 {memberCountsById[cohort.id] ?? 0} 名成员{" "}
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
