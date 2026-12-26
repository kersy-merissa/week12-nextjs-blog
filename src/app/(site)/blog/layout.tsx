import Link from "next/link";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <>
      <nav aria-label="Blog" className="mb-6 flex gap-4 text-sm">
        <Link href="/blog" className="underline">All posts</Link>
        <Link href="/tags" className="underline">Browse tags</Link>
      </nav>
      {children}
    </>
  );
}
