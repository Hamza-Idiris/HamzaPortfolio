export type Block = { type: "text"; text: string } | { type: "image"; alt: string; src: string };

// Splits article text into paragraphs. A paragraph that is only ![description](url)
// becomes an image, but only when the url starts with the allowed prefix (our own media bucket).
export function parseBlocks(content: string, allowedPrefix: string): Block[] {
  return content.split(/\n{2,}/).map((para) => {
    const m = para.trim().match(/^!\[([^\]]*)\]\((\S+)\)$/);
    return m && m[2].startsWith(allowedPrefix) ? { type: "image", alt: m[1], src: m[2] } : { type: "text", text: para };
  });
}
