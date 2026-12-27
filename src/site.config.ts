// ─────────────────────────────────────────────────────────────
// Site settings. Edit this file to change name, links and pillars.
// 网站设置：改名字、链接、栏目都在这里。
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Taotao',
  fullName: 'Tao Ma',
  url: 'https://taotao.se',
  title: 'Tao Ma (Taotao) · AI Transformation Leader',
  // Full name + nickname, used in page titles, bylines and structured data.
  displayName: 'Tao Ma (Taotao)',
  description:
    'Notes on AI transformation, observations and ideas by Tao Ma (Taotao), a transformation and AI programme leader based in Älmhult, Sweden.',
  tagline: 'Face inward. Embrace what comes next.',
  taglineZh: '敢于直面内心，拥抱未来。',
  location: 'Älmhult, Sweden',
  jobTitle: 'Transformation and AI programme leader',
  email: 'majanys@gmail.com',
  image: '/ma-tao.jpg',
  alumniOf: ['University of Regensburg', 'University of Trento', 'Shandong University', 'Malmö University'],
  knowsAbout: [
    'Generative AI',
    'AI transformation',
    'Production pipelines',
    'Automation',
    'Project management',
    'Change management',
    'Organisational development',
  ],
  // TODO: paste your public profile URLs. They feed the JSON-LD "sameAs"
  // that tells search engines and AI assistants these profiles are the same person.
  // 填上你的公开主页链接（LinkedIn 等），用于 GEO 身份关联。
  sameAs: [
    'https://www.linkedin.com/in/tao-ma-621b484/',
  ] as string[],
};

// Newsletter sign-up: one Kit (kit.com) form per language, so the mail can match.
// The number is in the form's address in Kit. Empty = no form on the page.
// 邮件订阅：Kit 里每种语言一个表单，填表单编号；空着就不显示。
export const KIT_FORMS: Record<'en' | 'zh', string> = { en: '10389224', zh: '10389204' };
// Visitor statistics (GoatCounter, no cookies). Numbers: https://taotao.goatcounter.com
// 访问统计，不用 cookie；数字在上面的网址看。空着就不统计。
export const GOATCOUNTER: string = 'https://taotao.goatcounter.com/count';
// Public contact address for the sign-up's privacy note. Empty = "reply to the email".
// 隐私说明里公开的联系邮箱；空着就写“直接回复邮件”。
export const NEWSLETTER_CONTACT: string = 'unomajanys@gmail.com';

export const PILLARS = {
  'ai-transformation': {
    name: 'AI transformation',
    zh: 'AI 转型',
    blurb:
      'How generative AI moves from demo to daily work: pipelines, people, process and the evidence that it actually helps.',
    blurbZh: '生成式 AI 怎样从演示走进日常工作：流程、人、方法，以及它真正有用的证据。',
  },
  observations: {
    name: 'Observations',
    zh: '观察',
    blurb:
      'What I notice in work, hiring, culture and technology, with data where I have it and honesty where I don’t.',
    blurbZh: '我在工作、招聘、文化和技术中看到的东西。有数据就用数据，没有就坦白说明。',
  },
  ideas: {
    name: 'Ideas',
    zh: '想法',
    blurb:
      'Early thoughts, experiments and things worth building. Some will turn out wrong, and that is part of the point.',
    blurbZh: '早期的思考、实验和值得动手做的事。有些会被证明是错的，这也是意义的一部分。',
  },
} as const;

export type PillarKey = keyof typeof PILLARS;
