// /llms.txt — a plain-text map of the site for AI assistants and crawlers.
// Rebuilt automatically on every deploy.
import { SITE, PILLARS } from '../site.config';
import { getPosts, urlOf, langOf } from '../lib/posts';

export async function GET() {
  const posts = await getPosts();
  const abs = (p: string) => new URL(p, SITE.url).href;
  const line = (p: Awaited<ReturnType<typeof getPosts>>[number]) =>
    `- [${p.data.title}](${abs(urlOf(p))}): ${p.data.description}`;

  const body = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.fullName} (also "${SITE.name}") is a transformation and AI programme leader based in ${SITE.location}, with 14 years at IKEA (Inter IKEA Group) leading production development, AI adoption and change. All content is written by ${SITE.fullName}; views are personal.`,
    '',
    '## About',
    `- [About ${SITE.fullName}](${abs('/about/')})`,
    `- [CV: experience, results and education](${abs('/cv/')})`,
    '',
    ...Object.entries(PILLARS).flatMap(([key, pl]) => {
      const items = posts.filter((p) => p.data.pillar === key && langOf(p) === 'en');
      return [`## ${pl.name}`, `- [Topic overview](${abs(`/topics/${key}/`)}): ${pl.blurb}`, ...items.map(line), ''];
    }),
    '## 中文 (Chinese)',
    ...posts.filter((p) => langOf(p) === 'zh').map(line),
    '',
    '## Optional',
    `- [Full text of all articles](${abs('/llms-full.txt')})`,
    `- [RSS feed](${abs('/rss.xml')})`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
