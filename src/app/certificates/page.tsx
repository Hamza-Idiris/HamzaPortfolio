import Link from "next/link";
import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";
import { mediaUrl } from "@/lib/upload";

export const metadata = { title: "Certificates | Hamza Idiris" };

export default async function Certificates() {
  const { data, error } = configured()
    ? await (await db())
        .from("certificates")
        .select("*")
        .order("issued_on", { ascending: false })
    : { data: [], error: null };

  const list = data ?? [];

  return (
    <main className="wrap py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <section className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Credentials
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Certificates
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Verified courses, certifications, and milestones from my continuous learning journey.
          </p>
        </section>

        <Empty
          ok={!!list.length}
          error={!!error}
          text="No certificates published yet."
        />

        {/* Certificate Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {list.map((c, index) => {
            const isOddLast = list.length % 2 === 1 && index === list.length - 1;
            return (
              <article
                key={c.id}
                className={`flex flex-col justify-between gap-5 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]/60 sm:p-7 ${
                  isOddLast ? "md:col-span-2" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {c.issued_on && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-0.5 text-xs font-medium text-[var(--muted)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                        {c.issued_on.slice(0, 4)}
                      </span>
                    )}
                    {c.credential_id && (
                      <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-0.5 text-xs font-medium text-[var(--muted)]">
                        ID: {c.credential_id}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold sm:text-xl">{c.name}</h2>
                  <p className="text-sm font-medium text-[var(--muted)]">
                    {c.issuer}
                  </p>
                </div>

                {(c.file_path || c.verify_url) && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {c.file_path && (
                      <a
                        href={mediaUrl(c.file_path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black transition hover:brightness-95"
                      >
                        View certificate
                      </a>
                    )}
                    {c.verify_url && (
                      <a
                        href={c.verify_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition hover:border-[var(--accent)]"
                      >
                        Verify credential
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/skills"
            className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-95"
          >
            View my skills
          </Link>
          <Link
            href="/experience"
            className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)]"
          >
            See experience
          </Link>
        </div>
      </div>
    </main>
  );
}
