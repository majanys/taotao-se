// Open to search engines and AI assistants: being found and cited is the goal.
import { SITE } from '../site.config';

export function GET() {
  return new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      // AI assistants and answer engines: explicitly welcome.
      ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot']
        .flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
      `Sitemap: ${SITE.url}/sitemap-index.xml`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
