// ─────────────────────────────────────────────────────────────
// Site settings. Edit this file to change name, links and pillars.
// 网站设置：改名字、链接、栏目都在这里。
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Taotao',
  fullName: 'Ma Tao',
  url: 'https://taotao.se',
  title: 'Taotao — AI transformation, observations, ideas',
  description:
    'Notes on AI transformation, observations and ideas by Ma Tao (Taotao), a transformation and AI programme leader based in Älmhult, Sweden.',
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

export const PILLARS = {
  'ai-transformation': {
    name: 'AI transformation',
    zh: 'AI 转型',
    blurb:
      'How generative AI moves from demo to daily work: pipelines, people, process and the evidence that it actually helps.',
  },
  observations: {
    name: 'Observations',
    zh: '观察',
    blurb:
      'What I notice in work, hiring, culture and technology, with data where I have it and honesty where I don’t.',
  },
  ideas: {
    name: 'Ideas',
    zh: '想法',
    blurb:
      'Early thoughts, experiments and things worth building. Some will turn out wrong, and that is part of the point.',
  },
} as const;

export type PillarKey = keyof typeof PILLARS;
