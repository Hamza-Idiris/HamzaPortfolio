import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { BackToAdmin } from "../BackToAdmin";
import { mediaUrl } from "@/lib/upload";
import { removeCertificate, saveCertificate } from "./actions";

const notes: Record<string, string> = {
  saved: "Certificate saved.",
  deleted: "Certificate deleted.",
  invalid: "Not saved. Check the name, issuer, date and verification link.",
  toolarge: "File too large. The limit is 15 MB.",
  badtype: "Only PNG, JPG, WEBP or PDF files are allowed.",
  failed: "The upload or database change failed.",
};

export default async function Certificates({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; message?: string }>;
}) {
  const { edit, message } = await searchParams;
  const client = await requireAdmin();
  const { data, error } = await client
    .from("certificates")
    .select("*")
    .order("created_at", { ascending: false });
  const cur = data?.find((c) => c.id === edit);

  return (
    <main className="grid gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <BackToAdmin />
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Certificates
          </h1>
          <p className="text-xs text-[var(--muted)]">
            Manage your certifications, issuers, and credential files.
          </p>
        </div>
      </div>

      {message && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            message === "saved" || message === "deleted"
              ? "border-[var(--accent)]/50 bg-[var(--accent)]/10"
              : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {notes[message]}
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          Certificates could not be loaded.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Certificates List */}
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">All Certificates</h2>
            <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
              {data?.length ?? 0}
            </span>
          </div>

          <ul className="divide-y divide-[var(--line)]">
            {data?.map((c) => (
              <li key={c.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{c.name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          c.published
                            ? "bg-[var(--accent)]/20 text-[var(--ink)]"
                            : "bg-[var(--bg)] text-[var(--muted)]"
                        }`}
                      >
                        {c.published ? "Visible" : "Hidden"}
                      </span>
                      {c.issuer && (
                        <span className="text-xs text-[var(--muted)]">
                          {c.issuer}
                        </span>
                      )}
                      {c.file_path && (
                        <a
                          className="text-xs font-medium underline hover:text-[var(--accent)]"
                          href={mediaUrl(c.file_path)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View file
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                      href={`/admin/certificates?edit=${c.id}`}
                      aria-label={`Edit ${c.name}`}
                      title="Edit"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/15"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-4 w-4"
                      >
                        <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
                        <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
                      </svg>
                    </Link>

                    <details className="relative">
                      <summary
                        aria-label={`Delete ${c.name}`}
                        title="Delete"
                        className="inline-flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-red-600 transition hover:border-red-500/50 hover:bg-red-500/10 dark:text-red-400"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4"
                        >
                          <path
                            fillRule="evenodd"
                            d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </summary>
                      <form
                        action={removeCertificate}
                        className="absolute right-0 z-10 mt-1.5 w-max rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-lg"
                      >
                        <input type="hidden" name="id" value={c.id} />
                        <button className="cursor-pointer rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700">
                          Confirm delete
                        </button>
                      </form>
                    </details>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* New / Edit Certificate Form */}
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              {cur ? "Edit certificate" : "New certificate"}
            </h2>
            {cur && (
              <Link
                className="text-xs font-medium text-[var(--muted)] underline hover:text-[var(--ink)]"
                href="/admin/certificates"
              >
                Cancel editing
              </Link>
            )}
          </div>

          <form
            key={cur?.id ?? "new"}
            action={saveCertificate}
            className="grid gap-4"
          >
            <input type="hidden" name="id" value={cur?.id ?? ""} />
            <label className="grid gap-1 text-xs font-medium">
              <span>Name</span>
              <input
                className="field text-sm"
                name="name"
                required
                defaultValue={cur?.name}
              />
            </label>
            <label className="grid gap-1 text-xs font-medium">
              <span>Issued by</span>
              <input
                className="field text-sm"
                name="issuer"
                required
                defaultValue={cur?.issuer}
              />
            </label>
            <label className="grid gap-1 text-xs font-medium">
              <span>Issue date</span>
              <input
                className="field text-sm"
                type="date"
                name="issued_on"
                defaultValue={cur?.issued_on ?? ""}
              />
            </label>
            <label className="grid gap-1 text-xs font-medium">
              <span>Credential ID (optional)</span>
              <input
                className="field text-sm"
                name="credential_id"
                defaultValue={cur?.credential_id ?? ""}
              />
            </label>
            <label className="grid gap-1 text-xs font-medium">
              <span>Verification link</span>
              <input
                className="field text-sm"
                name="verify_url"
                defaultValue={cur?.verify_url ?? ""}
              />
            </label>
            <label className="grid gap-1 text-xs font-medium">
              <span>
                Certificate file (PNG, JPG, WEBP or PDF, max 15 MB)
                {cur?.file_path && " (choosing a file replaces the current one)"}
              </span>
              <input
                className="field text-sm"
                type="file"
                name="file"
                accept="image/png,image/jpeg,image/webp,application/pdf"
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                name="published"
                defaultChecked={cur?.published}
              />
              Show on the website
            </label>
            <button className="btn w-full cursor-pointer">
              Save certificate
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
