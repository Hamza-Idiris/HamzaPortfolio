import Image from "next/image";
import Link from "next/link";
import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";
import { mediaUrl } from "@/lib/upload";

export const metadata = { title: "Journal | Hamza Idiris" };

export default async function Journal() {
  const { data, error } = configured()
    ? await (await db())
        .from("posts")
        .select("slug,title,excerpt,published_at,cover_path")
        .order("published_at", { ascending: false })
    : { data: [], error: null };

  const list = data ?? [];

  return (
    <main className="wrap py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <section className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Writing &amp; Notes
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Journal
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Articles, lessons learned, and practical thoughts on web and mobile development.
          </p>
        </section>

        <Empty
          ok={!!list.length}
          error={!!error}
          text="No articles published yet."
        />

        {/* Article Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {list.map((p, index) => {
            const isOddLast = list.length % 2 === 1 && index === list.length - 1;
            return (
              <article
                key={p.slug}
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] transition hover:border-[var(--accent)]/60 ${
                  isOddLast ? "md:col-span-2" : ""
                }`}
              >
                {p.cover_path && (
                  <Link href={`/journal/${p.slug}`} className="block overflow-hidden">
                    <Image
                      src={mediaUrl(p.cover_path)}
                      alt={p.title}
                      width={800}
                      height={450}
                      className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                )}

                <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
                  <div className="space-y-2.5">
                    {p.published_at && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-0.5 text-xs font-medium text-[var(--muted)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                        {p.published_at.slice(0, 10)}
                      </span>
                    )}
                    <h2 className="text-xl font-bold leading-snug">
                      <Link
                        href={`/journal/${p.slug}`}
                        className="transition hover:underline"
                      >
                        {p.title}
                      </Link>
                    </h2>
                    {p.excerpt && (
                      <p className="text-sm leading-relaxed text-[var(--muted)]">
                        {p.excerpt}
                      </p>
                    )}
                  </div>

                  <div>
                    <Link
                      href={`/journal/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] transition hover:underline"
                    >
                      Read article &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/#projects"
            className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-95"
          >
            View my work
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)]"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </main>
  );
}
