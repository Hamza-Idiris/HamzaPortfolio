"use client";
export function ThemeToggle() {
  function toggle() {
    const el = document.documentElement;
    const dark = el.dataset.theme ? el.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    el.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", el.dataset.theme); } catch {}
  }
  return <button onClick={toggle} className="rounded-full border border-[var(--line)] px-4 py-2">Switch theme</button>;
}
