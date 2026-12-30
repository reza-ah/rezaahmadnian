"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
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
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) =>
        current === null
          ? current
          : (current + delta + works.length) % works.length,
      );
    },
    [works.length],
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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    for (const item of items) {
      item.classList.add("is-hidden");
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, [works]);

  // Lightbox: keyboard, scroll lock, initial focus.
  useEffect(() => {
    if (openIndex === null) return;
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
  }, [openIndex, close, step, locale]);

  const active = openIndex !== null ? works[openIndex] : null;

  return (
    <>
      <div className="works" ref={gridRef}>
        {works.map((work, index) => (
          <button
            key={work.id}
            type="button"
            className="work reveal"
            onClick={() => setOpenIndex(index)}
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
            <span className="work-caption">
              <span className="work-num">{pad(index + 1)}</span>
              <span className="work-title">{work.title[locale]}</span>
              <span className="work-cat">{work.category[locale]}</span>
            </span>
          </button>
        ))}
      </div>

      {active && openIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title[locale]}
          onClick={close}
        >
          <div className="lightbox-top">
            <span>
              {pad(openIndex + 1)} / {pad(works.length)}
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
                key={active.id}
                src={active.image}
                alt={active.imageAlt[locale]}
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

          <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            <h3 className="lightbox-title">{active.title[locale]}</h3>
            <p className="lightbox-line">{active.line[locale]}</p>
            <p className="lightbox-meta">
              {active.category[locale]}
              {active.year ? ` — ${active.year}` : ""}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
