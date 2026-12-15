export type AchievementType = "national" | "campus" | "competition" | "media";

export interface Achievement {
  id: string;
  title: string;
  date: string;
  level: string;
  type: AchievementType;
  awardCount?: number;
  issuer: string;
  imageCaption?: string;
  imageSrc?: string;
  imageCredit?: string;
  summary: string;
  highlights: string[];
  evidenceLabel: string;
  evidenceUrl?: string;
}

export const achievements: Achievement[] = [
  {
    id: "china-computing-valley-ai-2026",
    title: "AI 探索者联盟两支队伍获中国算谷人工智能大赛三等奖",
    date: "2026年12月6日",
    level: "三等奖（两项）",
    type: "competition",
    awardCount: 2,
    issuer: "2026年中国算谷人工智能大赛组委会",
    imageCaption: "13-中国算谷人工智能大赛三等奖名单",
    summary: "社团「岐黄算诊」团队凭国产算力算子开发与兼容数据分析平台获三等奖，「原声智鉴」团队凭基于说话人无关特征驱动的深度伪造攻防平台也获三等奖。",
    highlights: ["岐黄算诊", "原声智鉴"],
    evidenceLabel: "庆阳职业技术学院公布的三等奖名单",
    evidenceUrl: "https://mp.weixin.qq.com/s/lUrOMSPTRNCemRbdy9jUKQ",
  },
  {
    id: "autumn-training-project-2026",
    title: "“AI技术启航”人工智能系列周训获校级项目化活动立项",
    date: "2026年11月5日",
    level: "学生社团项目化活动立项",
    type: "campus",
    issuer: "共青团兰州大学委员会",
    imageCaption: "12-AI技术启航秋季项目化活动立项",
    summary: "校团委将社团申报的“AI技术启航”——人工智能系列周训活动列入 2026 年秋季学期学生社团项目化活动立项名单，活动类型为学术科技类。",
    highlights: ["秋季学期", "学术科技类", "人工智能周训"],
    evidenceLabel: "校团委正式立项名单（第 1 页第 6 项）",
    evidenceUrl: "https://tuanwei.lzu.edu.cn/tuanwei/upload/files/20261105/fe6617be90aa42919b9edc4afccb81b3.pdf",
  },
  {
    id: "club-a-rating-2026",
    title: "AI 探索者联盟获评兰州大学 A 级学生社团",
    date: "2026年11月27日",
    level: "校级 A 级社团",
    type: "campus",
    issuer: "共青团兰州大学委员会",
    imageCaption: "10-兰州大学A级社团",
    summary: "在兰州大学 2026 年学生社团分级考核中，AI 探索者联盟获评 A 级。注册名单将社团列为学术科技类，业务指导单位为人工智能学院。",
    highlights: ["学生社团分级考核", "学术科技类"],
    evidenceLabel: "2026 年分级考核合格予以注册名单（第 2 页）",
    evidenceUrl: "https://tuanwei.lzu.edu.cn/tuanwei/upload/files/20261127/172eda2a6b1e451bbd082ad78179cdfa.pdf#page=2",
  },
  {
    id: "hangzhou-embodied-ai-2026",
    title: "“AI杭州 码动未来”大赛 AI+具身智能赛道高校组一等奖",
    date: "2026年10月31日",
    level: "高校组一等奖",
    type: "competition",
    issuer: "2026“AI杭州 码动未来”AI模型智能体创新大赛",
    imageCaption: "11-具身智能赛道高校组一等奖",
    summary: "曹正源带队以《毫厘之差——具身智能 VLA 接触执行校准引擎》参赛，获得 AI+具身智能赛道高校组一等奖。",
    highlights: ["具身智能", "接触执行校准", "队长曹正源"],
    evidenceLabel: "AI+具身智能赛道高校组获奖证书",
    evidenceUrl: "/assets/page-photos/achievements/11-具身智能赛道高校组一等奖.jpg",
  },
  {
    id: "youth-tech-club-support-plan-2026",
    title: "成功申报 2026 年全国青少年科技社团支持计划",
    date: "2026年",
    level: "国家级社团支持计划",
    type: "national",
    issuer: "中国科协青少年科技中心",
    imageCaption: "01-全国青少年科技社团支持计划",
    summary:
      "社团成功申报“2026年全国青少年科技社团支持计划”，进入面向青少年科技社团高质量发展的支持体系。",
    highlights: ["全国青少年科技社团支持计划", "科技创新后备人才培养", "社团建设与科协资源联动"],
    evidenceLabel: "推荐函与现场授牌资料",
  },
  {
    id: "top-ten-student-club-advisor-2025-2026",
    title: "社团指导老师杨裔教授获评兰州大学十佳学生社团指导老师",
    date: "2025-2026年度",
    level: "校级十佳指导教师",
    type: "campus",
    issuer: "兰州大学",
    imageCaption: "02-兰州大学十佳学生社团指导教师",
    summary:
      "社团指导老师杨裔教授获评 2025-2026 年度“兰州大学十佳学生社团指导老师”，体现学校对社团指导与育人成效的认可。",
    highlights: ["十佳学生社团指导老师", "社团指导与育人工作", "AI for Science 社团建设"],
    evidenceLabel: "兰州大学十佳学生社团指导教师授牌现场",
  },
  {
    id: "youth-night-school-demonstration-2026",
    title: "专业周训实践课程获评青年夜校示范项目",
    date: "2026年",
    level: "示范项目，总体评分全校第一",
    type: "campus",
    issuer: "兰州大学学生会",
    imageCaption: "03-青年夜校示范项目",
    summary:
      "社团课程“人工智能应用入门与实战”获评兰州大学 2026 年“萃英五育·青春赋能”青年夜校示范项目，总分 94 分，类别为实用技能类。",
    highlights: ["人工智能应用入门与实战", "总分 94 分", "实用技能类"],
    evidenceLabel: "青年夜校活动通知与项目评审表",
  },
  {
    id: "club-culture-festival-operation-award-2026",
    title: "获评社团文化节“心动运营社团”奖项",
    date: "2026年6月14日",
    level: "心动运营官称号",
    type: "campus",
    issuer: "校团委学生社团管理中心",
    imageCaption: "04-社团文化节心动运营社团奖",
    summary:
      "在“热爱再出发，社团‘心’体验”兰州大学 2026 年社团文化艺术节中，社团在活动策划、执行、宣传等环节表现突出，获“心动运营社团”表彰。",
    highlights: ["活动策划", "执行组织", "宣传运营"],
    evidenceLabel: "社团文化艺术节荣誉证书",
  },
  {
    id: "education-it-innovation-northwest-first-prize-2025",
    title: "教育信息技术应用创新大赛西北赛区一等奖",
    date: "2025年",
    level: "西北赛区一等奖",
    type: "competition",
    issuer: "第二届教育信息技术应用创新大赛",
    imageCaption: "05-教育信息技术应用创新大赛西北赛区一等奖",
    summary:
      "在 2025 年第二届教育信息技术应用创新大赛“目标智能检测技术应用实践赛”赛项中，兰州大学参赛成员荣获西北赛区一等奖。",
    highlights: ["目标智能检测技术应用实践赛", "兰州大学参赛团队", "指导教师：陈志文"],
    evidenceLabel: "竞赛荣誉证书",
  },
  {
    id: "gigabyte-nvidia-desktop-ai-potential-award-2026",
    title: "技嘉 × 英伟达桌面AI超算竞赛获最具开发潜力奖",
    date: "2026年7月26日",
    level: "最具开发潜力奖",
    type: "competition",
    issuer: "技嘉 × 英伟达桌面AI超算竞赛",
    imageCaption: "07-2026技嘉X英伟达 桌面AI超算竞赛 最具开发潜力奖",
    summary:
      "甘肃省人工智能与算力技术重点实验室与社团组队赴京参赛，王明明、卢凯奇、胡家瑞完成作品「岐黄AI」，在11支队伍中脱颖而出，荣获最具开发潜力奖。",
    highlights: ["岐黄AI", "48小时线下集中开发", "实验室与社团联合组队"],
    evidenceLabel: "竞赛颁奖现场与奖品资料",
  },
  {
    id: "qiyuan-jiuchi-skill-national-first-2026",
    title: "启元人工智能大赛九齿SKILL开发赛道全国第1名",
    date: "2026年8月",
    level: "全国第1名",
    type: "competition",
    issuer: "2026春季启元人工智能大赛",
    imageCaption: "08-2026 启元人工智能大赛 九齿SKILL开发赛道 全国第1名",
    summary:
      "在2026春季启元人工智能大赛九齿SKILL开发赛道中，社团刘李宏同学获全国第1名，其余参赛同学全部进入决赛。",
    highlights: ["九齿SKILL开发赛道", "刘李宏全国第1名", "参赛同学全部进入决赛"],
    evidenceLabel: "启元人工智能大赛获奖名单",
  },
  {
    id: "baidu-miaoda-cup-potential-award-2026",
    title: "第二届百度“秒哒杯”人工智能通识应用大赛最具潜力奖",
    date: "2026年",
    level: "最具潜力奖",
    type: "competition",
    issuer: "第二届百度“秒哒杯”人工智能通识应用大赛",
    imageCaption: "09-2026 第二届百度秒哒杯人工智能通识应用大赛 最具潜力奖",
    summary:
      "社团成员武旭颖、米杰以作品「智随访：辅助生殖妊娠结局全周期随访统计分析系统」参加第二届百度“秒哒杯”人工智能通识应用大赛，荣获最具潜力奖。",
    highlights: ["智随访", "武旭颖、米杰", "人工智能通识应用"],
    evidenceLabel: "秒哒杯作品展示与获奖资料",
  },
  {
    id: "media-yuzhong-no1-outreach-2026",
    title: "AI离我们究竟有多远？兰州大学人工智能学院把一堂科普课送进榆中一中",
    date: "2026年12月14日",
    level: "科普活动报道",
    type: "media",
    issuer: "兰州大学团委",
    imageSrc: "https://tuanwei.lzu.edu.cn/tuanwei/upload/images/20261214/dee8996dbe954ad581572cbe10190e9a.png",
    imageCredit: "图源：兰州大学团委",
    summary: "兰州大学团委报道人工智能学院 AI 探索者联盟走进榆中一中开展科普讲座。刘璐围绕人工智能发展、机器人互动与信息核验，为高一年级师生讲解 AI 技术及其应用。",
    highlights: ["校园科普", "机器人互动", "信息核验"],
    evidenceLabel: "讲座结束后合影，图源：兰州大学团委",
    evidenceUrl: "https://tuanwei.lzu.edu.cn/xueyuanfengcai/2026/1214/341796.html",
  },
  {
    id: "media-ai-school-a-rating-2026",
    title: "学院首个！A级社团，获评上榜！",
    date: "2026年12月7日",
    level: "社团建设报道",
    type: "media",
    issuer: "兰州大学人工智能学院",
    imageCaption: "10-兰州大学A级社团",
    summary: "人工智能学院报道，11月27日校团委公布学生社团分级考核结果，AI探索者联盟成为学院首个获评A级的学生社团。报道回顾了社团从初评C级到获评A级的历程，也介绍了学生骨干如何依托实验室开展周训和竞赛训练。",
    highlights: ["社团分级考核", "技术周训"],
    evidenceLabel: "兰州大学2026年学生社团分级考核名单",
    evidenceUrl: "https://mp.weixin.qq.com/s/i-BR2gODx_YmQ9Myb5zUTQ",
  },
  {
    id: "media-autumn-vibe-coding-2026",
    title: "兰州大学青年夜校示范项目 暨AI探索者联盟第一周周训举行",
    date: "2026年11月26日",
    level: "周训报道",
    type: "media",
    issuer: "信息星空",
    imageSrc: "/assets/events/2026-autumn/vibe-coding.jpg",
    summary: "11月14日晚，秋季第一周周训在榆中校区秦岭堂B109举行。胡家瑞以制作个人主页为例，带同学们在WorkBuddy中整理文字和图片、描述页面需求，再根据预览调整布局。课上还演示了用定时任务整理AI资讯的方法。",
    highlights: ["秋季第一周", "WorkBuddy"],
    evidenceLabel: "秋季第一周 Vibe Coding 周训现场",
    evidenceUrl: "https://mp.weixin.qq.com/s/IJcLybnDtjCQiKZ5WfyIcw",
  },
  {
    id: "media-spring-vibe-coding-2026",
    title: "兰州大学青年夜校示范项目暨第六周周训举行",
    date: "2026年6月23日",
    level: "周训报道",
    type: "media",
    issuer: "信息星空",
    summary: "6月17日，胡家瑞在秦岭堂主讲春季第六周周训，主题为Vibe Coding与Skill。他从AI生成的代码偏离需求的案例讲起，带同学们练习拆分任务、补充上下文，并在每一步检查代码是否按预期运行。",
    highlights: ["春季第六周", "AI辅助编程"],
    evidenceLabel: "阅读微信原文",
    evidenceUrl: "https://mp.weixin.qq.com/s/aLJQWMwgXZOAY2Lh64Mqzg",
  },
  {
    id: "official-media-spicy-hotpot-report-2026",
    title: "兰州大学官方媒体深度报道社团科研实践",
    date: "2026年3月3日",
    level: "官方专题报道",
    type: "media",
    issuer: "兰州大学官方微信公众号",
    imageCaption: "06-官方媒体深度报道",
    summary:
      "兰州大学官方微信公众号发布《麻辣烫爆火背后，兰大团队在行动！》专题报道，介绍杨裔教授带领实验室与社团核心成员，运用大数据与人工智能技术开展天水麻辣烫文旅消费数据分析的实践。",
    highlights: ["大数据与人工智能技术", "文旅消费数据分析", "实验室与社团核心成员参与"],
    evidenceLabel: "兰州大学官方微信公众号专题报道",
  },
  {
    id: "media-mao-rui-lecture-2025",
    title: "聚焦AI前沿，赋能青年成长——信息科学与工程学院举办“笃信力行·赋能致远”学生骨干综合能力提升计划第五讲",
    date: "2025年12月8日",
    level: "讲座报道",
    type: "media",
    issuer: "信息星空",
    summary: "12月4日，深圳大学毛睿教授在榆中校区天山堂B404为200余名师生讲解人工智能与大模型的技术演进，并与同学讨论算法透明度、数据隐私和能源消耗。AI探索者联盟与甘肃省人工智能与算力技术重点实验室、学院团委和学生会共同组织了这场讲座。",
    highlights: ["毛睿教授", "人工智能与大模型"],
    evidenceLabel: "阅读微信原文",
    evidenceUrl: "https://mp.weixin.qq.com/s/6pwb2uNrbFfYkM9KlkFmuw",
  },
  {
    id: "media-school-ai-youth-day-2025",
    title: "信息科学与工程学院成功举办“AI赋能，智创未来”示范性主题团日活动——聚焦人工智能前沿 激发青年科创担当",
    date: "2025年3月22日",
    level: "学院活动报道",
    type: "media",
    issuer: "信息星空",
    summary: "3月20日，信息科学与工程学院在榆中校区致远楼报告厅举办主题团日。博士生邢骞一现场演示DeepSeek辅助编程和制作演示文稿，本科生宁睿轩以智能体与人类协作为例，讨论AI时代的技术竞争力。",
    highlights: ["学院主题团日", "DeepSeek应用"],
    evidenceLabel: "阅读微信原文",
    evidenceUrl: "https://mp.weixin.qq.com/s/eKzQhN05R3gbSkS6bv4Tgg",
  },
];

