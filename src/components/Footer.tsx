import type { Dictionary } from "@/lib/dictionary";
import type { Locale, Profile, SiteSettings } from "@/lib/types";

import ContactForm from "./ContactForm";
import SocialIcons from "./SocialIcons";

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
  const whatsappNumber = settings.whatsappUrl
    ? settings.whatsappUrl.replace(/\D/g, "")
    : "";
  const whatsappDisplay = whatsappNumber
    ? `+${whatsappNumber.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, "$1 $2 $3 $4")}`
    : "";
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

        <div className="footer-grid">
          <ContactForm locale={locale} dict={dict} email={settings.email} />

          <nav className="footer-links" aria-label={dict.contact}>
            <p className="contact-intro">{dict.contactIntro}</p>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            {settings.whatsappUrl && (
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-text"
              >
                <span>{dict.whatsapp}:</span>{" "}
                <bdi dir="ltr">{whatsappDisplay}</bdi>
              </a>
            )}
            <SocialIcons locale={locale} settings={settings} dict={dict} />
            {settings.telegramUrl && (
              <a href={settings.telegramUrl} target="_blank" rel="noreferrer">
                {dict.telegram}
              </a>
            )}
          </nav>
        </div>

        <div className="footer-base">
          <span
            className="copyright"
            aria-label={`© ${year} ${profile.name[locale]} — ${dict.rights}`}
          >
            <span className="copyright-chunk" dir="ltr">
              © {year}
            </span>{" "}
            <span className="copyright-chunk">{profile.name[locale]}</span>
            <span aria-hidden="true"> — </span>
            <span className="copyright-chunk">{dict.rights}</span>
          </span>
          <SocialIcons locale={locale} settings={settings} dict={dict} small />
          <span>{dict.designOnly}</span>
        </div>
      </div>
    </footer>
  );
}
