import type { NextConfig } from "next";

function supabaseHost() {
  try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname; } catch { return null; }
}
const host = supabaseHost();
const config: NextConfig = {
  devIndicators: false,
  experimental: { serverActions: { bodySizeLimit: "16mb" } },
  images: { remotePatterns: host ? [{ protocol: "https", hostname: host, pathname: "/storage/v1/object/public/media/**" }] : [] },
};
export default config;
