import { describe, expect, it } from "vitest";
import { detectKind } from "@/lib/upload";

const bytes = (...b: number[]) => new Uint8Array([...b, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

describe("detectKind", () => {
  it("accepts real PDF, PNG and JPEG signatures", () => {
    expect(detectKind(bytes(0x25, 0x50, 0x44, 0x46))?.ext).toBe("pdf");
    expect(detectKind(bytes(0x89, 0x50, 0x4e, 0x47))?.ext).toBe("png");
    expect(detectKind(bytes(0xff, 0xd8, 0xff))?.ext).toBe("jpg");
  });
  it("accepts WEBP only when the WEBP marker is present", () => {
    const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
    expect(detectKind(webp)?.ext).toBe("webp");
    const wav = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x41, 0x56, 0x45]);
    expect(detectKind(wav)).toBeNull();
  });
  it("rejects scripts and other files, whatever their name says", () => {
    expect(detectKind(new TextEncoder().encode("<script>alert(1)</script>"))).toBeNull();
    expect(detectKind(new TextEncoder().encode("MZ executable"))).toBeNull();
  });
});
