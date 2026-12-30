"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import { workLabels } from "@/lib/tags";
import type { Locale, Work } from "@/lib/types";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export default function WorksGrid({
  locale,
  works,
  dict,
}: {
  locale: Locale;
  works: Work[];
  dict: Dictionary;
}) {
  const [open, setOpen] = useState<{ work: number; image: number } | null>(
    null,
  );
  const gridRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(null), []);

  /** Step through views of a work first, then move to the next work. */
  const step = useCallback(
    (delta: number) => {
      setOpen((current) => {
        if (current === null || works.length === 0) return current;
        const work = works[current.work];
        const image = current.image + delta;
        if (image >= 0 && image < work.gallery.length) {
          return { work: current.work, image };
        }
        const nextWork =
          (current.work + delta + works.length) % works.length;
        return {
          work: nextWork,
          image: delta > 0 ? 0 : works[nextWork].gallery.length - 1,
        };
      });
    },
    [works],
  );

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

  // Lightbox: keyboard, scroll lock, initial focus.
  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(locale === "fa" ? -1 : 1);
      if (event.key === "ArrowLeft") step(locale === "fa" ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, step, locale]);

  const active = open !== null ? works[open.work] : null;
  const activeImage =
    active && open !== null ? active.gallery[open.image] : null;

  return (
    <>
      <div className="works" ref={gridRef}>
        {works.map((work, index) => {
          const labels = workLabels(work, locale);
          return (
            <article key={work.id} className="work reveal">
              <button
                type="button"
                className="work-media-button"
                onClick={() => setOpen({ work: index, image: 0 })}
                aria-label={`${dict.viewWork}: ${work.title[locale]}`}
              >
                <span className="work-media">
                  <Image
                    src={work.image}
                    alt={work.imageAlt[locale]}
                    fill
                    sizes="(max-width: 760px) 92vw, (max-width: 1200px) 55vw, 760px"
                  />
                </span>
              </button>
              <div className="work-caption">
                <span className="work-num">{pad(index + 1)}</span>
                <Link
                  className="work-title"
                  href={`/${locale}/works/${work.slug}`}
                >
                  {work.title[locale]}
                </Link>
                <span className="work-cat">
                  {[...labels, work.year].filter(Boolean).join(" · ")}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {active && activeImage && open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title[locale]}
          onClick={close}
        >
          <div className="lightbox-top">
            <span>
              {pad(open.work + 1)} / {pad(works.length)}
              {active.gallery.length > 1 &&
                ` — ${pad(open.image + 1)} / ${pad(active.gallery.length)}`}
            </span>
            <button
              ref={closeRef}
              type="button"
              className="lightbox-close"
              onClick={close}
            >
              {dict.close} ✕
            </button>
          </div>

          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-nav prev"
              onClick={() => step(-1)}
              aria-label={dict.previous}
            >
              <span className="chev">‹</span>
            </button>

            <figure className="lightbox-figure">
              {/* Plain img: the lightbox shows the full frame, any aspect. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt[locale]}
              />
            </figure>

            <button
              type="button"
              className="lightbox-nav next"
              onClick={() => step(1)}
              aria-label={dict.next}
            >
              <span className="chev">›</span>
            </button>
          </div>

          {active.gallery.length > 1 && (
            <div
              className="lightbox-thumbs"
              onClick={(e) => e.stopPropagation()}
            >
              {active.gallery.map((image, imageIndex) => (
                <button
                  key={image.src}
                  type="button"
                  className={imageIndex === open.image ? "is-active" : ""}
                  onClick={() => setOpen({ work: open.work, image: imageIndex })}
                  aria-label={`${active.title[locale]} — ${imageIndex + 1}`}
                  aria-current={imageIndex === open.image}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.src} alt="" />
                </button>
              ))}
            </div>
          )}

          <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            <h3 className="lightbox-title">{active.title[locale]}</h3>
            {active.line[locale] && (
              <p className="lightbox-line">{active.line[locale]}</p>
            )}
            <p className="lightbox-meta">
              {[...workLabels(active, locale), active.year]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <Link
              className="lightbox-details"
              href={`/${locale}/works/${active.slug}`}
            >
              {dict.viewDetails} ↗
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
