import { aboutPhotoSrc } from "./media/about.generated";
import { mergeSlotMedia } from "@/lib/mergePageMedia";

import { ENGLISH_NAME } from "./site";

export const aboutPage = {
  label: `About · ${ENGLISH_NAME}`,
  title: "关于我们",
  lead: "兰州大学 AI 探索者联盟挂靠人工智能学院，依托省部级重点实验室，面向全校学生开展人工智能学习、科研与实践。",
  values: ["学习", "分享", "创新"],

  media: {
    intro: {
      id: "intro",
      label: "社团日常与活动",
      alt: "AI 探索者联盟成员在活动室内合影",
      caption: "AI 探索者联盟成员合影",
      aspect: "aspect-[4/3]",
    },
    affiliation: {
      id: "affiliation",
      label: "兰州大学致远楼",
      alt: "兰州大学榆中校区致远楼外景",
      aspect: "aspect-[4/3]",
    },
    philosophy: {
      id: "philosophy",
      label: "学习分享与创新实践",
      alt: "社团学习分享活动照片",
      aspect: "aspect-[4/3]",
    },
    labAi: {
      id: "lab-ai",
      label: "算力与 AI 实验室",
      alt: "甘肃省人工智能与算力技术重点实验室相关照片",
      aspect: "aspect-[4/3]",
    },
    labCulture: {
      id: "lab-culture",
      label: "文旅与智能体场景",
      alt: "文化和旅游部重点实验室相关照片",
      aspect: "aspect-[4/3]",
    },
  },

  sections: [
    {
      id: "intro",
      title: "社团简介",
      paragraphs: [
        "兰州大学 AI 探索者联盟在信息科学与工程学院指导下成立，现挂靠兰州大学人工智能学院。",
        "来自十余个学院的 1000 多名成员在这里学习人工智能。每周的技术周训从基础入手，本科生、硕士生和博士生也会一起走进实验室，做项目、参加竞赛。",
      ],
      figures: [
        { value: "25", unit: "场", label: "公开活动", note: "截至 2026 年 6 月" },
        { value: "5000+", unit: "人次", label: "累计活动参与" },
        { value: "6万+", unit: "次", label: "线上课程访问" },
      ],
    },
    {
      id: "affiliation",
      title: "依托单位",
      paragraphs: [
        "兰州大学人工智能学院是社团的挂靠学院，也是学校登记的业务指导单位。社团在学院指导下组织技术周训、学术交流和竞赛实践。",
        "科研训练依托甘肃省人工智能与算力技术重点实验室，以及旅游信息融合处理与数据权属保护文化和旅游部重点实验室。成员在教师和实验室骨干指导下使用算力平台，参与模型开发和文旅数据分析。",
      ],
    },
    {
      id: "philosophy",
      title: "发展理念",
      paragraphs: [
        "新同学从 Python 和技术周训入门。有经验的成员主讲课程、互评作品，把讲义、项目文档和训练经验留给下一届。",
        "在实验室课题、企业合作和学科竞赛中，成员一起选题、做实验，再把做过的项目带回社团分享。",
      ],
    },
  ],

  labs: [
    {
      id: "lab-ai-computing",
      shortName: "甘肃省人工智能与算力技术重点实验室",
      affiliation: "甘肃省重点实验室 · 兰州大学",
      imageKey: "labAi" as const,
      paragraphs: [
        "实验室研究人工智能算法、算力基础设施与模型部署，为校内外研究团队提供计算和实验环境。",
        "成员在教师指导下使用实验室算力，处理课题数据，开展大模型推理和行业智能体开发实验。",
      ],
      areas: [
        "人工智能算法与智能系统",
        "算力平台与模型训练部署",
        "大模型行业应用与评测",
        "数据处理与知识工程",
      ],
    },
    {
      id: "lab-culture-tourism",
      shortName: "旅游信息融合处理与数据权属保护文化和旅游部重点实验室",
      affiliation: "文化和旅游部重点实验室 · 兰州大学",
      imageKey: "labCulture" as const,
      paragraphs: [
        "实验室依托兰州大学信息科学与工程学院，研究文化旅游信息融合与数据权属保护，承担非遗数字化、智慧景区等课题。",
        "在文旅项目中，成员可以从调研景区导览需求入手，整理文旅知识库，再一起开发和测试导览智能体。",
      ],
      areas: [
        "文化旅游数据融合与智能分析",
        "数据权属保护与合规应用",
        "数字文旅与知识服务",
        "区域文化传播智能化",
      ],
    },
  ],

  cta: {
    text: "想了解组织机制与科研小组分工，可查看组织架构页面；欢迎直接报名加入。",
    links: [
      { label: "组织架构", href: "/organization" },
      { label: "加入我们", href: "/join" },
      { label: "新闻动态", href: "/news/" },
    ],
  },
} as const;

export const aboutPageMedia = mergeSlotMedia(aboutPage.media, aboutPhotoSrc);
