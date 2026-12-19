import { createClient } from "@supabase/supabase-js";
import Image from "next/image";
import { getSettings } from "@/lib/site";
import { mediaUrl } from "@/lib/upload";
import { Typewriter } from "@/components/Typewriter";

export const revalidate = 60;
const tech = ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "MongoDB", "Flutter", "Supabase"];

async function getHomeData() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { setup: true, error: false, projects: [], skills: [], experiences: [] };
  const client = createClient(url, key);
  const [proj, sk, exp] = await Promise.all([
    client.from("projects").select("slug,title,description,technologies,repo_url,live_url,cover_path").eq("published", true).order("sort_order"),
    client.from("skills").select("id,name,category,description").order("sort_order").limit(8),
    client.from("experiences").select("id,kind,title,organization,start_date,end_date,description").order("sort_order").limit(3),
  ]);
  return {
    setup: false,
    error: !!proj.error,
    projects: proj.data ?? [],
    skills: sk.data ?? [],
    experiences: exp.data ?? [],
  };
}

export default async function Home() {
  const { setup, error, projects, skills, experiences } = await getHomeData();
  const { portrait, cv, email, github, linkedin } = await getSettings();
  return (
    <main>
      <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.4fr_1fr] md:py-20">
        <div className="space-y-6">
          <p className="text-[var(--muted)]">Hello, I’m Hamza.</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">Building Digital Experiences That Solve Real Problems.</h1>
          <Typewriter />
          <p className="max-w-xl text-[var(--muted)]">I’m Hamza Idiris, a Full Stack Web &amp; Mobile Developer focused on building modern applications, practical software solutions, and meaningful digital experiences.</p>
          <a href="#projects" className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-black">View my work</a>
          <a href="/github" className="ml-3 inline-block rounded-full border border-[var(--line)] px-6 py-3">My GitHub</a>
          {cv && <a href={mediaUrl(cv)} download className="ml-3 inline-block rounded-full border border-[var(--line)] px-6 py-3">Download CV</a>}
        </div>
        <div className="relative mx-auto w-full max-w-sm pt-10">
          {portrait ? (
            <div className="relative mx-auto aspect-square w-full max-w-[340px]">
              {/* Decorative accent sparks */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                className="absolute -top-4 right-4 z-20 h-9 w-9 text-emerald-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path d="M8 22 L14 10" />
                <path d="M18 24 L28 14" />
                <path d="M23 31 L35 28" />
              </svg>

              {/* Tilted rounded-square gradient shape + bottom-clipped portrait */}
              <div className="relative h-full w-full -rotate-6 overflow-hidden rounded-[2.75rem] bg-gradient-to-br from-[var(--accent)] via-emerald-500 to-green-600 shadow-2xl">
                <Image
                  src={mediaUrl(portrait)}
                  alt="Portrait of Hamza Idiris"
                  width={640}
                  height={800}
                  priority
                  className="h-full w-full rotate-6 scale-125 -translate-y-4 object-cover object-top drop-shadow-2xl"
                />
              </div>

              {/* Top pop-out layer so head rises above the tilted square */}
              <div className="pointer-events-none absolute inset-x-0 -top-12 bottom-1/2 overflow-hidden">
                <Image
                  src={mediaUrl(portrait)}
                  alt=""
                  aria-hidden="true"
                  width={640}
                  height={800}
                  priority
                  className="h-[200%] w-full scale-125 translate-y-8 object-cover object-top drop-shadow-2xl"
                />
              </div>
            </div>
          ) : (
            <div className="relative aspect-square w-full max-w-[340px] -rotate-6 rounded-[2.75rem] border border-[var(--line)] bg-[var(--surface)]" />
          )}
        </div>
      </section>
      <div className="overflow-hidden border-y border-[var(--line)] py-4" aria-label={tech.join(", ")}>
        <div className="track" aria-hidden>{[...tech, ...tech].map((t, i) => <span key={i} className="px-6 font-medium">{t}</span>)}</div>
      </div>
      <section id="projects" className="wrap py-16">
        <h2 className="mb-8 text-3xl font-bold">Featured projects</h2>
        {setup && <p>Add your Supabase keys to .env.local to show projects. See the README.</p>}
        {error && <p>Projects could not be loaded. Check that the migration has been run.</p>}
        <div className="grid gap-4 md:grid-cols-6">
          {projects.map((p, i) => (
            <article key={p.slug} className={`rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 ${i % 3 === 0 ? "md:col-span-4" : "md:col-span-2"}`}>
              {p.cover_path && <Image src={mediaUrl(p.cover_path)} alt={`${p.title} cover`} width={800} height={450} className="mb-4 aspect-video w-full rounded-xl object-cover" />}
              <h3 className="text-xl font-bold"><a href={`/projects/${p.slug}`}>{p.title}</a></h3>
              <p className="my-3 text-[var(--muted)]">{p.description}</p>
              <p className="text-sm">{p.technologies.join(", ")}</p>
              <div className="mt-4 flex gap-4 underline">
                {p.repo_url && <a href={p.repo_url}>GitHub</a>}
                {p.live_url && <a href={p.live_url}>Live demo</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      {skills.length > 0 && (
        <section id="skills" className="wrap border-t border-[var(--line)] py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold">Core skills</h2>
            <a href="/skills" className="text-sm font-medium underline hover:text-[var(--accent)]">
              View all skills &rarr;
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.id} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="inline-block rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
                  {s.category}
                </span>
                <h3 className="mt-3 text-lg font-bold">{s.name}</h3>
                {s.description && <p className="mt-1 text-sm text-[var(--muted)]">{s.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {experiences.length > 0 && (
        <section id="experience" className="wrap border-t border-[var(--line)] py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold">Experience &amp; education</h2>
            <a href="/experience" className="text-sm font-medium underline hover:text-[var(--accent)]">
              Full experience &rarr;
            </a>
          </div>
          <ol className="border-l border-[var(--line)] pl-6">
            {experiences.map((e) => (
              <li key={e.id} className="mb-6 last:mb-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                  {e.kind}
                  {(e.start_date || e.end_date) && ` · ${e.start_date?.slice(0, 4) ?? ""} – ${e.end_date?.slice(0, 4) ?? "Present"}`}
                </p>
                <h3 className="mt-1 text-lg font-bold">{e.title}</h3>
                <p className="text-sm font-medium text-[var(--muted)]">{e.organization}</p>
                {e.description && <p className="mt-1.5 max-w-2xl text-sm text-[var(--muted)]">{e.description}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section id="contact" className="wrap border-t border-[var(--line)] py-16">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 md:p-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-2">
              <h2 className="text-3xl font-bold">Let&apos;s work together</h2>
              <p className="text-[var(--muted)]">
                Have a project in mind or want to collaborate? Reach out directly or send a message.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/contact" className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-95">
                Send a message
              </a>
              {email && (
                <a href={`mailto:${email}`} className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-medium transition hover:border-[var(--accent)]">
                  Email me
                </a>
              )}
              {github && (
                <a href={`https://github.com/${github}`} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-medium transition hover:border-[var(--accent)]">
                  GitHub
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-medium transition hover:border-[var(--accent)]">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
