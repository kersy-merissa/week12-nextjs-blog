"use client";

import { useState } from "react";

export default function CopyButton() {
  const [copied, setCopied] = useState(false);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const code = event.currentTarget.parentElement?.querySelector("pre")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={copy} className="absolute right-2 top-2 rounded border border-stone-500 bg-paper px-2 py-1 text-xs text-ink">
      {copied ? "Copied!" : "Copy code"}
    </button>
  );
}
