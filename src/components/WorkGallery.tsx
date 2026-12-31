"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, Work } from "@/lib/types";

import BidiText from "./BidiText";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Detail-page gallery: large contained view (whole piece, never
 * clipped) + thumbnails. Clicking the main image opens the lightbox
 * for full-screen viewing of every view.
 */
export default function WorkGallery({
  locale,
  dict,
  work,
}: {
  locale: Locale;
  dict: Dictionary;
  work: Work;
}) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const active = work.gallery[index] ?? work.gallery[0];
  const ratio =
    active?.width && active?.height ? active.width / active.height : 1;
  const mainAspect =
    ratio >= 1.45
      ? "16 / 10"
      : ratio >= 1.12
        ? "4 / 3"
        : ratio >= 0.9
          ? "1 / 1"
          : ratio >= 0.72
            ? "4 / 5"
            : "2 / 3";

  // Prev/next work navigation always lands at the top of the piece.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [work.slug]);

  const step = useCallback(
    (delta: number) =>
      setIndex(
        (current) =>
          (current + delta + work.gallery.length) % work.gallery.length,
      ),
    [work.gallery.length],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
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
  }, [lightbox, step, locale]);

  return (
    <div className="detail-gallery">
      <figure
        className="detail-main"
        style={{
          aspectRatio: mainAspect,
          ...(active?.blurDataURL
            ? { backgroundImage: `url(${active.blurDataURL})` }
            : {}),
        }}
      >
        <button
          type="button"
          className="detail-main-button"
          onClick={() => setLightbox(true)}
          aria-label={`${dict.viewWork}: ${work.title[locale]}`}
        >
          <Image
            key={active.src}
            src={active.src}
            alt={active.alt[locale]}
            fill
            priority={index === 0}
            sizes="(max-width: 980px) 92vw, 760px"
            placeholder={active.blurDataURL ? "blur" : "empty"}
            blurDataURL={active.blurDataURL}
          />
        </button>
        <span className="zoom-hint" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6" />
          </svg>
        </span>
        {work.gallery.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox-nav prev detail-nav"
              onClick={() => step(-1)}
              aria-label={dict.previous}
            >
              <span className="chev">{locale === "fa" ? "›" : "‹"}</span>
            </button>
            <button
              type="button"
              className="lightbox-nav next detail-nav"
              onClick={() => step(1)}
              aria-label={dict.next}
            >
              <span className="chev">{locale === "fa" ? "‹" : "›"}</span>
            </button>
            <span className="detail-counter" dir="ltr">
              {pad(index + 1)} / {pad(work.gallery.length)}
            </span>
          </>
        )}
      </figure>
      {work.gallery.length > 1 && (
        <div className="detail-thumbs">
          {work.gallery.map((image, imageIndex) => (
            <button
              key={image.src}
              type="button"
              className={imageIndex === index ? "is-active" : ""}
              onClick={() => { setIndex(imageIndex); setZoomed(false); }}
              aria-label={`${work.title[locale]} — ${imageIndex + 1}`}
              aria-current={imageIndex === index}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="96px"
                placeholder={image.blurDataURL ? "blur" : "empty"}
                blurDataURL={image.blurDataURL}
              />
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={work.title[locale]}
          onClick={() => setLightbox(false)}
        >
          <div className="lightbox-top">
            <span dir="ltr" className="lightbox-counter">
              {pad(index + 1)} / {pad(work.gallery.length)}
            </span>
            <button
              ref={closeRef}
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(false)}
            >
              {dict.close} ✕
            </button>
          </div>

          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            {work.gallery.length > 1 && (
              <button
                type="button"
                className="lightbox-nav prev"
                onClick={() => step(-1)}
                aria-label={dict.previous}
              >
                <span className="chev">{locale === "fa" ? "›" : "‹"}</span>
              </button>
            )}

            <figure className="lightbox-figure">
              <span dir="ltr" className="lightbox-counter lightbox-counter--inside">
                {pad(index + 1)} / {pad(work.gallery.length)}
              </span>
              <span className="zoom-hint zoom-hint--lightbox" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6" />
                </svg>
                {dict.zoom}
              </span>
              {/* Plain img: full frame at natural aspect in the lightbox. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={active.src}
                className={zoomed ? "is-zoomed" : ""}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed((z) => !z);
                }}
                src={active.src}
                alt={active.alt[locale]}
                style={
                  active.blurDataURL
                    ? {
                        backgroundImage: `url(${active.blurDataURL})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              />
            </figure>

            {work.gallery.length > 1 && (
              <button
                type="button"
                className="lightbox-nav next"
                onClick={() => step(1)}
                aria-label={dict.next}
              >
                <span className="chev">{locale === "fa" ? "‹" : "›"}</span>
              </button>
            )}
          </div>

          {work.gallery.length > 1 && (
            <div
              className="lightbox-thumbs"
              onClick={(e) => e.stopPropagation()}
            >
              {work.gallery.map((image, imageIndex) => (
                <button
                  key={image.src}
                  type="button"
                  className={imageIndex === index ? "is-active" : ""}
                  onClick={() => { setIndex(imageIndex); setZoomed(false); }}
                  aria-label={`${work.title[locale]} — ${imageIndex + 1}`}
                  aria-current={imageIndex === index}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}

          <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            <h3 className="lightbox-title"><BidiText text={work.title[locale]} /></h3>
            {work.line[locale] && (
              <p className="lightbox-line"><BidiText text={work.line[locale]} /></p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
