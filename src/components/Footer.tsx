import type { Dictionary } from "@/lib/dictionary";
import type { Locale, Profile, SiteSettings } from "@/lib/types";

export default function Footer({
  locale,
  profile,
  settings,
  dict,
}: {
  locale: Locale;
  profile: Profile;
  settings: SiteSettings;
  dict: Dictionary;
}) {
  const year = new Date().getFullYear();
  const subject =
    locale === "fa" ? "پروژهٔ طراحی جواهرات" : "Jewelry design project";

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <a
          className="footer-cta"
          href={`mailto:${settings.email}?subject=${encodeURIComponent(subject)}`}
        >
          {dict.startProject} <span className="arrow">↗</span>
        </a>

        <nav className="footer-links" aria-label={dict.contact}>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <a href={settings.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={settings.studioUrl} target="_blank" rel="noreferrer">
            {dict.studio}
          </a>
        </nav>

        <div className="footer-base">
          <span>
            © {year} {profile.name[locale]} — {dict.rights}
          </span>
          <span>{dict.designOnly}</span>
        </div>
      </div>
    </footer>
  );
}
