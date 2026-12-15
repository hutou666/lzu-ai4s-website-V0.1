import { overviewGallery } from "./overviewGallery";

export interface GalleryTimelineEntry {
  date: string;
  caption: string;
  src: string;
}

function overviewPhoto(prefix: string) {
  return overviewGallery.find((photo) => photo.caption.split(" ")[0] === prefix)?.src ?? "";
}

export const overviewGalleryTimeline: GalleryTimelineEntry[] = [
  { date: "2025.04", caption: "社团正式成立", src: overviewPhoto("01") },
  { date: "2025.09", caption: "在社团嘉年华招收首届成员", src: overviewPhoto("02") },
  { date: "2025.11", caption: "邀请李廉教授作学术报告", src: overviewPhoto("05") },
  { date: "2026.02", caption: "与抖音集团达成校企合作项目协议", src: overviewPhoto("07") },
  { date: "2026.04", caption: "首台人形机器人投入社团科研活动", src: overviewPhoto("09") },
  { date: "2026.06", caption: "与启元实验室达成合作协议", src: overviewPhoto("10") },
  { date: "2026.09", caption: "举行换届竞选，组建第二届骨干团队", src: "/assets/events/2026-autumn/election.jpg" },
  { date: "2026.10", caption: "举办秋季纳新宣讲会，介绍周训课程与科研小组", src: "/assets/events/2026-autumn/briefing.jpg" },
  { date: "2026.10", caption: "中国科协青少年科技中心、甘肃省科协调研，社团现场演示人形机器人", src: "/assets/events/2026-autumn/science-visit.jpg" },
  { date: "2026.11", caption: "参加兰州大学社团嘉年华，设摊纳新", src: "/assets/events/2026-autumn/carnival.jpg" },
  { date: "2026.11", caption: "获评兰州大学 A 级学生社团", src: "/assets/page-photos/achievements/10-兰州大学A级社团.png" },
  { date: "2026.12", caption: "校团委报道社团走进榆中一中开展 AI 科普（图源：兰州大学团委）", src: "https://tuanwei.lzu.edu.cn/tuanwei/upload/images/20261214/dee8996dbe954ad581572cbe10190e9a.png" },
];

export interface OverviewMilestone {
  date: string;
  caption: string;
  src: string;
}

export function getOverviewMilestones(): OverviewMilestone[] {
  return overviewGalleryTimeline;
}

/** @deprecated 使用 getOverviewMilestones */
export function mergeGalleryWithTimeline<T extends { src: string; caption: string }>(gallery: T[]) {
  return getOverviewMilestones().map((m) => ({
    ...gallery.find((photo) => photo.src === m.src),
    ...m,
    caption: m.caption,
  }));
}
