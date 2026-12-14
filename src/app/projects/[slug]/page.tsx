import { notFound } from "next/navigation";
import Image from "next/image";
import { configured, db } from "@/lib/supabase";
import { mediaUrl } from "@/lib/upload";

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!configured()) notFound();
  const { data: p } = await (await db()).from("projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (!p) notFound();
  return (
    <main className="wrap max-w-2xl space-y-4 py-12">
      {p.cover_path && <Image src={mediaUrl(p.cover_path)} alt={`${p.title} cover`} width={1200} height={675} priority className="aspect-video w-full rounded-2xl object-cover" />}
      <h1 className="text-4xl font-bold">{p.title}</h1>
      <p>{p.description}</p>
      <p className="text-[var(--muted)]">{p.technologies.join(", ")}</p>
      <div className="flex gap-4 underline">{p.repo_url && <a href={p.repo_url}>GitHub</a>}{p.live_url && <a href={p.live_url}>Live demo</a>}</div>
    </main>
  );
}
