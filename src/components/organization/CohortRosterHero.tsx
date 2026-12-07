import Link from "next/link";
import type { CSSProperties } from "react";
import type { Cohort } from "@/content/organization/people-types";
import { PageBanner } from "@/components/ui/PageBanner";

export function CohortRosterHero({
  cohort,
  memberCount,
  cohorts,
}: {
  cohort: Cohort;
  memberCount: number;
  cohorts: Cohort[];
}) {
  return (
    <>
      <PageBanner
        motif="constellation"
        label="Member directory"
        title={cohort.label + "成员名录"}
        description={[
          cohort.academicYear,
          cohort.isCurrent ? "当届" : "",
          memberCount + " 名成员",
        ]
          .filter(Boolean)
          .join(" · ")}
      />
      <div className="direction-bar">
        <nav
          className="editorial-wrap direction-tabs"
          aria-label="选择届别"
          style={{ "--tab-count": cohorts.length } as CSSProperties}
        >
          {[...cohorts]
            .sort((a, b) => b.number - a.number)
            .map((c) => (
              <Link
                key={c.id}
                href={`/organization/cohorts/${c.id}/`}
                aria-current={c.id === cohort.id ? "page" : undefined}
              >
                {c.label}
                {c.id === cohort.id && <span className="tab-rule" />}
              </Link>
            ))}
        </nav>
      </div>
    </>
  );
}
