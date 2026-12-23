// ─────────────────────────────────────────────────────────────
// Videos. Add one entry per video and language.
// 视频列表：每个视频、每种语言一条。上了 YouTube 就填 youtube（视频 ID），
// 填了 youtube 以后可以删掉 file，网站上就不再存放视频文件。
// ─────────────────────────────────────────────────────────────

export type VideoLang = 'zh' | 'en' | 'sv';

export interface Video {
  id: string;
  series: keyof typeof SERIES;
  lang: VideoLang;
  title: string;          // in the video's own language
  titleEn?: string;       // English gloss, shown under non-English titles
  ep?: number;            // episode number within the series
  date: string;           // YYYY-MM-DD
  duration: string;       // m:ss
  file?: string;          // self-hosted web copy under /public, e.g. /videos/x.mp4
  poster?: string;        // cover image under /public
  youtube?: string;       // YouTube video ID
  xiaohongshu?: string;   // full URL
  channels?: string;      // WeChat Channels (视频号) URL
  article?: string;       // related article path on this site
  note?: string;
  noteZh?: string;
}

export const SERIES = {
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
  },
  'sweden': {
    en: 'Life in Sweden',
    zh: '瑞典生活',
    blurb: 'Swedish culture, people and everyday life, from someone who has lived here for more than sixteen years.',
    blurbZh: '在瑞典生活了十六年多，聊聊这里的文化、人和日常。',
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
    id: 'swedish-interview-01',
    series: 'swedish-at-work',
    lang: 'sv',
    title: 'Anställningsintervjun',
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
