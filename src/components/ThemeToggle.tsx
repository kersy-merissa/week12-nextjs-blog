"use client";

export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="rounded border border-stone-400 px-2 py-1 text-sm">
      <span aria-hidden="true">◐</span>
    </button>
  );
}
