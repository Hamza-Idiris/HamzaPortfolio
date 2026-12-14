import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArticleBody } from "@/components/ArticleBody";
import { configured, db } from "@/lib/supabase";
import { mediaUrl } from "@/lib/upload";

async function load(slug: string) {
  if (!configured()) return null;
  const { data } = await (await db()).from("posts").select("*").eq("slug", slug).maybeSingle();
  return data;
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await load((await params).slug);
  return p ? { title: `${p.title} | Hamza Idiris`, description: p.excerpt, openGraph: { title: p.title, description: p.excerpt, images: p.cover_path ? [mediaUrl(p.cover_path)] : [] } } : {};
}
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const p = await load((await params).slug);
  if (!p) notFound();
  const minutes = Math.max(1, Math.round(p.content.split(/\s+/).length / 200));
  return (
    <article className="wrap max-w-2xl space-y-4 py-12">
      {p.cover_path && <Image src={mediaUrl(p.cover_path)} alt="" width={1200} height={675} priority className="aspect-video w-full rounded-2xl object-cover" />}
      <h1 className="text-4xl font-bold">{p.title}</h1>
      <p className="text-sm text-[var(--muted)]">{p.published_at?.slice(0, 10)}, {minutes} min read</p>
      <ArticleBody content={p.content} />
    </article>
  );
}
