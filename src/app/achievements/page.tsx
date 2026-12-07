import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { HonorsSummary } from "@/components/news/HonorsSummary";
import { HonorsCatalog } from "@/components/news/HonorsCatalog";
export const metadata: Metadata = { title: "荣誉成果" };
export default function AchievementsPage() {
  return (
    <>
      <PageBanner
        motif="orbits"
        label="Achievements"
        title="荣誉成果"
        description="社团团队的竞赛作品、校级荣誉与项目记录。"
      >
        <HonorsSummary />
      </PageBanner>
      <HonorsCatalog />
    </>
  );
}
