"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase";
import { uploadMedia } from "@/lib/upload";

const link = z.union([z.literal(""), z.url({ protocol: /^https?$/ })]).transform((v) => v || null);
const schema = z.object({
  title: z.string().trim().min(1).max(120),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  description: z.string().trim().max(1000),
  technologies: z.string().transform((v) => v.split(",").map((t) => t.trim()).filter(Boolean)),
  repo_url: link,
  live_url: link,
  sort_order: z.coerce.number().int(),
});

function done(message: string): never {
  revalidatePath("/");
  redirect(`/admin?message=${message}`);
}

export async function save(form: FormData) {
  const client = await requireAdmin();
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) done("invalid");
  const row: Record<string, unknown> = { ...parsed.data, published: form.get("published") === "on" };
  const id = String(form.get("id") ?? "");
  const file = form.get("cover");
  let oldPath: string | null = null;
  if (file instanceof File && file.size > 0) {
    const up = await uploadMedia(client, "projects", file, ["png", "jpg", "webp"]);
    if (up.error) done(up.error);
    row.cover_path = up.path;
    if (id) oldPath = (await client.from("projects").select("cover_path").eq("id", id).maybeSingle()).data?.cover_path ?? null;
  }
  const { error } = id ? await client.from("projects").update(row).eq("id", id) : await client.from("projects").insert(row);
  if (error) done("failed");
  if (oldPath) await client.storage.from("media").remove([oldPath]);
  done("saved");
}

export async function remove(form: FormData) {
  const client = await requireAdmin();
  const id = String(form.get("id"));
  const { data } = await client.from("projects").select("cover_path").eq("id", id).maybeSingle();
  const { error } = await client.from("projects").delete().eq("id", id);
  if (error) done("failed");
  if (data?.cover_path) await client.storage.from("media").remove([data.cover_path]);
  done("deleted");
}

export async function signOut() {
  const client = await requireAdmin();
  await client.auth.signOut();
  redirect("/login");
}
