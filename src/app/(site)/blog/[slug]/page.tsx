import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import ShareButton from "@/components/ShareButton";
import TagList from "@/components/TagList";
import { formatDate } from "@/lib/format";
import { getAllPosts, getPost } from "@/lib/posts";

export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `/blog/${post.slug}`,
      images: [post.cover ?? "/images/cover.jpg"],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const posts = await getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <>
      <article>
        <header className="mb-8">
          <h1 className="text-3xl font-bold">{post.title}</h1>
          <p className="my-2 text-sm text-stone-600 dark:text-stone-400">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
          </p>
          <TagList tags={post.tags} />
          {post.cover && (
            <Image src={post.cover} alt="" width={1200} height={630} preload sizes="(max-width: 768px) 100vw, 736px" className="mt-4 rounded-lg" />
          )}
        </header>
        <Markdown content={post.content} />
      </article>

      <div className="mt-8">
        <ShareButton title={post.title} />
      </div>

      <nav aria-label="More posts" className="mt-8 flex flex-col justify-between gap-3 sm:flex-row">
        {older ? <Link href={`/blog/${older.slug}`} className="underline">← Previous: {older.title}</Link> : <span />}
        {newer ? <Link href={`/blog/${newer.slug}`} className="underline">Next: {newer.title} →</Link> : <span />}
      </nav>
    </>
  );
}
