"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase";
import { mediaUrl, uploadMedia } from "@/lib/upload";

const schema = z.object({
  title: z.string().trim().min(1).max(160),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  excerpt: z.string().trim().max(300),
  content: z.string().max(50000),
  status: z.enum(["draft", "published", "scheduled", "archived"]),
  published_at: z.string(),
});
function done(m: string): never { revalidatePath("/journal"); redirect(`/admin/posts?message=${m}`); }

export async function savePost(form: FormData) {
  const client = await requireAdmin();
  const p = schema.safeParse(Object.fromEntries(form));
  if (!p.success) done("invalid");
  const at = p.data.published_at ? new Date(p.data.published_at) : null;
  if (at && isNaN(+at)) done("invalid");
  if (p.data.status === "scheduled" && !at) done("invalid");
  const published_at = p.data.status === "published" ? (at ?? new Date()).toISOString() : at?.toISOString() ?? null;
  const row: Record<string, unknown> = { ...p.data, published_at };
  const id = String(form.get("id") ?? "");
  const file = form.get("cover");
  let oldPath: string | null = null;
  if (file instanceof File && file.size > 0) {
    const up = await uploadMedia(client, "posts", file, ["png", "jpg", "webp"]);
    if (up.error) done(up.error);
    row.cover_path = up.path;
    if (id) oldPath = (await client.from("posts").select("cover_path").eq("id", id).maybeSingle()).data?.cover_path ?? null;
  }
  const { error } = id ? await client.from("posts").update(row).eq("id", id) : await client.from("posts").insert(row);
  if (error) done("failed");
  if (oldPath) await client.storage.from("media").remove([oldPath]);
  done("saved");
}
export async function removePost(form: FormData) {
  const client = await requireAdmin();
  const id = String(form.get("id"));
  const { data } = await client.from("posts").select("cover_path").eq("id", id).maybeSingle();
  const { error } = await client.from("posts").delete().eq("id", id);
  if (error) done("failed");
  if (data?.cover_path) await client.storage.from("media").remove([data.cover_path]);
  done("deleted");
}

// Uploads an image to use inside an article and shows the line to paste into the content.
export async function uploadInlineImage(form: FormData) {
  const client = await requireAdmin();
  const back = String(form.get("back") ?? "");
  const q = back ? `&edit=${encodeURIComponent(back)}` : "";
  const alt = String(form.get("alt") ?? "").replace(/[\[\]\n\r]/g, " ").trim().slice(0, 150);
  const file = form.get("image");
  if (!alt || !(file instanceof File) || file.size === 0) redirect(`/admin/posts?message=invalid${q}`);
  const up = await uploadMedia(client, "posts/inline", file, ["png", "jpg", "webp"]);
  if (up.error) redirect(`/admin/posts?message=${up.error}${q}`);
  redirect(`/admin/posts?inserted=${encodeURIComponent(`![${alt}](${mediaUrl(up.path!)})`)}${q}`);
}
