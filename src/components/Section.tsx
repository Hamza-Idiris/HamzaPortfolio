export function Empty({ ok, error, text }: { ok: boolean; error?: boolean; text: string }) {
  if (error) return <p role="alert">This content could not be loaded.</p>;
  return ok ? null : <p>{text}</p>;
}
