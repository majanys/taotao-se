import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every article is one Markdown file in src/content/writing/en/ or /zh/.
// 每篇文章是一个 Markdown 文件，英文放 en/，中文放 zh/。
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    pillar: z.enum(['ai-transformation', 'observations', 'ideas']),
    tags: z.array(z.string()).default([]),
    // Same key in the EN and ZH file links the two versions (hreflang).
    // 中英文版本用同一个 translationKey 互相关联。
    // Image shown when the link is shared (LinkedIn, etc.). Path under /public.
    // 分享链接时显示的预览图，放在 public/ 下。
    image: z.string().optional(),
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
