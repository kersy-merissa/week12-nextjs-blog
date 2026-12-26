import Image from "next/image";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default async function HomePage() {
  const latest = (await getAllPosts()).slice(0, 3);

  return (
    <>
      <section className="flex flex-col items-center gap-6 sm:flex-row">
        <Image src="/images/me.jpg" alt={`Photo of ${site.author}`} width={128} height={128} preload className="rounded-full" />
        <div>
          <h1 className="text-3xl font-bold">Hi, I&apos;m {site.author}</h1>
          <p className="mt-2 max-w-prose leading-7">
            I am learning frontend development, and this is where I write about what I learn.
          </p>
        </div>
      </section>

      <section aria-labelledby="latest" className="mt-10">
        <h2 id="latest" className="text-2xl font-bold">Latest posts</h2>
        {latest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        <p className="mt-6">
          <Link href="/blog" className="underline">All posts →</Link>
        </p>
      </section>
    </>
  );
}
