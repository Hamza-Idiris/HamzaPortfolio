import { requireAdmin } from "@/lib/supabase";
import { BackToAdmin } from "../BackToAdmin";
import { removePost, savePost, uploadInlineImage } from "./actions";
const notes: Record<string, string> = { saved: "Article saved.", deleted: "Article deleted.", invalid: "Not saved. Check the title, slug and date (a scheduled article needs one).", toolarge: "Image too large. The limit is 5 MB.", badtype: "Images must be PNG, JPG or WEBP.", failed: "The database rejected the change. The slug may be in use." };

export default async function Posts({ searchParams }: { searchParams: Promise<{ edit?: string; message?: string; inserted?: string }> }) {
  const { edit, message, inserted } = await searchParams;
  const client = await requireAdmin();
  const { data, error } = await client.from("posts").select("*").order("created_at", { ascending: false });
  const cur = data?.find((p) => p.id === edit);
  return (
    <main className="wrap grid gap-8 py-8 md:grid-cols-2">
      <section>
        <div className="mb-4 flex items-center gap-3"><BackToAdmin /><h1 className="text-2xl font-bold">Articles</h1></div>
        {message && <p role="status" className="my-3">{notes[message]}</p>}
        {error && <p role="alert">Articles could not be loaded.</p>}
        <ul>{data?.map((p) => (
          <li key={p.id} className="border-b border-[var(--line)] py-3">
            <div className="flex justify-between"><span>{p.title} ({p.status})</span><a className="underline" href={`/admin/posts?edit=${p.id}`}>Edit</a></div>
            <details className="text-sm"><summary>Delete</summary><form action={removePost}><input type="hidden" name="id" value={p.id} /><button className="underline">Yes, delete {p.title}</button></form></details>
          </li>))}</ul>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">{cur ? "Edit article" : "New article"}</h2>
        <form key={cur?.id ?? "new"} action={savePost} className="grid gap-3">
          <input type="hidden" name="id" value={cur?.id ?? ""} />
          <label>Title<input className="field" name="title" required defaultValue={cur?.title} /></label>
          <label>Slug<input className="field" name="slug" required defaultValue={cur?.slug} /></label>
          <label>Cover image (PNG, JPG or WEBP, max 5 MB){cur?.cover_path && " (choosing a file replaces the current one)"}<input className="field" type="file" name="cover" accept="image/png,image/jpeg,image/webp" /></label>
          <label>Summary<input className="field" name="excerpt" defaultValue={cur?.excerpt} /></label>
          <label>Content (blank line between paragraphs)<textarea className="field" name="content" rows={12} defaultValue={cur?.content} /></label>
          <label>Status<select className="field" name="status" defaultValue={cur?.status ?? "draft"}><option>draft</option><option>published</option><option>scheduled</option><option>archived</option></select></label>
          <label>Publish date (UTC, needed for scheduled)<input className="field" type="datetime-local" name="published_at" defaultValue={cur?.published_at?.slice(0, 16)} /></label>
          <button className="btn">Save article</button>
        </form>
        <h3 className="mb-2 mt-8 text-xl font-bold">Add an image inside an article</h3>
        <p className="mb-2 text-sm text-[var(--muted)]">Save your article first. Upload the image, then paste the line it gives you on its own paragraph in the content.</p>
        {inserted && <p role="status" className="mb-3 break-all rounded-lg border border-[var(--line)] p-3 text-sm">Paste this into your article: <code>{inserted}</code></p>}
        <form action={uploadInlineImage} className="grid gap-3">
          <input type="hidden" name="back" value={cur?.id ?? ""} />
          <label>Image description (for screen readers)<input className="field" name="alt" required /></label>
          <label>Image<input className="field" type="file" name="image" required accept="image/png,image/jpeg,image/webp" /></label>
          <button className="btn">Upload image</button>
        </form>
      </section>
    </main>
  );
}
