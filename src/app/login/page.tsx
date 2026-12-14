import Link from "next/link";
import { redirect } from "next/navigation";
import { configured, db } from "@/lib/supabase";

async function signIn(form: FormData) {
  "use server";
  if (!configured()) redirect("/login");
  const { error } = await (await db()).auth.signInWithPassword({
    email: String(form.get("email")),
    password: String(form.get("password")),
  });
  redirect(error ? "/login?error=invalid" : "/admin");
}

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const isConfigured = configured();

  return (
    <main className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      {/* Subtle ambient accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl sm:h-96 sm:w-96"
      />

      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-xl sm:p-8">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Admin Portal
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-[var(--muted)]">
              Sign in to manage your projects, articles, and messages.
            </p>
          </div>

          {!isConfigured && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300"
            >
              Add your Supabase keys to <code className="font-mono">.env.local</code> first.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
            >
              {error === "denied"
                ? "This account is not an admin."
                : "Sign in failed. Check your email and password."}
            </div>
          )}

          <form action={signIn} className="grid gap-4">
            <label className="grid gap-1.5 text-sm font-medium">
              <span>Email</span>
              <input
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium">
              <span>Password</span>
              <input
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                type="password"
                name="password"
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-95 active:scale-[0.99]"
            >
              Sign in
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--muted)]">
          <Link
            href="/"
            className="transition hover:text-[var(--ink)] hover:underline"
          >
            &larr; Back to portfolio
          </Link>
        </p>
      </div>
    </main>
  );
}
