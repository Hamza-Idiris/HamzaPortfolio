import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";

export const metadata = { title: "Experience and education | Hamza Idiris" };

function renderDescription(text: string) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const bullets = lines.filter((l) => l.startsWith("- ") || l.startsWith("• "));
  if (bullets.length === lines.length && bullets.length > 0) {
    return (
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--muted)] marker:text-[var(--accent)]">
        {bullets.map((b, i) => (
          <li key={i}>{b.replace(/^[-•]\s+/, "")}</li>
        ))}
      </ul>
    );
  }
  return (
    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--muted)]">
      {text}
    </p>
  );
}

export default async function Experience() {
  const { data, error } = configured()
    ? await (await db()).from("experiences").select("*").order("sort_order")
    : { data: [], error: null };

  return (
    <main className="wrap py-12 md:py-20">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          Career &amp; Learning
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Experience &amp; education
        </h1>
        <p className="mt-2 mb-10 text-sm text-[var(--muted)] sm:text-base">
          My journey in software development, projects, and education.
        </p>

        <Empty ok={!!data?.length} error={!!error} text="Nothing added yet." />

        <ol className="relative space-y-6 border-l-2 border-[var(--line)] pl-6">
          {data?.map((e) => (
            <li
              key={e.id}
              className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)]"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 font-medium capitalize text-[var(--muted)]">
                  {e.kind}
                </span>
                {(e.start_date || e.end_date) && (
                  <span className="font-medium text-[var(--muted)]">
                    {e.start_date?.slice(0, 4) ?? ""} –{" "}
                    {e.end_date?.slice(0, 4) ?? "Present"}
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-lg font-bold sm:text-xl">{e.title}</h2>
              <p className="text-sm font-medium text-[var(--muted)]">
                {e.organization}
              </p>
              {e.description && renderDescription(e.description)}
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
