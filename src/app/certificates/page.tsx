import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";
import { mediaUrl } from "@/lib/upload";
export const metadata = { title: "Certificates | Hamza Idiris" };
export default async function Certificates() {
  const { data, error } = configured() ? await (await db()).from("certificates").select("*").order("issued_on", { ascending: false }) : { data: [], error: null };
  return (
    <main className="wrap py-12">
      <h1 className="mb-8 text-3xl font-bold">Certificates</h1>
      <Empty ok={!!data?.length} error={!!error} text="No certificates published yet." />
      <div className="grid gap-4 md:grid-cols-2">{data?.map((c) => (
        <article key={c.id} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-bold">{c.name}</h2><p>{c.issuer}{c.issued_on && `, ${c.issued_on.slice(0, 4)}`}</p>
          <p className="mt-2 flex gap-4 underline">{c.file_path && <a href={mediaUrl(c.file_path)} target="_blank" rel="noopener noreferrer">View certificate</a>}{c.verify_url && <a href={c.verify_url} target="_blank" rel="noopener noreferrer">Verify</a>}</p>
        </article>))}</div>
    </main>
  );
}
