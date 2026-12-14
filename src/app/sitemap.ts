import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const urls = ["", "/about", "/skills", "/experience", "/certificates", "/journal", "/contact"].map((p) => ({ url: base + p }));
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL, k = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!u || !k) return urls;
  const c = createClient(u, k);
  const [pr, po] = await Promise.all([c.from("projects").select("slug").eq("published", true), c.from("posts").select("slug")]);
  return [...urls, ...(pr.data ?? []).map((p) => ({ url: `${base}/projects/${p.slug}` })), ...(po.data ?? []).map((p) => ({ url: `${base}/journal/${p.slug}` }))];
}
