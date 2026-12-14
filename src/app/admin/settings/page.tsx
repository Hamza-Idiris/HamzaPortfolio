import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase";
import { BackToAdmin } from "../BackToAdmin";
import { uploadMedia } from "@/lib/upload";

const schema = z.object({
  email: z.union([z.literal(""), z.email().max(200)]).transform((v) => v || null),
  github_username: z.string().trim().regex(/^[A-Za-z0-9-]{1,39}$/),
  linkedin_url: z.union([z.literal(""), z.url({ protocol: /^https?$/ })]).transform((v) => v || null),
});
const back = (m: string): never => redirect(`/admin/settings?message=${m}`);

async function save(form: FormData) {
  "use server";
  const client = await requireAdmin();
  const p = schema.safeParse(Object.fromEntries(form));
  if (!p.success) back("invalid");
  const row: Record<string, unknown> = { id: 1, ...p.data };
  const { data: old } = await client.from("site_settings").select("portrait_path,cv_path").eq("id", 1).maybeSingle();
  const stale: string[] = [];
  for (const [field, column, allow] of [["portrait", "portrait_path", ["png", "jpg", "webp"]], ["cv", "cv_path", ["pdf"]]] as const) {
    const file = form.get(field);
    if (!(file instanceof File) || file.size === 0) continue;
    const up = await uploadMedia(client, field, file, [...allow]);
    if (up.error) back(up.error);
    row[column] = up.path;
    const prev = old?.[column];
    if (prev) stale.push(prev);
  }
  const { error } = await client.from("site_settings").upsert(row);
  if (error) back("failed");
  if (stale.length) await client.storage.from("media").remove(stale);
  revalidatePath("/", "layout");
  back("saved");
}

const notes: Record<string, string> = {
  saved: "Saved. The site now shows your new details.", invalid: "Not saved. Check the email, the GitHub username and the LinkedIn link.",
  toolarge: "File too large. The limit is 15 MB.", badtype: "The portrait must be PNG, JPG or WEBP, and the CV must be a PDF.", failed: "The upload or database change failed.",
};

export default async function Settings({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const client = await requireAdmin();
  const { data } = await client.from("site_settings").select("*").eq("id", 1).maybeSingle();
  return (
    <main className="wrap max-w-lg py-8">
      <h1 className="mb-2 text-2xl font-bold">Profile &amp; contact settings</h1>
      <div className="mb-4"><BackToAdmin /></div>
      {message && (
        <div
          role="status"
          className={`my-4 rounded-xl border px-4 py-3 text-sm font-medium ${
            message === "saved"
              ? "border-[var(--accent)]/50 bg-[var(--accent)]/10"
              : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {notes[message]}
        </div>
      )}
      <form action={save} className="mt-4 grid gap-3">
        <label>Email (leave empty to hide the email button)<input className="field" type="email" name="email" defaultValue={data?.email ?? ""} /></label>
        <label>GitHub username<input className="field" name="github_username" required defaultValue={data?.github_username ?? "hamza-idiris"} /></label>
        <label>LinkedIn link (optional)<input className="field" name="linkedin_url" placeholder="https://www.linkedin.com/in/..." defaultValue={data?.linkedin_url ?? ""} /></label>
        <label>Portrait photo (PNG, JPG or WEBP, max 5 MB){data?.portrait_path && " (a portrait is set; choosing a file replaces it)"}<input className="field" type="file" name="portrait" accept="image/png,image/jpeg,image/webp" /></label>
        <label>CV (PDF, max 5 MB){data?.cv_path && " (a CV is set; choosing a file replaces it)"}<input className="field" type="file" name="cv" accept="application/pdf" /></label>
        <button className="btn">Save settings</button>
      </form>
    </main>
  );
}
