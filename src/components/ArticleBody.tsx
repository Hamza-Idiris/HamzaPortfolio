import Image from "next/image";
import { parseBlocks } from "@/lib/article";
import { mediaUrl } from "@/lib/upload";

export function ArticleBody({ content }: { content: string }) {
  return parseBlocks(content, mediaUrl("")).map((b, i) =>
    b.type === "image"
      ? <Image key={i} src={b.src} alt={b.alt} width={1200} height={675} className="h-auto w-full rounded-xl" />
      : <p key={i} className="whitespace-pre-wrap">{b.text}</p>);
}
