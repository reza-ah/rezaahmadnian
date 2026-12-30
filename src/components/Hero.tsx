import Image from "next/image";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, Profile } from "@/lib/types";

export default function Hero({
  locale,
  profile,
  dict,
}: {
  locale: Locale;
  profile: Profile;
  dict: Dictionary;
}) {
  const name = profile.name[locale];
  const [first, ...rest] = name.split(" ");

  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={profile.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="wrap hero-content">
        <p className="hero-role">{profile.role[locale]}</p>
        <h1 className="hero-name">
          {first}
          {rest.length > 0 && (
            <>
              {" "}
              <span className="thin">{rest.join(" ")}</span>
            </>
          )}
        </h1>
        <p className="hero-line">{profile.heroLine[locale]}</p>
        <div className="hero-meta">
          <div className="hero-tools" aria-label={dict.designOnly}>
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
    </section>
  );
}
