import Image from "next/image";
import Link from "next/link";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, LocalizedString, Profile } from "@/lib/types";

import BidiText from "./BidiText";

export default function Hero({
  locale,
  profile,
  dict,
  image,
}: {
  locale: Locale;
  profile: Profile;
  dict: Dictionary;
  /** Resolved hero image: uploaded hero, else first featured work. */
  image: { src: string; alt: LocalizedString; width?: number; height?: number; blurDataURL?: string };
}) {
  const name = profile.name[locale];
  const heroLine = profile.heroLine[locale].replace(/(\.\.\.|…)\s*$/, "").trim();
  const ratio =
    image.width && image.height ? image.width / image.height : undefined;
  const panelAspect = ratio
    ? ratio >= 1.45
      ? "16 / 10"
      : ratio >= 1.12
        ? "4 / 3"
        : ratio >= 0.9
          ? "1 / 1"
          : "4 / 5"
    : undefined;
  const [first, ...rest] = name.split(" ");

  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-text">
          <p className="hero-role">{profile.role[locale]}</p>
          <h1 className="hero-name" aria-label={name}>
            {first}
            {rest.length > 0 && (
              <>
                {" "}
                <span className="thin">{rest.join(" ")}</span>
              </>
            )}
          </h1>
          <p className="hero-line"><BidiText text={heroLine} /></p>
          <div className="hero-ctas">
            <Link className="btn btn-gold" href={`/${locale}/works`}>
              {dict.viewWorks}
            </Link>
            <Link className="btn btn-ghost" href={`/${locale}#contact`}>
              {dict.startProject}
            </Link>
          </div>
          <div className="hero-meta">
            <div className="hero-tools" dir="ltr" aria-label={dict.designOnly}>
              {profile.tools.map((tool) => (
                <span key={tool}>
                  <bdi dir="ltr">{tool}</bdi>
                </span>
              ))}
            </div>
            <a className="scroll-hint" href="#works">
              {dict.scroll}
              <span className="line" aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure
          className="hero-panel"
          style={{
            aspectRatio: panelAspect,
            ...(image.blurDataURL
              ? { backgroundImage: `url(${image.blurDataURL})` }
              : {}),
          }}
        >
          <Image
            src={image.src}
            alt={image.alt[locale]}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 900px) 92vw, 920px"
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
          />
        </figure>
      </div>
    </section>
  );
}
