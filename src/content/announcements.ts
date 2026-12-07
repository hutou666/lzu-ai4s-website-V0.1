export type AnnouncementCategory =
  | "社团通知"
  | "活动安排"
  | "教务提醒"
  | "公示公告"
  | "招新相关";

export interface Announcement {
  slug: string;
  href?: string;
  title: string;
  date: string;
  category: AnnouncementCategory;
  summary: string;
  content?: string;
  action?: { href: string; label: string };
  poster?: { src: string; alt: string; width: number; height: number };
  pinned?: boolean;
  publisher?: string;
}

export const announcementCategories: AnnouncementCategory[] = [
  "社团通知",
  "活动安排",
  "教务提醒",
  "公示公告",
  "招新相关",
];

export const announcements: Announcement[] = [
  {
    slug: "spark-plan-recruitment",
    title: "兰州大学与启元实验室「火种计划」核心团队招新",
    date: "2026-12-07",
    category: "招新相关",
    publisher: "兰州大学AI探索者联盟",
    summary: "「火种计划」核心团队继续接受报名，设技术与竞赛、宣传与创作、组织与运营、AI 公益科普四个方向。纳新 QQ 群为 462993187。",
    content: `兰州大学与启元实验室联合开展的「火种计划」面向对人工智能、智能计算或开源项目感兴趣的兰大同学。欢迎不同专业、不同技术基础的同学根据自己的兴趣选择方向。

技术与竞赛方向参与 AI 项目开发和技术竞赛。宣传与创作方向负责新媒体运营、AI 内容创作和项目宣传。

组织与运营方向参与活动策划、团队协作和项目管理。AI 公益科普方向通过科技志愿服务，向更多人介绍人工智能知识。

核心团队目前仍接受报名。请通过下方链接加入纳新 QQ 群，也可在 QQ 中搜索群号 462993187，或扫描海报上的二维码。入群后按群内说明填写报名信息和意向方向，再参加选拔。`,
    action: { href: "https://qm.qq.com/q/pV4ywsVys", label: "加入火种计划纳新 QQ 群" },
    poster: {
      src: "/assets/announcements/spark-plan-recruitment.webp",
      alt: "火种计划招新海报，含四个招募方向、报名流程和纳新 QQ 群二维码",
      width: 1587,
      height: 2245,
    },
  },
  {
    slug: "outstanding-members-2025-2026",
    title: "关于表彰 AI 探索者联盟 2025—2026 学年优秀成员的通知",
    date: "2026-09-24",
    category: "社团通知",
    publisher: "兰州大学AI探索者联盟",
    summary: "宋国庆等 18 名成员获评社团先进工作个人、优秀学生干事或 AI 探索之星。",
    content: `根据本学年评优结果，兰州大学 AI 探索者联盟对在社团建设、活动组织、科研实践及技术学习中表现突出的 18 名成员予以表彰。

社团先进工作个人（6 人）：宋国庆、刘懿闻、钱泓林、李泽玉、张嘉伟、胡家瑞。

社团优秀学生干事（7 人）：张智翔、张睿阳、杨嘉芃、聂文浩、张灵艳、谢周、彭渝轩。

AI 探索之星（周训）（5 人）：张海娟、李志刚、赵梓涵、陈明昊、马明轩。`,
  },
  {
    slug: "tianquan-robotics-team-recruitment",
    href: "https://mp.weixin.qq.com/s/-BtR4O2gbIKV8wSepBfx7A",
    title: "兰州大学“天枢”机器人校队首届队员招募啦",
    date: "2026-11-26",
    category: "招新相关",
    publisher: "兰州大学人工智能学院",
    summary: "兰州大学启动“天枢”机器人校队筹建和首批队员招募工作，面向人工智能与机器人交叉研究和竞赛实践招募成员。",
  },
];

export function getAnnouncementBySlug(slug: string): Announcement | undefined {
  return announcements.find((a) => a.slug === slug);
}

export function getLatestAnnouncements(count = 6): Announcement[] {
  return [...announcements].sort(sortAnnouncements).slice(0, count);
}

export function sortAnnouncements(a: Announcement, b: Announcement): number {
  if (a.pinned && !b.pinned) return -1;
  if (!a.pinned && b.pinned) return 1;
  return new Date(b.date).getTime() - new Date(a.date).getTime();
}
