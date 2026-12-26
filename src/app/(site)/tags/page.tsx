import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export const metadata: Metadata = { title: "Tags", description: "Browse posts by topic." };

export default async function TagsPage() {
  const tags = await getAllTags();

  return (
    <>
      <h1 className="text-3xl font-bold">Tags</h1>
      <ul className="mt-6 flex flex-wrap gap-4">
        {tags.map(({ tag, count }) => (
          <li key={tag}>
            <Link href={`/tags/${tag}`} className="underline">#{tag}</Link> ({count})
          </li>
        ))}
      </ul>
    </>
  );
}
