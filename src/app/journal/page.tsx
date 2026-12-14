import { Empty } from "@/components/Section";
import Image from "next/image";
import { configured, db } from "@/lib/supabase";
import { mediaUrl } from "@/lib/upload";
export const metadata = { title: "Journal | Hamza Idiris" };
export default async function Journal() {
  const { data, error } = configured() ? await (await db()).from("posts").select("slug,title,excerpt,published_at,cover_path").order("published_at", { ascending: false }) : { data: [], error: null };
  return (
    <main className="wrap max-w-2xl py-12">
      <h1 className="mb-8 text-3xl font-bold">Journal</h1>
      <Empty ok={!!data?.length} error={!!error} text="No articles published yet." />
      {data?.map((p) => (
        <article key={p.slug} className="mb-6">
          {p.cover_path && <Image src={mediaUrl(p.cover_path)} alt="" width={800} height={450} className="mb-3 aspect-video w-full rounded-xl object-cover" />}
          <h2 className="text-xl font-bold"><a href={`/journal/${p.slug}`}>{p.title}</a></h2>
          <p className="text-sm text-[var(--muted)]">{p.published_at?.slice(0, 10)}</p><p>{p.excerpt}</p>
        </article>))}
    </main>
  );
}
