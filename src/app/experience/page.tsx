import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";
export const metadata = { title: "Experience and education | Hamza Idiris" };
export default async function Experience() {
  const { data, error } = configured() ? await (await db()).from("experiences").select("*").order("sort_order") : { data: [], error: null };
  return (
    <main className="wrap max-w-2xl py-12">
      <h1 className="mb-8 text-3xl font-bold">Experience &amp; education</h1>
      <Empty ok={!!data?.length} error={!!error} text="Nothing added yet." />
      <ol className="border-l border-[var(--line)] pl-6">{data?.map((e) => (
        <li key={e.id} className="mb-6">
          <p className="text-sm text-[var(--muted)]">{e.kind}{(e.start_date || e.end_date) && `, ${e.start_date?.slice(0, 4) ?? ""} to ${e.end_date?.slice(0, 4) ?? "present"}`}</p>
          <h2 className="font-bold">{e.title}</h2><p>{e.organization}</p><p className="text-[var(--muted)]">{e.description}</p>
        </li>))}</ol>
    </main>
  );
}
