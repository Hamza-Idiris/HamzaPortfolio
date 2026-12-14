"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#projects", label: "Projects", match: "/projects" },
  { href: "/about", label: "About", match: "/about" },
  { href: "/skills", label: "Skills", match: "/skills" },
  { href: "/experience", label: "Experience", match: "/experience" },
  { href: "/certificates", label: "Certificates", match: "/certificates" },
  { href: "/journal", label: "Journal", match: "/journal" },
  { href: "/contact", label: "Contact", match: "/contact" },
];

export function NavbarLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map((item) => {
        const active =
          pathname === item.match || pathname.startsWith(`${item.match}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full px-3 py-1 text-sm transition ${
              active
                ? "bg-[var(--accent)] font-semibold text-black"
                : "text-[var(--ink)] hover:bg-[var(--accent)]/20"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

