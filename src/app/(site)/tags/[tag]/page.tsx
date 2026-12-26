import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getAllPosts, getAllTags } from "@/lib/posts";

export async function generateStaticParams() {
  return (await getAllTags()).map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  return { title: `Posts tagged ${tag}`, description: `All posts about ${tag}.` };
}

export default async function TagPage({ params }: PageProps<"/tags/[tag]">) {
  const { tag } = await params;
  const posts = (await getAllPosts()).filter((post) => post.tags.includes(tag));
  if (posts.length === 0) notFound();

  return (
    <>
      <h1 className="text-3xl font-bold">Posts tagged #{tag}</h1>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </>
  );
}
