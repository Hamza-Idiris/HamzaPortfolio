"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", label: "Dashboard & Projects" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/posts", label: "Articles" },
  { href: "/admin/certificates", label: "Certificates" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  if (mobile) {
    return (
      <nav
        aria-label="Admin mobile navigation"
        className="mt-3 flex gap-1.5 overflow-x-auto pb-1"
      >
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-black"
                  : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/15"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Admin navigation" className="grid gap-1">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
              active
                ? "bg-[var(--accent)] font-semibold text-black"
                : "text-[var(--ink)] hover:bg-[var(--accent)]/15 hover:text-[var(--ink)]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

