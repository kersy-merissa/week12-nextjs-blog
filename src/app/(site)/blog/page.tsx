import type { Metadata } from "next";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

const PER_PAGE = 5;

export const metadata: Metadata = { title: "Blog", description: "All posts, newest first." };

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const needle = query.toLowerCase();

  const matches = (await getAllPosts()).filter((post) =>
    [post.title, post.description, ...post.tags].join(" ").toLowerCase().includes(needle),
  );

  const totalPages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  const requested = Math.trunc(Number(params.page)) || 1;
  const page = Math.min(Math.max(requested, 1), totalPages);
  const visible = matches.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const pageHref = (n: number) => ({
    pathname: "/blog",
    query: { ...(query && { q: query }), page: n },
  });

  return (
    <>
      <h1 className="text-3xl font-bold">Blog</h1>

      <form action="/blog" role="search" className="mt-4 flex gap-2">
        <label htmlFor="q" className="sr-only">Search posts</label>
        <input key={query} id="q" name="q" type="search" defaultValue={query} placeholder="Search title, description or tag" className="min-w-0 flex-1 rounded border border-stone-500 bg-transparent px-3 py-2" />
        <button type="submit" className="rounded bg-brand px-4 py-2 font-semibold text-white">Search</button>
      </form>

      {visible.length === 0 && <p className="mt-6">No posts found.</p>}
      {visible.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}

      <nav aria-label="Pagination" className="mt-6 flex justify-between">
        {page > 1 ? <Link href={pageHref(page - 1)} className="underline">← Newer</Link> : <span />}
        <span>Page {page} of {totalPages}</span>
        {page < totalPages ? <Link href={pageHref(page + 1)} className="underline">Older →</Link> : <span />}
      </nav>
    </>
  );
}
