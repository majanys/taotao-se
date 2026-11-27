// CV content, English and Chinese side by side. Edit here; both /cv/ and /zh/cv/ update.
// 简历内容（中英对照）。改这里，两个语言页面都会更新。

type T = { en: string; zh: string };

export const CV = {
  intro: {
    en: 'A fast learner and people-first leader who thrives in new environments: building strong teams from the ground up, executing efficiently to make change happen, and thinking strategically about what organisations need.',
    zh: '我是一名学习能力强、以人为本的领导者，能够快速适应新环境：擅长从零组建团队，高效执行、推动变革落地，并具备战略思维，精准把握组织所需。',
  } as T,

  contact: {
    email: 'majanys@gmail.com',
    phone: '+46 764 298 409',
    phoneHref: 'tel:+46764298409',
    linkedin: 'https://www.linkedin.com/in/tao-ma-621b484/',
  },

  results: [
    { n: '−50%', label: { en: 'Cost · 6 → 2 months', zh: '成本 · 6 → 2 个月' },
      text: { en: 'BESTÅ volume image creation with 3D and automation: production cycle cut from six to two months and cost halved.', zh: 'BESTÅ 大批量图像项目，用 3D 与自动化生产：周期从六个月缩短到两个月，成本减半。' } },
    { n: '60+', label: { en: 'AI use cases · 300+ colleagues', zh: 'AI 用例 · 300+ 同事' },
      text: { en: 'AI framework and ways of working across Digital, Strategy and Production, delivered with a ~20-person cross-functional team.', zh: '覆盖数字、战略与生产三大领域的 AI 框架与工作方式，由约 20 人的跨职能团队推进。' } },
    { n: '0 → 12', label: { en: 'Permanent staff + 4–8 external', zh: '正式员工 + 4–8 名外部人员' },
      text: { en: 'A new production development team, built from scratch in 2020 and led as line manager until 2026.', zh: '2020 年从零组建全新的生产发展团队，并作为直线经理带领至 2026 年。' } },
  ],

  proud: [
    { title: { en: 'Built a team from zero to excellence', zh: '从零开始，打造卓越团队' },
      text: { en: 'In 2020, amid organisational uncertainty, I built a new production development team from scratch (12 permanent colleagues plus 4–8 external specialists) and led it as line manager for six years. I created an environment where people felt safe to grow, take ownership and exceed their own expectations. Watching them become confident, capable professionals is the achievement I value most.',
              zh: '2020 年，在组织不确定的背景下，我从零组建了一支全新的生产发展团队（12 名正式员工，另有 4–8 名外部专家），并作为直线经理带领了六年。我营造了一个让每个人都能安心成长、主动担责、超越自我的环境。看着他们成长为自信而有能力的专业人才，是我最珍视的成就。' } },
    { title: { en: 'Designed systems, refined ways of working', zh: '设计系统，优化工作方式与流程' },
      text: { en: 'In the chaos of organisational transition, I found patterns and created structure. I designed the SPR Photo Production Methodology, a scalable system still in use today. More recently, I built IMC’s AI Use Case Framework and the 2026 New Ways of Working Onboarding Plan from scratch: 60+ use cases identified, 300+ colleagues reached, and transformation turned into a repeatable, human-centred process.',
              zh: '在组织变革的混沌中，我发现规律，创造结构。设计了 SPR 照片生产方法论，一个至今仍在使用的可扩展系统。近年来，从零构建了 IMC 的 AI 用例框架和 2026 年新工作方式入职计划：识别 60 多个用例，覆盖 300 多名同事，把变革变成可重复、以人为本的流程。' } },
    { title: { en: 'Chose growth over comfort', zh: '选择成长，而非安逸' },
      text: { en: 'At a crossroads in my life, without financial security or a clear path, I made the bold decision to leave my past behind and start completely fresh in Sweden. No safety net. No guarantees. Just deep belief in my own potential and responsibility to my inner voice. That choice shaped everything I am and everything I build.',
              zh: '在人生的十字路口，没有经济保障，没有清晰的方向，我做出了勇敢的决定：放下过去，在瑞典重新开始。没有安全网，没有任何保证。只有对自身潜力的深信，以及对内心声音的责任。那个选择，塑造了今天的我，也塑造了我所创造的一切。' } },
  ],

  summary: [
    { en: '14 years at IKEA (Inter IKEA Group), from 3D coordination to leading development and AI transformation', zh: '在 IKEA（Inter IKEA 集团）工作 14 年，从 3D 协调做到发展与 AI 转型的负责人' },
    { en: '10+ years leading complex projects and development initiatives', zh: '10 年以上领导复杂项目和发展计划的经验' },
    { en: '7+ years of line management and organisational development', zh: '7 年以上直线管理与组织发展经验' },
    { en: '5+ years leading AI adoption, governance and change management', zh: '5 年以上领导 AI 落地、治理与变革管理的经验' },
    { en: 'International background: studies in China, Germany and Italy; 15+ years living and working in Sweden', zh: '国际背景：在中国、德国和意大利求学；在瑞典生活工作 15 年以上' },
    { en: 'Swedish citizen, committed to lifelong learning; PMP exam scheduled for December 2026', zh: '瑞典公民，坚持终身学习；PMP 考试定于 2026 年 12 月' },
  ] as T[],

  strengths: [
    { en: 'Transformation & change leadership', zh: '变革领导力' },
    { en: 'AI adoption & governance', zh: 'AI 落地与治理' },
    { en: 'Strategy', zh: '战略' },
    { en: 'Vision for new systems', zh: '新系统愿景' },
    { en: 'Organisational development', zh: '组织发展' },
    { en: 'People leadership', zh: '人才领导力' },
    { en: 'Programme & project management', zh: '项目群与项目管理' },
    { en: 'Process optimisation & automation', zh: '流程优化与自动化' },
    { en: 'Facilitation', zh: '引导与促进' },
    { en: 'Complex problem solving', zh: '复杂问题解决' },
    { en: 'Coaching & mentoring', zh: '辅导与指导' },
    { en: 'Cross-cultural communication', zh: '跨文化沟通与管理' },
  ] as T[],

  method: [
    { en: 'Analyse the root cause', zh: '分析根本原因' },
    { en: 'Design the framework', zh: '设计框架' },
    { en: 'Pilot and iterate', zh: '试点与迭代' },
    { en: 'Embed and scale adoption', zh: '固化并推广' },
  ] as T[],

  experience: [
    { from: '2020-07', to: '2026-09', dates: { en: 'Jul 2020 – Sep 2026', zh: '2020.07 – 2026.09' },
      org: { en: 'IKEA IMC, Inter IKEA Group · Älmhult', zh: 'IKEA IMC，Inter IKEA 集团 · 阿尔姆胡特' },
      role: { en: 'Production Development Manager', zh: '生产发展经理' },
      points: [
        { en: 'Built a new team from scratch and led it as line manager: 12 permanent staff plus 4–8 external specialists', zh: '从零组建新团队并担任直线经理：12 名正式员工，另有 4–8 名外部专家' },
        { en: 'Designed the AI framework and ways of working across Digital, Strategy and Production; co-led the set-up of IMC’s AI development structure', zh: '设计覆盖数字、战略与生产的 AI 框架与工作方式；共同主导 IMC 人工智能发展架构的建立' },
        { en: 'Led a ~20-person cross-functional AI team; identified 60+ business-value-based use cases and reached 300+ colleagues', zh: '带领约 20 人的跨职能 AI 团队，识别 60 多个基于商业价值的用例，覆盖 300 多名同事' },
        { en: 'Project leader for BESTÅ volume image creation: production cycle from 6 to 2 months, cost reduced by 50%', zh: '担任 BESTÅ 大批量图像项目负责人：生产周期从 6 个月缩短到 2 个月，成本降低 50%' },
        { en: 'Analysed a full year of non-approved images, found the root causes and supported leadership decisions on workflow', zh: '分析全年未通过审核的图片，找出根本原因，支持管理层的流程决策' },
        { en: 'Led competence mapping and development; built online and offline communities', zh: '主导能力盘点与发展；建立线上线下社区' },
      ] as T[] },
    { from: '2019-03', to: '2020-07', dates: { en: 'Mar 2019 – Jul 2020', zh: '2019.03 – 2020.07' },
      org: { en: 'IKEA IMC · Älmhult', zh: 'IKEA IMC · 阿尔姆胡特' },
      role: { en: 'Manager, InPack, OnPack & Store Communication', zh: '经理，内包装、外包装及门店传播' },
      points: [
        { en: 'Managed a team of ~15 people and led the shift to a new working system', zh: '管理约 15 人的团队，主导工作体系转型' },
        { en: 'Led three proof-of-concept prototypes of interactive assembly instructions', zh: '主导互动式装配说明的三个概念验证原型' },
        { en: 'Coached and mentored team members through the change', zh: '在变革中辅导和指导团队成员' },
      ] as T[] },
    { from: '2014-08', to: '2019-03', dates: { en: 'Aug 2014 – Mar 2019', zh: '2014.08 – 2019.03' },
      org: { en: 'IKEA Communications · Älmhult', zh: 'IKEA 传播 · 阿尔姆胡特' },
      role: { en: 'Project Leader, 3D Models and Picture Production', zh: '项目负责人，3D 模型与图像生产' },
      points: [
        { en: 'Led large-scale imagery and film content production projects (e.g. METOD volume production)', zh: '主导大规模图像与影片内容生产项目（如 METOD 批量生产）' },
        { en: '3D model production, optimisation and development', zh: '3D 模型生产、优化与开发' },
      ] as T[] },
    { from: '2012', to: '2014', dates: { en: '2012 – 2014', zh: '2012 – 2014' },
      org: { en: 'IKEA Communications · Älmhult', zh: 'IKEA 传播 · 阿尔姆胡特' },
      role: { en: 'External 3D Coordinator', zh: '外部 3D 协调员' },
      points: [{ en: 'Coordinated external suppliers and production workflows', zh: '协调外部供应商与生产流程' }] as T[] },
    { from: '2009-09', to: '2010-08', dates: { en: 'Sep 2009 – Aug 2010', zh: '2009.09 – 2010.08' },
      org: { en: 'International education agency · Beijing', zh: '国际教育机构 · 北京' },
      role: { en: 'China Recruitment Representative', zh: '中国区招生代表' },
      points: [{ en: 'Led student recruitment in China for a Norwegian university (Ålesund), covering its bachelor’s and master’s programmes', zh: '负责一所挪威大学（奥勒松）在中国的本科与硕士招生' }] as T[] },
    { from: '2001-01', to: '2006-08', dates: { en: 'Jan 2001 – Aug 2006', zh: '2001.01 – 2006.08' },
      org: { en: 'Investment Promotion Bureau, Jinan High-tech Zone · Shandong', zh: '济南高新区招商局 · 山东' },
      role: { en: 'Project Manager', zh: '项目经理' },
      points: [
        { en: 'Planned, drove and followed up investment-promotion projects end to end', zh: '负责招商引资项目的策划、推进与跟踪管理' },
        { en: 'Supported foreign companies’ market entry with market research and localisation', zh: '协助外资企业落地，提供市场调研与本地化支持' },
        { en: 'Stakeholder management across government and international partners', zh: '管理政府与国际合作方等利益相关方' },
      ] as T[] },
  ],

  education: [
    { deg: { en: 'M.A. Economics, Sociology & Law', zh: '经济学、社会学与法学硕士' },
      school: { en: 'Comparative Local Development (Erasmus Mundus CODE), University of Regensburg & University of Trento · Germany & Italy', zh: '比较地方发展（Erasmus Mundus CODE），雷根斯堡大学与特伦托大学 · 德国与意大利' },
      years: '2006 – 2009' },
    { deg: { en: 'B.A. Foreign Languages & Culture', zh: '外国语言与文化学士' },
      school: { en: 'Shandong University · China', zh: '山东大学 · 中国' }, years: '1996 – 2000' },
    { deg: { en: 'Master’s coursework, International Migration & Ethnic Relations', zh: '国际移民与族群关系硕士课程' },
      school: { en: 'Malmö University · Sweden. In parallel: Swedish for Immigrants (SFI) A–D completed', zh: '马尔默大学 · 瑞典。同期完成瑞典语 SFI A–D' }, years: '2010 – 2011' },
    { deg: { en: 'PMP · Swedish studies', zh: 'PMP · 瑞典语进修' },
      school: { en: '35-hour PMP exam preparation completed; exam December 2026. Swedish at Komvux, ongoing', zh: '已完成 35 小时 PMP 备考培训，2026 年 12 月考试；在 Komvux 持续学习瑞典语' }, years: '2026 –' },
  ],

  languages: [
    { name: { en: 'Chinese', zh: '中文' }, level: { en: 'Native', zh: '母语' } },
    { name: { en: 'English', zh: '英语' }, level: { en: 'Fluent', zh: '流利' } },
    { name: { en: 'Swedish', zh: '瑞典语' }, level: { en: 'Intermediate, improving', zh: '中级，持续提高' } },
  ],

  interests: [
    { en: 'AI & future tech', zh: 'AI 与未来科技' }, { en: 'Psychology', zh: '心理学' }, { en: 'Philosophy', zh: '哲学' },
    { en: 'Swimming', zh: '游泳' }, { en: 'Jogging', zh: '慢跑' }, { en: 'Hiking', zh: '徒步' },
    { en: 'Painting', zh: '绘画' }, { en: 'Sewing', zh: '缝纫' }, { en: 'Handicraft', zh: '手工' }, { en: 'Calligraphy', zh: '书法' },
  ] as T[],
};
