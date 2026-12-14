import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase";
import { BackToAdmin } from "../BackToAdmin";

export const dynamic = "force-dynamic";

async function remove(form: FormData) {
  "use server";
  const client = await requireAdmin();
  await client.from("messages").delete().eq("id", String(form.get("id")));
  revalidatePath("/admin/messages");
}

export default async function Messages() {
  const client = await requireAdmin();
  const { data, error } = await client
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <main className="grid gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackToAdmin />
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Messages
            </h1>
            <p className="text-xs text-[var(--muted)]">
              Contact form submissions from your portfolio.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
          {data?.length ?? 0} {data?.length === 1 ? "message" : "messages"}
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          Messages could not be loaded.
        </div>
      )}

      {data?.length === 0 && (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm font-medium">No messages yet.</p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            When visitors submit the contact form, their messages will appear here.
          </p>
        </div>
      )}

      <div className="grid gap-4">
        {data?.map((m) => {
          const initial = String(m.name || "?").trim().charAt(0).toUpperCase();
          return (
            <article
              key={m.id}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]/60"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-black"
                  >
                    {initial}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-bold">{m.subject}</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                      <span className="font-medium text-[var(--ink)]">
                        {m.name}
                      </span>
                      <span>&middot;</span>
                      <a
                        className="underline hover:text-[var(--ink)]"
                        href={`mailto:${m.email}`}
                      >
                        {m.email}
                      </a>
                      <span>&middot;</span>
                      <span>{m.created_at.slice(0, 10)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/15"
                  >
                    Reply
                  </a>

                  <details className="relative">
                    <summary
                      aria-label={`Delete message from ${m.name}`}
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
                      action={remove}
                      className="absolute right-0 z-10 mt-1.5 w-max rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-lg"
                    >
                      <input type="hidden" name="id" value={m.id} />
                      <button className="cursor-pointer rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700">
                        Confirm delete
                      </button>
                    </form>
                  </details>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm leading-relaxed whitespace-pre-wrap">
                {m.message}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
