import Link from "next/link";

export default function TagList({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={`/tags/${tag}`} className="text-sm text-brand hover:underline dark:text-brand-light">
            #{tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
