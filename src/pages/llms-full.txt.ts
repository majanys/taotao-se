// /llms-full.txt — every published article as plain Markdown, for AI assistants
// that prefer one file over crawling. Rebuilt automatically on every deploy.
import { SITE } from '../site.config';
import { getPosts, urlOf, langOf, iso } from '../lib/posts';

export async function GET() {
  const posts = await getPosts();
  const abs = (p: string) => new URL(p, SITE.url).href;
  const parts = [
    `# ${SITE.name}: full text`,
    '',
    `> All articles by ${SITE.fullName} (${SITE.name}), ${SITE.jobTitle}, ${SITE.location}. Views are personal.`,
    '',
    ...posts.flatMap((p) => [
      '---',
      '',
      `## ${p.data.title}`,
      '',
      `URL: ${abs(urlOf(p))}`,
      `Language: ${langOf(p) === 'zh' ? 'Chinese' : 'English'} · Published: ${iso(p.data.pubDate)} · Author: ${SITE.fullName}`,
      `Summary: ${p.data.description}`,
      '',
      (p.body ?? '').trim(),
      '',
    ]),
  ];
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
