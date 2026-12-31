"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import type { Dictionary } from "@/lib/dictionary";
import { workLabels } from "@/lib/tags";
import type { Locale, Work } from "@/lib/types";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Works grid. The whole card (image + caption) is one link to the
 * work's detail page, where the gallery/lightbox lives — no split
 * click targets.
 */
export default function WorksGrid({
  locale,
  works,
  dict,
}: {
  locale: Locale;
  works: Work[];
  dict: Dictionary;
}) {
  const gridRef = useRef<HTMLDivElement>(null);

  // Reveal-on-scroll: transform/opacity only, content is never removed.
  useEffect(() => {
    const root = gridRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    for (const item of items) {
      const rect = item.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        item.classList.add("is-hidden");
        observer.observe(item);
      }
    }
    return () => observer.disconnect();
  }, [works]);

  return (
    <div className="works" ref={gridRef}>
      {works.map((work, index) => {
        const labels = workLabels(work, locale);
        const main = work.gallery[0];
        const landscape =
          main?.width && main?.height ? main.width > main.height * 1.12 : false;
        return (
          <article key={work.id} className="work reveal">
            <Link
              className="work-link"
              href={`/${locale}/works/${work.slug}`}
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    `reza-works-scroll:${locale}`,
                    String(window.scrollY),
                  );
                } catch {}
              }}
              aria-label={`${dict.viewWork}: ${work.title[locale]}`}
            >
              <span className={`work-media${landscape ? " is-landscape" : ""}`}>
                <Image
                  src={work.image}
                  alt={work.imageAlt[locale]}
                  fill
                  sizes="(max-width: 760px) 46vw, (max-width: 1100px) 46vw, 400px"
                  placeholder={main?.blurDataURL ? "blur" : "empty"}
                  blurDataURL={main?.blurDataURL}
                />
              </span>
              <span className="work-caption">
                <span className="work-num" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="work-title">{work.title[locale]}</span>
                <span className="work-cat">
                  {[...labels, work.year].filter(Boolean).join(" · ")}
                </span>
              </span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
