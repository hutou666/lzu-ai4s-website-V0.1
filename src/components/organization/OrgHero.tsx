import Link from "next/link";
import { orgHero } from "@/content/organization/orgData";
import { PageBanner } from "@/components/ui/PageBanner";

export function OrgHero() {
  return (
    <>
      <PageBanner motif="constellation"
        label="Organization"
        title={orgHero.title}
        description="了解负责人、四个部门与科研小组的分工，查阅历届成员名单。"
      />
      <nav aria-label="组织架构页内导航" className="bg-deep text-white">
        <div className="editorial-wrap flex flex-wrap gap-8 pb-6">
          {[orgHero.ctaPrimary, orgHero.ctaSecondary].map((item) => (
            <Link key={item.href} className="editorial-link" href={item.href}>
              {item.label} <span aria-hidden>↓</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
