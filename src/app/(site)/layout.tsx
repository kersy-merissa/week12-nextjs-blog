import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4">
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <header className="flex flex-wrap items-center justify-between gap-3 py-6">
        <Link href="/" className="text-lg font-bold">
          {site.name}
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <NavLinks />
          <ThemeToggle />
        </div>
      </header>
      <main id="main" className="flex-1 py-6">
        {children}
      </main>
      <footer className="border-t border-stone-300 py-6 text-sm dark:border-stone-700">
        © {site.author} · <a href="/feed.xml" className="underline">RSS feed</a>
      </footer>
    </div>
  );
}
