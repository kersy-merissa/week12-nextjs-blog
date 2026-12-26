import Image from "next/image";
import Link from "next/link";
import TagList from "@/components/TagList";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="border-b border-stone-300 py-6 dark:border-stone-700">
      {post.cover && (
        <Image src={post.cover} alt="" width={1200} height={630} sizes="(max-width: 768px) 100vw, 736px" className="mb-4 rounded-lg" />
      )}
      <h2 className="text-xl font-bold">
        <Link href={`/blog/${post.slug}`} className="hover:underline">
          {post.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
      </p>
      <p className="my-2 max-w-prose leading-7">{post.description}</p>
      <TagList tags={post.tags} />
    </article>
  );
}
