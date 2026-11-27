import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;
export type Lang = 'en' | 'zh';

export const langOf = (p: Post): Lang => (p.id.startsWith('zh/') ? 'zh' : 'en');
export const slugOf = (p: Post) => p.id.replace(/^(en|zh)\//, '');
export const urlOf = (p: Post) =>
  langOf(p) === 'zh' ? `/zh/writing/${slugOf(p)}/` : `/writing/${slugOf(p)}/`;

export async function getPosts(lang?: Lang) {
  const all = await getCollection('writing', ({ data }) => !data.draft);
  return all
    .filter((p) => !lang || langOf(p) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function translationOf(p: Post) {
  if (!p.data.translationKey) return undefined;
  const all = await getPosts();
  return all.find(
    (o) => o.data.translationKey === p.data.translationKey && langOf(o) !== langOf(p),
  );
}

export const fmtDate = (d: Date, lang: Lang = 'en') =>
  lang === 'zh'
    ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const iso = (d: Date) => d.toISOString().slice(0, 10);

export function readingMinutes(body = '', lang: Lang = 'en') {
  const n = lang === 'zh' ? body.replace(/\s/g, '').length / 400 : body.split(/\s+/).length / 220;
  return Math.max(1, Math.round(n));
}
