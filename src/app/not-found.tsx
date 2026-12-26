import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">404: page not found</h1>
      <p className="mt-4">
        <Link href="/" className="underline">Go back home</Link>
      </p>
    </main>
  );
}
