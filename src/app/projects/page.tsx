import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { ResearchDirectionsShowcase } from "@/components/research/ResearchDirectionsShowcase";
import { projectsPageBanner } from "@/content/projects";

export const metadata: Metadata = {
  title: projectsPageBanner.title,
  description: projectsPageBanner.description,
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner motif="interference" {...projectsPageBanner} />
      <ResearchDirectionsShowcase />
    </>
  );
}
