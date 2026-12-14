"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase";
import { uploadMedia } from "@/lib/upload";

const opt = (s: z.ZodType<string | null>) => z.union([z.literal(""), s]).transform((v) => v || null);
const schema = z.object({
  name: z.string().trim().min(1).max(160),
  issuer: z.string().trim().min(1).max(160),
  issued_on: opt(z.iso.date()),
  credential_id: opt(z.string().trim().max(120)),
  verify_url: opt(z.url({ protocol: /^https?$/ })),
});
function done(m: string): never { revalidatePath("/certificates"); redirect(`/admin/certificates?message=${m}`); }

export async function saveCertificate(form: FormData) {
  const client = await requireAdmin();
  const p = schema.safeParse(Object.fromEntries(form));
  if (!p.success) done("invalid");
  const row: Record<string, unknown> = { ...p.data, published: form.get("published") === "on" };
  const id = String(form.get("id") ?? "");
  const file = form.get("file");
  let oldPath: string | null = null;
  if (file instanceof File && file.size > 0) {
    const up = await uploadMedia(client, "certificates", file);
    if (up.error) done(up.error);
    row.file_path = up.path;
    if (id) oldPath = (await client.from("certificates").select("file_path").eq("id", id).maybeSingle()).data?.file_path ?? null;
  }
  const { error } = id ? await client.from("certificates").update(row).eq("id", id) : await client.from("certificates").insert(row);
  if (error) done("failed");
  if (oldPath) await client.storage.from("media").remove([oldPath]);
  done("saved");
}

export async function removeCertificate(form: FormData) {
  const client = await requireAdmin();
  const id = String(form.get("id"));
  const { data } = await client.from("certificates").select("file_path").eq("id", id).maybeSingle();
  const { error } = await client.from("certificates").delete().eq("id", id);
  if (error) done("failed");
  if (data?.file_path) await client.storage.from("media").remove([data.file_path]);
  done("deleted");
}
