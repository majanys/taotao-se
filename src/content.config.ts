import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every article is one Markdown file in src/content/writing/en/ or /zh/.
// 每篇文章是一个 Markdown 文件，英文放 en/，中文放 zh/。
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    // Optional shorter title for search results. 可选：搜索结果里用的短标题。
    seoTitle: z.string().optional(),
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
    // Optional GEO extras. faq → FAQPage schema (keep the same Q&A visible in the body).
    // sources → Article "citation". video → YouTube URL, embedded at the top + VideoObject schema.
    // 可选：faq 生成 FAQPage 结构化数据；sources 生成引用；video 填 YouTube 链接即自动嵌入视频。
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).default([]),
    video: z.string().url().optional(),
    videoTitle: z.string().optional(),
    // Articles suggested at the end (file names, same language). 文末推荐的文章。
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
