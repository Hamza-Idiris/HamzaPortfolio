import { createClient } from "@supabase/supabase-js";

export type Settings = { email: string; github: string; linkedin: string; portrait: string; cv: string };

// Public contact details. Edited in the admin panel (Settings), with env values as fallback.
export async function getSettings(): Promise<Settings> {
  const fallback = {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    github: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "hamza-idiris",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    portrait: "",
    cv: "",
  };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return fallback;
  try {
    const { data } = await createClient(url, key).from("site_settings").select("email,github_username,linkedin_url,portrait_path,cv_path").eq("id", 1).maybeSingle();
    if (!data) return fallback;
    return { email: data.email ?? "", github: data.github_username, linkedin: data.linkedin_url ?? "", portrait: data.portrait_path ?? "", cv: data.cv_path ?? "" };
  } catch { return fallback; }
}
