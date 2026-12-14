import { describe, expect, it } from "vitest";
import { contactSchema, slugPattern } from "@/lib/validation";

const ok = { name: "Aisha", email: "aisha@example.com", subject: "Hello", message: "I would like to talk about a project." };

describe("contactSchema", () => {
  it("accepts a normal message", () => expect(contactSchema.safeParse(ok).success).toBe(true));
  it("rejects a bad email", () => expect(contactSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false));
  it("rejects a too-short or too-long message", () => {
    expect(contactSchema.safeParse({ ...ok, message: "short" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...ok, message: "x".repeat(4001) }).success).toBe(false);
  });
  it("rejects an empty name", () => expect(contactSchema.safeParse({ ...ok, name: "  " }).success).toBe(false));
});

describe("slugPattern", () => {
  it("accepts lowercase words joined by dashes", () => expect(slugPattern.test("smart-school-2")).toBe(true));
  it("rejects spaces, capitals, slashes and double dashes", () => {
    for (const bad of ["Has Space", "UPPER", "a/b", "a--b", "-a", ""]) expect(slugPattern.test(bad)).toBe(false);
  });
});
