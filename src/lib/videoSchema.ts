// VideoObject structured data for the video pages, built from src/data/videos.ts.
// 视频页的结构化数据，自动从视频列表生成。
import { SITE } from '../site.config';
import { videosFor, SERIES } from '../data/videos';

const isoDuration = (d: string) => {
  const [m, s] = d.split(':').map(Number);
  return `PT${m}M${s}S`;
};

export const videoSchema = (lang: 'en' | 'zh', page: 'videos' | 'newsletter' = 'videos') =>
  videosFor(page).filter((v) => v.youtube || (v.file && v.poster)).map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    ...(v.titleEn ? { alternateName: v.titleEn } : {}),
    description:
      (lang === 'zh' ? v.noteZh : v.note) ??
      `${v.titleEn ?? v.title}. ${lang === 'zh' ? SERIES[v.series].blurbZh : SERIES[v.series].blurb}`,
    thumbnailUrl: v.youtube
      ? `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`
      : new URL(v.poster!, SITE.url).href,
    uploadDate: v.date,
    ...(v.duration ? { duration: isoDuration(v.duration) } : {}),
    ...(v.lang ? { inLanguage: v.lang === 'zh' ? 'zh-Hans' : v.lang } : {}),
    ...(v.youtube
      ? { embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtube}`, url: `https://www.youtube.com/watch?v=${v.youtube}` }
      : { contentUrl: new URL(v.file!, SITE.url).href }),
    author: { '@id': `${SITE.url}/#person` },
  }));
