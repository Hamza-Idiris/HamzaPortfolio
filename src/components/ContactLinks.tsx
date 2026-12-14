import { getSettings } from "@/lib/site";

const ghost = "rounded-full border border-[var(--line)] px-5 py-3";

export async function ContactLinks() {
  const s = await getSettings();
  return (
    <ul className="flex flex-wrap gap-3">
      {s.email && <li><a className="btn inline-block" href={`mailto:${s.email}`}>Email {s.email}</a></li>}
      <li><a className={ghost} href={`https://github.com/${s.github}`} target="_blank" rel="noopener noreferrer">GitHub @{s.github}</a></li>
      <li><a className={ghost} href="/github">See my repositories</a></li>
      {s.linkedin && <li><a className={ghost} href={s.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
    </ul>
  );
}
