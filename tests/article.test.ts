import { describe, expect, it } from "vitest";
import { parseBlocks } from "@/lib/article";

const prefix = "https://x.supabase.co/storage/v1/object/public/media/";

describe("parseBlocks", () => {
  it("splits paragraphs on blank lines", () => {
    expect(parseBlocks("One\n\nTwo", prefix)).toEqual([{ type: "text", text: "One" }, { type: "text", text: "Two" }]);
  });
  it("turns an image line from our own storage into an image", () => {
    const [b] = parseBlocks(`![A diagram](${prefix}posts/inline/a.png)`, prefix);
    expect(b).toEqual({ type: "image", alt: "A diagram", src: `${prefix}posts/inline/a.png` });
  });
  it("keeps images from other sites as plain text", () => {
    expect(parseBlocks("![x](https://evil.example/a.png)", prefix)[0].type).toBe("text");
  });
  it("never treats HTML as markup (it stays text for React to escape)", () => {
    expect(parseBlocks("<img src=x onerror=alert(1)>", prefix)[0]).toEqual({ type: "text", text: "<img src=x onerror=alert(1)>" });
  });
});
