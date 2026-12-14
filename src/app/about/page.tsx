import Link from "next/link";

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Flutter",
  "Supabase",
];

export default function About() {
  return (
    <main className="wrap py-12 md:py-20">
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Header */}
        <section className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            About Me
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Turning Ideas Into Meaningful Digital Experiences.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            I&apos;m <strong className="font-semibold text-[var(--ink)]">Hamza Idiris</strong>, a Full Stack Web &amp; Mobile Developer passionate about building modern, practical, and user-focused digital products that combine thoughtful design with reliable engineering.
          </p>
        </section>

        {/* Bento Grid */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="text-lg font-bold">My Journey</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              From web applications and management systems to mobile apps and interactive platforms, hands-on development has sharpened my problem-solving skills and deepened my software engineering foundation.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Beyond writing code, I value clean architecture, maintainable solutions, attention to detail, and collaborating with other developers to build products that deliver genuine value.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <div>
              <h2 className="text-lg font-bold">Technologies</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--line)] pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Education
              </p>
              <p className="mt-1 text-sm font-medium">
                Bachelor of Computer Application
              </p>
              <p className="text-xs text-[var(--muted)]">
                Jamhuriya University of Science and Technology, 2026
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy Callout */}
        <section className="rounded-3xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            My Philosophy
          </p>
          <blockquote className="mt-2 text-lg font-medium leading-relaxed sm:text-xl">
            &ldquo;Great software isn&apos;t just about writing code. It&apos;s about understanding problems, thinking carefully, and building solutions that make a difference.&rdquo;
          </blockquote>
        </section>

        {/* CTA */}
        <div className="flex flex-wrap gap-3">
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
