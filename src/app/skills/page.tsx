import Link from "next/link";
import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";

export const metadata = { title: "Skills | Hamza Idiris" };

export default async function Skills() {
  const { data, error } = configured()
    ? await (await db()).from("skills").select("*").order("sort_order")
    : { data: [], error: null };
  const groups = Object.entries(Object.groupBy(data ?? [], (s) => s.category));

  return (
    <main className="wrap py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <section className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Technical Stack
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Technical skills
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            The languages, frameworks, databases, and tools I use to build modern web and mobile applications.
          </p>
        </section>

        <Empty ok={!!data?.length} error={!!error} text="No skills added yet." />

        {/* Category Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map(([cat, list], index) => {
            const isOddLast = groups.length % 2 === 1 && index === groups.length - 1;
            return (
              <section
                key={cat}
                className={`rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]/60 sm:p-7 ${
                  isOddLast ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold">{cat}</h2>
                  <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
                    {list?.length ?? 0}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {list?.map((s) => (
                    <span
                      key={s.id}
                      title={s.description || undefined}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-sm font-medium transition hover:border-[var(--accent)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      />
                      {s.name}
                    </span>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/#projects"
            className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-95"
          >
            See my projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)]"
          >
            Work with me
          </Link>
        </div>
      </div>
    </main>
  );
}
