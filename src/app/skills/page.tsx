import { Empty } from "@/components/Section";
import { configured, db } from "@/lib/supabase";
export const metadata = { title: "Skills | Hamza Idiris" };
export default async function Skills() {
  const { data, error } = configured() ? await (await db()).from("skills").select("*").order("sort_order") : { data: [], error: null };
  const groups = Object.groupBy(data ?? [], (s) => s.category);
  return (
    <main className="wrap py-12">
      <h1 className="mb-8 text-3xl font-bold">Technical skills</h1>
      <Empty ok={!!data?.length} error={!!error} text="No skills added yet." />
      <div className="grid gap-4 md:grid-cols-2">{Object.entries(groups).map(([cat, list]) => (
        <section key={cat} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="mb-2 font-bold">{cat}</h2><p>{list?.map((s) => s.name).join(", ")}</p>
        </section>))}</div>
    </main>
  );
}
