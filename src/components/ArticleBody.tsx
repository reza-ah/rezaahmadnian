import type { ReactNode } from "react";
import Link from "next/link";

import type { Locale } from "@/lib/types";

/** Localized publication date, e.g. ۱۰ دی ۱۴۰۵ / 31 December 2026. */
export function formatArticleDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Inline markdown-lite: **bold** and [text](/fa/works) links.
 * Internal links are rewritten to the current locale, so one body
 * text works for both languages.
 */
function renderInline(text: string, locale: Locale, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).filter(Boolean);
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={key}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const href = link[2].replace(/^\/(fa|en)(?=\/|$)/, `/${locale}`);
      if (href.startsWith("/")) {
        return (
          <Link key={key} href={href} className="article-link">
            {link[1]}
          </Link>
        );
      }
      return (
        <a key={key} href={href} target="_blank" rel="noreferrer" className="article-link">
          {link[1]}
        </a>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

/**
 * Article body renderer for the markdown-lite format used in Sanity:
 * blank line = paragraph, "## " = heading, "- " = bullet list,
 * "1. " = numbered list, "![alt](url)" alone in a block = image.
 */
export default function ArticleBody({
  text,
  locale,
}: {
  text: string;
  locale: Locale;
}) {
  const blocks = text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="article-body">
      {blocks.map((block, blockIndex) => {
        const key = `block-${blockIndex}`;
        const image = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
        if (image) {
          return (
            <figure key={key} className="article-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image[2]} alt={image[1]} loading="lazy" />
            </figure>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h2 key={key} className="article-heading">
              {renderInline(block.slice(3).trim(), locale, key)}
            </h2>
          );
        }
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={key} className="article-list">
              {lines.map((line, lineIndex) => (
                <li key={`${key}-${lineIndex}`}>
                  {renderInline(line.slice(2), locale, `${key}-${lineIndex}`)}
                </li>
              ))}
            </ul>
          );
        }
        if (lines.every((line) => /^\d+[.)]\s/.test(line))) {
          return (
            <ol key={key} className="article-list">
              {lines.map((line, lineIndex) => (
                <li key={`${key}-${lineIndex}`}>
                  {renderInline(
                    line.replace(/^\d+[.)]\s/, ""),
                    locale,
                    `${key}-${lineIndex}`,
                  )}
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p key={key}>{renderInline(lines.join(" "), locale, key)}</p>
        );
      })}
    </div>
  );
}
