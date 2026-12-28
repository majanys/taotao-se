// ─────────────────────────────────────────────────────────────
// Videos. Add one entry per video and language.
// 视频列表：每个视频、每种语言一条。上了 YouTube 就填 youtube（视频 ID），
// 填了 youtube 以后可以删掉 file，网站上就不再存放视频文件。
// ─────────────────────────────────────────────────────────────

export type VideoLang = 'zh' | 'en' | 'sv';

export interface Video {
  id: string;
  series: keyof typeof SERIES;
  lang?: VideoLang;       // leave out until the spoken language is confirmed
  alsoIn?: VideoLang[];   // further languages to list it under, e.g. burned-in subtitles
  title: string;          // in the video's own language
  titleEn?: string;       // English gloss, shown under non-English titles
  titleZh?: string;       // Chinese gloss, used instead of titleEn on the Chinese page
  ep?: number;            // episode number within the series
  date: string;           // YYYY-MM-DD
  duration?: string;      // m:ss
  file?: string;          // self-hosted web copy under /public, e.g. /videos/x.mp4
  poster?: string;        // cover image under /public
  youtube?: string;       // YouTube video ID
  xiaohongshu?: string;   // full URL
  channels?: string;      // WeChat Channels (视频号) URL
  article?: string;       // related article path on this site
  note?: string;
  noteZh?: string;
}

// `alsoIn` on a series lists all its videos under a further language in the filter,
// without tagging them with it (e.g. Swedish lessons made for Chinese speakers).
export const SERIES: Record<
  'ai-newsletter' | 'year-in-review' | 'ai-in-practice' | 'swedish-at-work' | 'sweden' | 'just-for-fun' | 'body-consciousness-soul',
  { en: string; zh: string; blurb: string; blurbZh: string; alsoIn?: VideoLang[] }
> = {
  // Shown on /newsletter/ and /zh/newsletter/, and as a group on the videos page.
  // One entry per issue and language, without `ep`: the newest issue comes first.
  // AI newsletter 单独一页：每期每种语言加一条，series 填 'ai-newsletter'，不填 ep。
  'ai-newsletter': {
    en: 'What did AI do this week?',
    zh: '这周 AI 干了啥？',
    blurb: 'AI news for people who work in the Nordics. The review of 2026 is out, and a short video follows every week from January 2027.',
    blurbZh: '写给北欧职场人的 AI 新闻。2026 年终总结已经上线，2027 年 1 月起每周一期短视频。',
  },
  'year-in-review': {
    en: 'Year in review',
    zh: '年度回顾',
    blurb: 'Looking back at 2026 and ahead to 2027.',
    blurbZh: '回顾 2026，也看看 2027。',
  },
  'ai-in-practice': {
    en: 'AI in practice',
    zh: 'AI 落地观察',
    blurb: 'What actually works when companies put AI to use, with the data behind it.',
    blurbZh: '企业把 AI 用起来时，真正有效的是什么，以及背后的数据。',
  },
  'swedish-at-work': {
    en: 'Swedish at work',
    zh: '职场瑞典语',
    blurb: 'Short dialogues in workplace Swedish, with Swedish and English subtitles.',
    blurbZh: '职场常用瑞典语的短对话，配瑞典语和英语字幕。',
    alsoIn: ['zh'],
  },
  'sweden': {
    en: 'Life in Sweden',
    zh: '瑞典生活',
    blurb: 'Swedish culture, people and everyday life, from someone who has lived here for more than sixteen years.',
    blurbZh: '在瑞典生活了十六年多，聊聊这里的文化、人和日常。',
  },
  'just-for-fun': {
    en: 'Just for fun',
    zh: '轻松一刻',
    blurb: 'Short, silly videos for a quick laugh.',
    blurbZh: '搞笑小短片，看完笑一笑。',
  },
  'body-consciousness-soul': {
    en: 'Body · Consciousness · Soul',
    zh: '身体 · 意识 · 魂',
    blurb: 'Ten short episodes in Chinese, English and Swedish, drawn from one long essay.',
    blurbZh: '十集短视频，中文、英文、瑞典语三个版本，来自同一篇长文。',
  },
} as const;

