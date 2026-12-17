import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { series, stages } from './data/site';

// 글은 폴더 하나에 index.md 로 쓴다.  예) writeups/basic-bof/index.md → /posts/basic-bof/
// 이미지는 같은 폴더에 넣고 ![설명](./image.png) 로 쓴다.
// _ 로 시작하는 파일은 사이트에 올라가지 않는다.
const writeups = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    description: z.string().nullish(),
    platform: z.string().nullish().transform((v) => v || 'Dreamhack'),
    category: z.enum(['web', 'pwn', 'rev', 'crypto', 'forensics', 'misc']),
    // 주제. 목록 탭과 홈 레고 색이 이 값으로 정해진다. 값 목록은 src/data/site.ts 의 topics
    topic: z.enum(['ctf', 'security', 'system', 'network', 'algorithm', 'dev', 'etc']).nullish().transform((v) => v ?? 'etc'),
    level: z.union([z.number(), z.string()]).nullish(),
    date: z.coerce.date(),
    tags: z.array(z.string()).nullish().transform((v) => v ?? []),
    link: z.url().nullish(),
    // 글 모음(site.ts 의 series)과 완성도. 없으면 모음 없는 글, 메모로 본다.
    series: z.enum(Object.keys(series) as [keyof typeof series]).nullish(),
    stage: z.enum(Object.keys(stages) as [keyof typeof stages]).default('seedling'),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().nullish(),
    date: z.coerce.date(),
    period: z.coerce.string().nullish(),
    role: z.string().nullish(),
    stack: z.array(z.string()).nullish().transform((v) => v ?? []),
    repo: z.url().nullish(),
    demo: z.url().nullish(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups, projects };
