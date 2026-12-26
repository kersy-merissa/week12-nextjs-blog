"use client"; // error boundaries must be Client Components

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div role="alert">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <button type="button" onClick={() => retry()} className="mt-4 rounded border border-stone-500 px-3 py-1">
        Try again
      </button>
    </div>
  );
}