export const achievementCategories: {value:AchievementType;label:string}[] = [
  {value:"competition",label:"竞赛获奖"},{value:"campus",label:"校级荣誉与立项"},
  {value:"national",label:"国家计划"},{value:"media",label:"媒体报道"}
];

export const competitionAwardCount = achievements
  .filter(item=>item.type==="competition")
  .reduce((total,item)=>total+(item.awardCount??1),0);

export const achievementStats = [
  { value: achievements.length, label: "项成果条目", desc: "国家计划、校级荣誉、竞赛与媒体报道" },
  { value: achievements.filter((item) => item.type === "campus").length, label: "项校级荣誉与立项", desc: "社团评级、指导教师、周训课程与校园活动" },
  { value: competitionAwardCount, label: "项竞赛获奖", desc: "涵盖具身智能、模型开发与人工智能应用" },
];

export const achievementTimeline = [
  { date: "2026年12月", title: "中国算谷人工智能大赛", desc: "社团「岐黄算诊」「原声智鉴」两支队伍各获三等奖。" },
  { date: "2026年11月", title: "获评 A 级学生社团", desc: "通过兰州大学学生社团年度分级考核。" },
  { date: "2026年11月", title: "秋季周训获校级立项", desc: "“AI技术启航”列入学术科技类项目化活动名单。" },
  { date: "2026年10月", title: "AI 模型智能体创新大赛", desc: "10 月 31 日，《毫厘之差》在杭州决赛中获 AI+具身智能赛道高校组一等奖。" },
  { date: "2026年8月", title: "启元人工智能大赛", desc: "九齿SKILL开发赛道获全国第1名。" },
  { date: "2026年", title: "百度秒哒杯", desc: "「智随访」获第二届人工智能通识应用大赛最具潜力奖。" },
  { date: "2026年7月", title: "桌面AI超算竞赛", desc: "「岐黄AI」获技嘉×英伟达最具开发潜力奖。" },
  { date: "2026年6月", title: "社团文化艺术节表彰", desc: "获评“心动运营社团”奖项。" },
  { date: "2026年", title: "青年夜校示范项目", desc: "人工智能应用入门与实战课程获评示范项目。" },
  { date: "2026年", title: "全国青少年科技社团支持计划", desc: "社团成功申报国家级支持计划。" },
  { date: "2026年3月", title: "官方媒体专题报道", desc: "兰州大学官方公众号报道社团科研实践。" },
  { date: "2025年", title: "教育信息技术应用创新大赛", desc: "荣获西北赛区一等奖。" },
] as const;
