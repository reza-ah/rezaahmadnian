"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, Work } from "@/lib/types";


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
  const [origin, setOrigin] = useState("50% 50%");
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean } | null>(null);
  const resetZoom = useCallback(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setOrigin("50% 50%");
  }, []);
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
    (delta: number) => {
      resetZoom();
      setIndex(
        (current) =>
          (current + delta + work.gallery.length) % work.gallery.length,
      );
    },
    [work.gallery.length, resetZoom],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setLightbox(false); resetZoom(); }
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
  }, [lightbox, step, locale, resetZoom]);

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
          onClick={() => { resetZoom(); setLightbox(true); }}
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
              onClick={() => { setIndex(imageIndex); resetZoom(); }}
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
          onClick={() => { setLightbox(false); resetZoom(); }}
        >
          <div className="lightbox-top">
            <span dir="ltr" className="lightbox-counter">
              {pad(index + 1)} / {pad(work.gallery.length)}
            </span>
            <button
              ref={closeRef}
              type="button"
              className="lightbox-close"
              onClick={() => { setLightbox(false); resetZoom(); }}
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
                role="button"
                tabIndex={0}
                aria-pressed={zoomed}
                aria-label={zoomed ? dict.zoomOut : dict.zoomIn}
                draggable={false}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragRef.current?.moved) return;
                  if (!zoomed) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setOrigin(
                      `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`,
                    );
                    setPan({ x: 0, y: 0 });
                    setZoomed(true);
                  } else {
                    resetZoom();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (zoomed) resetZoom();
                    else setZoomed(true);
                  }
                }}
                onPointerDown={(e) => {
                  if (!zoomed) return;
                  dragRef.current = {
                    x: e.clientX, y: e.clientY,
                    panX: pan.x, panY: pan.y, moved: false,
                  };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const drag = dragRef.current;
                  if (!drag || !zoomed) return;
                  const dx = e.clientX - drag.x;
                  const dy = e.clientY - drag.y;
                  if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
                  setPan({
                    x: Math.max(-320, Math.min(320, drag.panX + dx)),
                    y: Math.max(-320, Math.min(320, drag.panY + dy)),
                  });
                }}
                onPointerUp={() => {
                  // Keep `moved` until the click event has fired.
                  setTimeout(() => { dragRef.current = null; }, 0);
                }}
                src={active.src}
                alt={active.alt[locale]}
                style={{
                  transformOrigin: origin,
                  transform: zoomed
                    ? `translate(${pan.x}px, ${pan.y}px) scale(2.2)`
                    : undefined,
                  ...(active.blurDataURL
                    ? {
                        backgroundImage: `url(${active.blurDataURL})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : {}),
                }}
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
                  onClick={() => { setIndex(imageIndex); resetZoom(); }}
                  aria-label={`${work.title[locale]} — ${imageIndex + 1}`}
                  aria-current={imageIndex === index}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}

        </div>
      )}
    </div>
  );
}
