import { researchDirections } from "./researchDirections";

export interface Project {
  slug: string;
  title: string;
  track: string;
  partner: string;
  status: "进行中" | "孵化中" | "已完成";
  summary: string;
  tags: string[];
}

export const projectsPageBanner = {
  label: "Research",
  title: "科研方向",
  description:
    "科研部的四个小组分别研究训练数据、人形机器人、模型架构和行业智能体。选择一个方向，了解成员平时做什么。",
} as const;

export const projects: Project[] = researchDirections.map((d) => ({
  slug: d.project.slug,
  title: d.project.title,
  track: d.name,
  partner: d.partner,
  status: d.project.status,
  summary: d.project.summary,
  tags: d.project.tags,
}));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
