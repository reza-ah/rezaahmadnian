import Image from "next/image";
import Link from "next/link";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, LocalizedString, Profile } from "@/lib/types";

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
  image: { src: string; alt: LocalizedString };
}) {
  const name = profile.name[locale];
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
          <p className="hero-line">{profile.heroLine[locale]}</p>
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
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <a className="scroll-hint" href="#works">
              {dict.scroll}
              <span className="line" aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="hero-panel">
          <Image
            src={image.src}
            alt={image.alt[locale]}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 900px) 92vw, 46vw"
          />
        </figure>
      </div>
    </section>
  );
}
