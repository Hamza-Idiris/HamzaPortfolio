import { redirect } from "next/navigation";
import { configured, db } from "@/lib/supabase";
import { contactSchema } from "@/lib/validation";
import { ContactLinks } from "@/components/ContactLinks";

async function send(form: FormData) {
  "use server";
  if (form.get("website")) redirect("/contact?status=sent"); // spam trap
  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect("/contact?status=invalid");
  if (!configured()) redirect("/contact?status=failed");
  const { error } = await (await db()).from("messages").insert(parsed.data);
  redirect(`/contact?status=${error ? "failed" : "sent"}`);
}

const notes: Record<string, string> = {
  sent: "Message sent. Thank you!",
  invalid:
    "Not sent. Use a valid email and at least 10 characters in the message.",
  failed: "Your message could not be sent. Please try again later.",
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  return (
    <main className="wrap py-12 md:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        {/* Left: Info & Direct Links */}
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Available for projects
          </span>

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Have a project in mind? Let&apos;s build something meaningful.
          </h1>

          <p className="max-w-md text-base text-[var(--muted)]">
            Fill out the form and I&apos;ll get back to you as soon as possible,
            or reach out directly through the channels below.
          </p>

          <div className="pt-2">
            <ContactLinks />
          </div>
        </div>

        {/* Right: Modern Form Card */}
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-xl sm:p-8">
          {status && (
            <div
              role="status"
              className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${
                status === "sent"
                  ? "border-[var(--accent)]/50 bg-[var(--accent)]/10"
                  : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
              }`}
            >
              {notes[status]}
            </div>
          )}

          <form action={send} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                <span>Name</span>
                <input
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                  name="name"
                  placeholder="Your name"
                  maxLength={100}
                  required
                />
              </label>

              <label className="grid gap-1.5 text-sm font-medium">
                <span>Email</span>
                <input
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  maxLength={200}
                  required
                />
              </label>
            </div>

            <label className="grid gap-1.5 text-sm font-medium">
              <span>Subject</span>
              <input
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                name="subject"
                placeholder="What is this about?"
                maxLength={150}
                required
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium">
              <span>Message</span>
              <textarea
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                name="message"
                placeholder="Tell me about your project, timeline, or question..."
                rows={5}
                minLength={10}
                maxLength={4000}
                required
              />
            </label>

            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />

            <button
              type="submit"
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-95 active:scale-[0.99]"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
