import { getSettings } from "@/lib/site";

const base =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition whitespace-nowrap";
const primary = `${base} bg-[var(--accent)] font-semibold text-black hover:brightness-95`;
const ghost = `${base} border border-[var(--line)] bg-[var(--surface)]/60 text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/10`;

export async function ContactLinks() {
  const s = await getSettings();
  return (
    <ul className="flex flex-wrap items-center gap-3.5">
      {s.email && (
        <li>
          <a className={primary} href={`mailto:${s.email}`}>
            Email {s.email}
          </a>
        </li>
      )}
      <li>
        <a
          className={ghost}
          href={`https://github.com/${s.github}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub @{s.github}
        </a>
      </li>
      <li>
        <a className={ghost} href="/github">
          See my repositories
        </a>
      </li>
      {s.linkedin && (
        <li>
          <a
            className={ghost}
            href={s.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      )}
    </ul>
  );
}
