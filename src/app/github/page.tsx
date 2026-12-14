import { getSettings } from "@/lib/site";
export const metadata = { title: "GitHub | Hamza Idiris" };

type Repo = { id: number; name: string; description: string | null; language: string | null; stargazers_count: number; html_url: string; fork: boolean; pushed_at: string };

async function repos(user: string): Promise<Repo[] | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=50`, { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } });
    return res.ok ? ((await res.json()) as Repo[]).filter((r) => !r.fork) : null;
  } catch { return null; }
}

export default async function GitHub() {
  const { github } = await getSettings();
  const list = await repos(github);
  return (
    <main className="wrap py-12">
      <h1 className="mb-2 text-3xl font-bold">GitHub</h1>
      <p className="mb-8"><a className="underline" href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer">github.com/{github}</a></p>
      {list === null && <p role="alert">Repositories could not be loaded right now. Open the profile link above instead.</p>}
      {list?.length === 0 && <p>No public repositories yet.</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {list?.map((r) => (
          <article key={r.id} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 className="font-bold"><a href={r.html_url} target="_blank" rel="noopener noreferrer">{r.name}</a></h2>
            <p className="my-2 text-[var(--muted)]">{r.description ?? "No description."}</p>
            <p className="text-sm">{[r.language, r.stargazers_count ? `${r.stargazers_count} stars` : null, `updated ${r.pushed_at.slice(0, 10)}`].filter(Boolean).join(" · ")}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
