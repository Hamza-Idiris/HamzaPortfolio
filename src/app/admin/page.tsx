import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { remove, save } from "./actions";

const messages: Record<string, string> = {
  saved: "Project saved.",
  deleted: "Project deleted.",
  invalid:
    "Not saved. Check the title, slug (lowercase-with-dashes) and links.",
  toolarge: "Image too large. The limit is 5 MB.",
  badtype: "Cover images must be PNG, JPG or WEBP.",
  failed: "The database rejected the change. The slug may already be in use.",
};

const fields = [
  ["title", "Title"],
  ["slug", "Slug"],
  ["technologies", "Technologies (comma separated)"],
  ["repo_url", "GitHub URL"],
  ["live_url", "Live demo URL"],
  ["sort_order", "Display order"],
] as const;

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; message?: string }>;
}) {
  const { edit, message } = await searchParams;
  const client = await requireAdmin();

  const [
    { data: projects, error },
    { count: postsCount },
    { count: messagesCount },
    { count: skillsCount },
    { count: certsCount },
    { count: expCount },
  ] = await Promise.all([
    client.from("projects").select("*").order("sort_order"),
    client.from("posts").select("*", { count: "exact", head: true }),
    client.from("messages").select("*", { count: "exact", head: true }),
    client.from("skills").select("*", { count: "exact", head: true }),
    client.from("certificates").select("*", { count: "exact", head: true }),
    client.from("experience").select("*", { count: "exact", head: true }),
  ]);

  const projectList = projects ?? [];
  const totalProjects = projectList.length;
  const publishedProjects = projectList.filter((p) => p.published).length;
  const draftProjects = totalProjects - publishedProjects;
  const publishRate =
    totalProjects > 0 ? Math.round((publishedProjects / totalProjects) * 100) : 0;

  const totalArticles = postsCount ?? 0;
  const totalMessages = messagesCount ?? 0;
  const totalSkills = skillsCount ?? 0;
  const totalCerts = certsCount ?? 0;
  const totalExp = expCount ?? 0;
  const totalProfileItems = totalSkills + totalCerts + totalExp;

  // Compute top technologies across projects
  const techCounts = new Map<string, number>();
  for (const p of projectList) {
    if (typeof p.technologies === "string") {
      for (const raw of p.technologies.split(",")) {
        const tech = raw.trim();
        if (tech) techCounts.set(tech, (techCounts.get(tech) ?? 0) + 1);
      }
    }
  }
  const topTechs = [...techCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const reportBars = [
    { label: "Projects", count: totalProjects, href: "/admin" },
    { label: "Articles", count: totalArticles, href: "/admin/posts" },
    { label: "Messages", count: totalMessages, href: "/admin/messages" },
    { label: "Skills", count: totalSkills, href: "/admin/skills" },
    { label: "Certificates", count: totalCerts, href: "/admin/certificates" },
    { label: "Experience", count: totalExp, href: "/admin/experience" },
  ];
  const maxBar = Math.max(1, ...reportBars.map((b) => b.count));

  const current = projectList.find((p) => p.id === edit);

  return (
    <main className="grid gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Portfolio statistics, content reports, and project management.
          </p>
        </div>
        <Link
          href="/admin/settings"
          className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-medium transition hover:border-[var(--accent)]"
        >
          Profile &amp; Contact Settings
        </Link>
      </div>

      {message && (
        <div
          role="status"
          className="rounded-xl border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-4 py-3 text-sm font-medium"
        >
          {messages[message]}
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          Projects could not be loaded.
        </div>
      )}

      {/* KPI Stat Cards */}
      <section
        aria-label="Key statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
            Total Projects
          </p>
          <p className="mt-2 text-3xl font-bold">{totalProjects}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            <span className="font-medium text-[var(--ink)]">
              {publishedProjects}
            </span>{" "}
            published &middot;{" "}
            <span className="font-medium text-[var(--ink)]">
              {draftProjects}
            </span>{" "}
            drafts
          </p>
        </div>

        <Link
          href="/admin/posts"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]"
        >
          <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
            Journal Articles
          </p>
          <p className="mt-2 text-3xl font-bold">{totalArticles}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Manage blog &amp; journal posts &rarr;
          </p>
        </Link>

        <Link
          href="/admin/messages"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]"
        >
          <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
            Inbox Messages
          </p>
          <p className="mt-2 text-3xl font-bold">{totalMessages}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            View contact form submissions &rarr;
          </p>
        </Link>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
            Resume &amp; Credentials
          </p>
          <p className="mt-2 text-3xl font-bold">{totalProfileItems}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {totalSkills} skills &middot; {totalCerts} certs &middot; {totalExp}{" "}
            roles
          </p>
        </div>
      </section>

      {/* Reports & Analytics */}
      <section
        aria-label="Reports and analytics"
        className="grid grid-cols-1 gap-4 lg:grid-cols-3"
      >
        {/* Content Distribution Chart */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Content Report</h2>
              <p className="text-xs text-[var(--muted)]">
                Total records across your portfolio database
              </p>
            </div>
            <span className="rounded-full bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--muted)]">
              Live
            </span>
          </div>

          <div className="grid gap-3">
            {reportBars.map((bar) => {
              const pct = Math.max(4, Math.round((bar.count / maxBar) * 100));
              return (
                <Link
                  key={bar.label}
                  href={bar.href}
                  className="group grid grid-cols-[96px_1fr_36px] items-center gap-3 text-sm"
                >
                  <span className="truncate text-xs font-medium text-[var(--muted)] group-hover:text-[var(--ink)]">
                    {bar.label}
                  </span>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-right text-xs font-semibold tabular-nums">
                    {bar.count}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Publish Rate & Top Technologies */}
        <div className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Publish Rate</h2>
              <span className="text-sm font-bold">{publishRate}%</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--bg)]">
              <div
                className="h-full rounded-full bg-[var(--accent)]"
                style={{ width: `${publishRate}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-[var(--muted)]">
              {publishedProjects} of {totalProjects} projects are live.
            </p>
          </div>

          <div className="border-t border-[var(--line)] pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">
              Top Technologies
            </h3>
            {topTechs.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {topTechs.map(([tech, count]) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium"
                  >
                    {tech}{" "}
                    <span className="text-[var(--muted)]">({count})</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[var(--muted)]">
                Add technologies to your projects to see stack stats.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Projects Management */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Projects List */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Projects</h2>
            <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
              {totalProjects}
            </span>
          </div>

          <ul className="divide-y divide-[var(--line)]">
            {projectList.map((p) => (
              <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.title}</p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        p.published
                          ? "bg-[var(--accent)]/20 text-[var(--ink)]"
                          : "bg-[var(--bg)] text-[var(--muted)]"
                      }`}
                    >
                      {p.published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                      href={`/admin?edit=${p.id}`}
                      aria-label={`Edit ${p.title}`}
                      title="Edit"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/15"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-4 w-4"
                      >
                        <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
                        <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
                      </svg>
                    </Link>

                    <details className="relative">
                      <summary
                        aria-label={`Delete ${p.title}`}
                        title="Delete"
                        className="inline-flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-red-600 transition hover:border-red-500/50 hover:bg-red-500/10 dark:text-red-400"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4"
                        >
                          <path
                            fillRule="evenodd"
                            d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </summary>
                      <form
                        action={remove}
                        className="absolute right-0 z-10 mt-1.5 w-max rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-lg"
                      >
                        <input type="hidden" name="id" value={p.id} />
                        <button className="cursor-pointer rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700">
                          Confirm delete
                        </button>
                      </form>
                    </details>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* New / Edit Project Form */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:col-span-3">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              {current ? "Edit project" : "New project"}
            </h2>
            {current && (
              <Link
                className="text-xs font-medium text-[var(--muted)] underline hover:text-[var(--ink)]"
                href="/admin"
              >
                Cancel editing
              </Link>
            )}
          </div>

          <form
            key={current?.id ?? "new"}
            action={save}
            className="grid gap-4 sm:grid-cols-2"
          >
            <input type="hidden" name="id" value={current?.id ?? ""} />
            {fields.map(([name, label]) => (
              <label key={name} className="grid gap-1 text-xs font-medium">
                <span>{label}</span>
                <input
                  className="field text-sm"
                  name={name}
                  required={name === "title" || name === "slug"}
                  type={name === "sort_order" ? "number" : "text"}
                  defaultValue={String(
                    current?.[name] ?? (name === "sort_order" ? 0 : ""),
                  )}
                />
              </label>
            ))}

            <label className="grid gap-1 text-xs font-medium sm:col-span-2">
              <span>
                Cover image (PNG, JPG or WEBP, max 5 MB)
                {current?.cover_path &&
                  " (choosing a file replaces the current one)"}
              </span>
              <input
                className="field text-sm"
                type="file"
                name="cover"
                accept="image/png,image/jpeg,image/webp"
              />
            </label>

            <label className="grid gap-1 text-xs font-medium sm:col-span-2">
              <span>Description</span>
              <textarea
                className="field text-sm"
                name="description"
                rows={4}
                defaultValue={current?.description}
              />
            </label>

            <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
              <input
                type="checkbox"
                name="published"
                defaultChecked={current?.published}
              />
              Published
            </label>

            <div className="sm:col-span-2">
              <button className="btn w-full cursor-pointer sm:w-auto">
                Save project
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
