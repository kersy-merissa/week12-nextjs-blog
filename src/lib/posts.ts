import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { z } from "zod";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

const FrontMatter = z.object({
  title: z.string().min(5),
  description: z.string().min(20).max(200),
  date: z.iso.date(), // "YYYY-MM-DD", in quotes
  tags: z.array(z.string().regex(/^[a-z0-9-]+$/, "use lowercase letters, numbers and -")).min(1),
  cover: z.string().startsWith("/").optional(),
  draft: z.boolean().default(false),
});

export type Post = z.infer<typeof FrontMatter> & {
  slug: string;
  content: string;
  readingMinutes: number;
};

// cache() means the files are read once per request
export const getAllPosts = cache(async (): Promise<Post[]> => {
  const files = (await fs.readdir(POSTS_DIR)).filter((file) => /\.mdx?$/.test(file));

  const posts = await Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(POSTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = FrontMatter.safeParse(data);

      if (!parsed.success) {
        throw new Error(`Invalid front matter in ${file}:\n${z.prettifyError(parsed.error)}`);
      }

      const words = content.trim().split(/\s+/).length;

      return {
        ...parsed.data,
        slug: file.replace(/\.mdx?$/, ""),
        content,
        readingMinutes: Math.max(1, Math.round(words / 200)),
      };
    }),
  );

  return posts
    .filter((post) => process.env.NODE_ENV !== "production" || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date)); // newest first
});

export async function getPost(slug: string): Promise<Post | null> {
  return (await getAllPosts()).find((post) => post.slug === slug) ?? null;
}

export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const post of await getAllPosts()) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => a.tag.localeCompare(b.tag));
}