export const VIDEOS: Video[] = [
  {
    id: 'newsletter-2026-zh', series: 'ai-newsletter', lang: 'zh',
    title: '2026 北欧职场 AI 关注点：AI 入职了，谁来当它的主管？',
    titleEn: 'AI at Work in the Nordics 2026: Who Manages the AI Agents?',
    date: '2026-12-26', duration: '6:41', youtube: 'VyJQ43mjjsQ',
    note: 'The 2026 review in Chinese: Copilot billed by usage, agents without a manager, the EU AI Act, and what changed for creators.',
    noteZh: '2026 年终总结：Copilot 按用量收费，AI 智能体归谁管，欧盟 AI Act 的进度，以及做内容的人该看什么。',
  },
  {
    id: 'newsletter-2026-en', series: 'ai-newsletter', lang: 'en',
    title: 'AI at Work in the Nordics 2026: Who Manages the AI Agents?',
    date: '2026-12-26', duration: '7:18', youtube: 'VL-xMxeL578',
    note: 'The 2026 review: Copilot billed by usage, agents without a manager, the EU AI Act, and what changed for creators. Plus two settings worth checking today.',
    noteZh: '2026 年终总结的英语版。',
  },
  {
    id: 'newsletter-2026-sv', series: 'ai-newsletter', lang: 'sv', alsoIn: ['en'],
    title: 'AI på jobbet 2026: vem är chef för AI-agenten?',
    titleEn: "AI at work 2026: who is the AI agent's manager?",
    date: '2026-12-26', duration: '7:41', youtube: 'nf3YUqQt2fI',
    note: 'The 2026 review in Swedish, with Swedish and English subtitles, and three Swedish expressions to learn at the end.',
    noteZh: '2026 年终总结的瑞典语版，配瑞典语和英语字幕，结尾还教三个瑞典语表达。',
  },
  {
    id: 'broken-glass-zh', series: 'just-for-fun', lang: 'zh',
    title: '玻璃碎了，我也破防了😂',
    titleEn: 'The glass broke, and so did I',
    date: '2026-12-26', youtube: 'a2bfAbNs6S4',
  },
  {
    id: 'broken-glass-sv', series: 'just-for-fun', lang: 'sv',
    title: 'Glaset gick i kras – och jag med 😂',
    titleEn: 'The glass broke, and so did I',
    date: '2026-12-26', youtube: 'XQhT-epMf9c',
  },
  {
    id: 'letter-to-myself-sv', series: 'sweden', lang: 'sv', alsoIn: ['en'],
    title: 'Till dig som nyss kom, och som blev kvar',
    titleEn: 'To you who just arrived, and who stayed',
    date: '2026-12-24', duration: '2:48', youtube: '9-H1xVdj9Zo',
    note: 'A letter to myself after sixteen years in Sweden. In Swedish, with Swedish and English subtitles.',
    noteZh: '在瑞典十六年，写给自己的一封信。瑞典语配音，瑞典语和英文双语字幕。',
  },
  {
    id: 'letter-to-myself-zh', series: 'sweden', lang: 'zh',
    title: '写给瑞典年龄16岁的自己',
    titleEn: 'To myself, sixteen Swedish years old',
    date: '2026-12-24', duration: '2:51', youtube: 'tnn7ZZdQbSc',
    note: 'A letter to myself after sixteen years in Sweden. In Chinese, with Chinese subtitles.',
    noteZh: '在瑞典十六年，写给自己的一封信。中文配音，中文字幕。',
  },
  {
    id: 'my-2026', series: 'year-in-review', lang: 'en',
    title: 'My 2026: Traces of a Life Lived',
    date: '2026-12-24', duration: '15:09', youtube: 'k-7vRpHHsA4',
  },
  {
    id: 'south-sweden-zh', series: 'sweden', lang: 'zh',
    title: '瑞典南部',
    date: '2026-11-21', duration: '3:31', youtube: '9LcEqzK2YNg',
  },
  {
    id: 'nobel-2026', series: 'sweden', lang: 'zh',
    title: 'Nobel Prize 2026: ceremony and banquet',
    date: '2026-12-11', duration: '4:38', youtube: 'iGZxJGgkc3M',
  },
  {
    id: 'olof-palme', series: 'sweden', lang: 'zh',
    title: 'Swedish Prime Minister Olof Palme',
    date: '2026-12-12', duration: '4:09', youtube: 'pMTgWBNQTko',
  },
  {
    id: 'lucia-2026', series: 'sweden', lang: 'zh',
    title: 'Sweden Santa Lucia 2026',
    date: '2026-12-12', duration: '4:21', youtube: '9nqhj3_nX2M',
  },
  {
    id: 'sweden-denmark-cousins-zh', series: 'sweden', lang: 'zh',
    title: '瑞典丹麦，一对别扭的表兄弟',
    date: '2026-12-13', duration: '3:54', youtube: 'u_kl_-LzYzw',
  },
  {
    id: 'sweden-lu-xun-zh', series: 'sweden', lang: 'zh',
    title: '瑞典的鲁迅',
    date: '2026-12-13', duration: '3:28', youtube: 'Ypqg3xjAz4E',
  },
  {
    id: 'fur-coat-sv', series: 'sweden', lang: 'sv',
    title: 'En päls som fick mig att inse hur lyckligt lottad jag är',
    titleEn: 'A fur coat that made me realise how lucky I am',
    date: '2026-12-19', duration: '3:50', youtube: 'PEZw4frg3Sw',
  },
  {
    id: 'bytedance-reorg-en', series: 'ai-in-practice', lang: 'en',
    title: "AI transformation: step one isn't buying tools. What ByteDance's reorganisation shows",
    date: '2026-12-28', duration: '3:51', youtube: 'BNmPZ8-WfzI',
    article: '/writing/capability-platforms-bytedance-reorganisation/',
  },
  {
    id: 'bytedance-reorg-zh', series: 'ai-in-practice', lang: 'zh',
    title: '字节跳动为什么动了自己的组织？AI 转型第一步，不是买工具',
    titleEn: "AI transformation: step one isn't buying tools. What ByteDance's reorganisation shows",
    date: '2026-12-28', duration: '3:22', youtube: 'lbCa3DkZbjg',
    article: '/zh/writing/capability-platforms-bytedance-reorganisation/',
  },
  {
    id: 'ai-six-percent', series: 'ai-in-practice', lang: 'en',
    title: 'Same AI, different results: what the 6% of companies making money do differently',
    date: '2026-12-14', duration: '9:12', youtube: 'CtLrQqcTVSA',
    article: '/writing/ai-six-percent-what-they-do-right/',
  },
  {
    id: 'europe-ai-behind', series: 'ai-in-practice', lang: 'en',
    title: 'Is Europe behind on AI? 72% of large Swedish companies already use it',
    date: '2026-12-14', duration: '10:26', youtube: 'zEQgyH8e4hA',
    article: '/writing/europe-ai-behind-half-right/',
  },
  {
    id: 'bcs-ep1-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'After we die, where do the body, consciousness and soul go?', ep: 1,
    date: '2026-12-23', duration: '2:23', youtube: 'afObpysU1VE',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep2-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'Creativity has eight levels. Which level is AI on? And you?', ep: 2,
    date: '2026-12-23', duration: '2:23', youtube: '3B5W5380hfI',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep3-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'Be a gardener, not an architect: why reorganisations grow back', ep: 3,
    date: '2026-12-23', duration: '2:55', youtube: '7ybdymAiPjQ',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep4-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'Will AI make people more equal? Half yes, half no', ep: 4,
    date: '2026-12-23', duration: '2:42', youtube: 'F9QSMKQwa9g',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep5-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'Why do I keep publishing? The one who gains most is me', ep: 5,
    date: '2026-12-23', duration: '2:25', youtube: '1xMgo-8UJMU',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep6-en', series: 'body-consciousness-soul', lang: 'en',
    title: "There's a universe in my head", ep: 6,
    date: '2026-12-23', duration: '2:16', youtube: 'CCSNdx4EDkI',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep7-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'Can fate be calculated? The story of Yuan Liaofan', ep: 7,
    date: '2026-12-23', duration: '2:44', youtube: 'TYtPX2DxugI',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep1-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '人死以后，身体、意识、魂去了哪里？', ep: 1,
    titleEn: 'After we die, where do the body, consciousness and soul go?',
    date: '2026-12-24', youtube: '1yia0YhxGNQ',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep2-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '创造力有八个等级：AI 在第几级？你呢？', ep: 2,
    titleEn: 'Creativity has eight levels. Which level is AI on? And you?',
    date: '2026-12-24', youtube: '4GqcVDSeQVM',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep3-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '做园丁，不做建筑师：公司为什么越重组，越像原来？', ep: 3,
    titleEn: 'Be a gardener, not an architect: why reorganisations grow back',
    date: '2026-12-24', youtube: 'gA27_af4mZI',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep4-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: 'AI 真的让人更平等吗？答案是一半是，一半不是', ep: 4,
    titleEn: 'Will AI make people more equal? Half yes, half no',
    date: '2026-12-24', youtube: 'TM5AtWyee0A',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep5-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '为什么我要坚持输出？最大的受益者，是我自己', ep: 5,
    titleEn: 'Why do I keep publishing? The one who gains most is me',
    date: '2026-12-24', youtube: '6JBQv4FWKo4',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep6-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '我脑子里有一个宇宙：一粒微尘见大千', ep: 6,
    titleEn: 'There\'s a universe in my head',
    date: '2026-12-24', youtube: 'fKovbYenoXk',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep7-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '命，能被算出来吗？袁了凡的故事', ep: 7,
    titleEn: 'Can fate be calculated? The story of Yuan Liaofan',
    date: '2026-12-24', youtube: 'CufIjn0Nayc',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep8-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '混沌期，怎样给自己减熵？秩序需要一直投入', ep: 8,
    titleEn: 'In chaos, how do you lower your entropy?',
    date: '2026-12-24', youtube: 'DltmBVsF8Eg',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep9-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '做钻石，还是做火焰？我们本身就是火焰', ep: 9,
    titleEn: 'Be a diamond, or a flame? We are flames',
    date: '2026-12-24', youtube: 'ZRKmlPOke1g',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep10-zh', series: 'body-consciousness-soul', lang: 'zh',
    title: '你一直戴着一副看不见的眼镜：什么时候摘下，什么时候戴上', ep: 10,
    titleEn: 'You\'ve always worn invisible glasses',
    date: '2026-12-24', youtube: 'ilhS3d8GDXI',
    article: '/zh/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep8-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'In chaos, how do you lower your entropy?', ep: 8,
    date: '2026-12-24', youtube: 'JqwK5wnMmbM',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep9-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'Be a diamond, or a flame? We are flames', ep: 9,
    date: '2026-12-24', youtube: 'W6wJA1mAVuE',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'bcs-ep10-en', series: 'body-consciousness-soul', lang: 'en',
    title: 'You\'ve always worn invisible glasses', ep: 10,
    date: '2026-12-24', youtube: 'guTcDrZ8hlY',
    article: '/writing/body-consciousness-soul-2026/',
  },
  {
    id: 'swedish-at-work-ep5', series: 'swedish-at-work', lang: 'sv', alsoIn: ['en'],
    title: 'Lite kortare', titleZh: '短一点点', ep: 5,
    titleEn: 'A little shorter',
    date: '2026-12-26', duration: '1:33', youtube: 'jfL3nGTKqsk',
    note: 'Your boss says the slides could be "a little shorter". How much is that, and how do you ask?',
    noteZh: '老板说“短一点点”，到底是短多少？学三句问清楚用的瑞典语。',
  },
  {
    id: 'swedish-at-work-ep6', series: 'swedish-at-work', lang: 'sv', alsoIn: ['en'],
    title: 'På svenska, tack', titleZh: '请说瑞典语', ep: 6,
    titleEn: 'In Swedish, please',
    date: '2026-12-26', duration: '1:39', youtube: 'l3mODwpDT7o',
    note: 'You speak Swedish and they answer in English: how to switch back politely, with a taste of the Skåne dialect.',
    noteZh: '你说瑞典语，对方偏要说英语，怎么客气地换回来？顺便听听斯科讷方言。',
  },
  {
    id: 'swedish-first-day', series: 'swedish-at-work', lang: 'sv', alsoIn: ['en'],
    title: 'Första dagen', titleZh: '第一天', ep: 2,
    titleEn: 'Your first day at work',
    date: '2026-12-24', duration: '1:05', youtube: 'G6BCYGD6wF0',
    note: 'Meeting your mentor, a tour of the office, setting up your computer and a new colleague.',
    noteZh: '上班第一天：见导师、参观办公室、配置电脑，再认识一位新同事。',
  },
  {
    id: 'swedish-interview-01',
    series: 'swedish-at-work',
    lang: 'sv',
    alsoIn: ['en'],
    title: 'Anställningsintervjun', titleZh: '面试篇', ep: 1,
    titleEn: 'The job interview',
    date: '2026-12-23',
    duration: '1:45',
    file: '/videos/swedish-interview-01.mp4',
    poster: '/videos/swedish-interview-01.jpg',
    note: 'Seven common interview questions, answered in my own (cloned) voice.',
    noteZh: '七个常见面试问题，用我自己的克隆声音回答。',
  },
];

export const LANG_LABEL: Record<VideoLang, { en: string; zh: string }> = {
  zh: { en: 'Chinese', zh: '中文' },
  en: { en: 'English', zh: '英文' },
  sv: { en: 'Swedish', zh: '瑞典语' },
};

export type SeriesKey = keyof typeof SERIES;
/** The newsletter page shows its own series; the videos page shows everything. */
export const videosFor = (page: 'videos' | 'newsletter') =>
  page === 'videos' ? VIDEOS : VIDEOS.filter((v) => v.series === 'ai-newsletter');
