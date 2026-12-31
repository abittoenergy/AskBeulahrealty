import type { ReactNode } from "react";

/**
 * Renders the blog's plain-text format without ever injecting HTML:
 *   blank line = new paragraph, "## " heading, "### " sub-heading, "- " bullets,
 *   "1. " numbered list, **bold**, and [text](https://link).
 */

const INLINE = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i} className="font-extrabold text-plum-800">{part.slice(2, -2)}</strong>;
    }
    const link = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(part);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="font-bold text-plum-600 underline underline-offset-4 hover:text-plum-800"
        >
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

export function Article({ content }: { content: string }) {
  const blocks = content
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6 text-lg font-medium leading-relaxed text-ink/80">
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        if (block.startsWith("### ")) {
          return <h3 key={i} className="pt-4 text-xl font-extrabold uppercase tracking-tight text-plum-800">{inline(block.slice(4))}</h3>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={i} className="pt-6 text-2xl font-black uppercase tracking-tight text-plum-800 sm:text-3xl">{inline(block.slice(3))}</h2>;
        }
        if (lines.every((l) => /^[-*] /.test(l))) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-gold-500">
              {lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+[.)] /.test(l))) {
          return (
            <ol key={i} className="list-decimal space-y-2 pl-6 marker:font-extrabold marker:text-plum-600">
              {lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+[.)] /, ""))}</li>)}
            </ol>
          );
        }
        return <p key={i} className="whitespace-pre-line">{inline(block)}</p>;
      })}
    </div>
  );
}
