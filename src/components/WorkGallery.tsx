"use client";

import Image from "next/image";
import { useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, Work } from "@/lib/types";

/** Detail-page gallery: large view + thumbnails for every view. */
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
  const active = work.gallery[index] ?? work.gallery[0];

  const step = (delta: number) =>
    setIndex(
      (current) =>
        (current + delta + work.gallery.length) % work.gallery.length,
    );

  return (
    <div className="detail-gallery">
      <figure className="detail-main">
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt[locale]}
          fill
          priority={index === 0}
          sizes="(max-width: 980px) 92vw, 900px"
        />
        {work.gallery.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox-nav prev detail-nav"
              onClick={() => step(-1)}
              aria-label={dict.previous}
            >
              <span className="chev">‹</span>
            </button>
            <button
              type="button"
              className="lightbox-nav next detail-nav"
              onClick={() => step(1)}
              aria-label={dict.next}
            >
              <span className="chev">›</span>
            </button>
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
              onClick={() => setIndex(imageIndex)}
              aria-label={`${work.title[locale]} — ${imageIndex + 1}`}
              aria-current={imageIndex === index}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
