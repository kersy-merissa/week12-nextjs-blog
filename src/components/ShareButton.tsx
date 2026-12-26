"use client";

import { useState } from "react";

export default function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage("Link copied");
      }
    } catch {
      // The visitor closed the share sheet, or copying was blocked.
    }
  }

  return (
    <p className="flex items-center gap-3">
      <button type="button" onClick={share} className="rounded border border-stone-400 px-3 py-1 text-sm">
        Share this post
      </button>
      <span role="status" className="text-sm">{message}</span>
    </p>
  );
}
