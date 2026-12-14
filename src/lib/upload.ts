import type { SupabaseClient } from "@supabase/supabase-js";

const MAX = 15 * 1024 * 1024;
// Check the real file signature, not only the type the browser claims.
export function detectKind(b: Uint8Array): { ext: string; type: string } | null {
  const is = (...s: number[]) => s.every((v, i) => b[i] === v);
  if (is(0x25, 0x50, 0x44, 0x46)) return { ext: "pdf", type: "application/pdf" };
  if (is(0x89, 0x50, 0x4e, 0x47)) return { ext: "png", type: "image/png" };
  if (is(0xff, 0xd8, 0xff)) return { ext: "jpg", type: "image/jpeg" };
  if (is(0x52, 0x49, 0x46, 0x46) && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return { ext: "webp", type: "image/webp" };
  return null;
}

export async function uploadMedia(client: SupabaseClient, folder: string, file: File, allow?: string[]): Promise<{ path?: string; error?: string }> {
  if (file.size > MAX) return { error: "toolarge" };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const k = detectKind(bytes);
  if (!k || (allow && !allow.includes(k.ext))) return { error: "badtype" };
  const path = `${folder}/${crypto.randomUUID()}.${k.ext}`;
  const { error } = await client.storage.from("media").upload(path, bytes, { contentType: k.type });
  return error ? { error: "failed" } : { path };
}

export const mediaUrl = (path: string) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${path}`;
