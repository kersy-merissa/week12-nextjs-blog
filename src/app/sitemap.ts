import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/blog", "/tags", "/about", "/contact"].map((route) => ({
    url: `${site.url}${route}`,
  }));
  const posts = (await getAllPosts()).map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.date,
  }));
  const tags = (await getAllTags()).map(({ tag }) => ({ url: `${site.url}/tags/${tag}` }));

  return [...pages, ...posts, ...tags];
}
