import Link from "next/link";
import { signOut } from "./actions";
import { AdminNav } from "./AdminNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100dvh-4rem)] border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="flex w-full flex-col lg:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 border-r border-[var(--line)] bg-[var(--surface)]/60 p-4 lg:sticky lg:top-0 lg:flex lg:h-[calc(100dvh-4rem)] lg:flex-col lg:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-2.5 px-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              <span className="text-sm font-semibold tracking-wide uppercase text-[var(--muted)]">
                Admin Studio
              </span>
            </div>
            <AdminNav />
          </div>

          <div className="mt-8 grid gap-2 border-t border-[var(--line)] pt-4">
            <Link
              href="/"
              className="rounded-xl px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--accent)]/15 hover:text-[var(--ink)]"
            >
              &larr; View live site
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
              >
                Sign out
              </button>
            </form>
          </div>
        </aside>

        {/* Mobile / Tablet Top Navigation */}
        <div className="border-b border-[var(--line)] bg-[var(--surface)] px-4 py-3 lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="text-xs font-semibold tracking-wide uppercase text-[var(--muted)]">
                Admin Studio
              </span>
            </div>
            <form action={signOut}>
              <button
                type="submit"
                className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                Sign out
              </button>
            </form>
          </div>
          <AdminNav mobile />
        </div>

        {/* Main Content */}
        <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
