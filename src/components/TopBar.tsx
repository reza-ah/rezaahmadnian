"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";
import { localeCookie, type Locale, type SiteSettings } from "@/lib/types";

import SocialIcons from "./SocialIcons";

export default function TopBar({
  locale,
  name,
  dict,
  settings,
}: {
  locale: Locale;
  name: string;
  dict: Dictionary;
  settings?: SiteSettings;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [hash, setHash] = useState("");

  // Track #contact so the Contact nav item can show its active state
  // (hash links never change pathname).
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [pathname]);
  const [isMobile, setIsMobile] = useState(false);

  // Track the mobile breakpoint so the closed overlay nav can be made
  // inert (unfocusable) on phones without hiding the desktop nav.
  useEffect(() => {
    const query = window.matchMedia("(max-width: 860px)");
    const update = () => {
      setIsMobile(query.matches);
      if (!query.matches) setMenuOpen(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Remember the language the visitor is reading in; the root URL
  // redirects to it next time.
  useEffect(() => {
    document.cookie = `${localeCookie}=${locale}; path=/; max-age=${
      60 * 60 * 24 * 365
    }; samesite=lax`;
  }, [locale]);

  const navItems = [
    { href: `/${locale}`, label: dict.home, exact: true },
    { href: `/${locale}/works`, label: dict.works, exact: false },
    { href: `/${locale}/journal`, label: dict.journal, exact: false },
    { href: `/${locale}/about`, label: dict.aboutMe, exact: false },
    { href: `/${locale}#contact`, label: dict.contact, exact: false },
  ];

  const isCurrent = (href: string, exact: boolean) => {
    const [path, fragment] = href.split("#");
    if (fragment) return pathname === path && hash === `#${fragment}`;
    if (exact) return pathname === path && hash !== "#contact";
    return pathname.startsWith(path);
  };

  /** Same page in the other language. */
  const otherLocalePath = (target: Locale) =>
    pathname.replace(/^\/(fa|en)(?=\/|$)/, `/${target}`);

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link href={`/${locale}`} className="brand" aria-label={name} onClick={() => setMenuOpen(false)}>
          <Image
            src="/images/logo-mark.png"
            alt=""
            width={34}
            height={34}
            className="brand-mark"
            priority
          />
          {locale === "fa" ? (
            name
          ) : (
            <>
              Reza <em>Ahmadnian</em>
            </>
          )}
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={dict.menu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <nav
          id="main-nav"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label={dict.menu}
          aria-hidden={isMobile && !menuOpen}
          inert={isMobile && !menuOpen}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href, item.exact) ? "page" : undefined}
              onClick={() => {
                setMenuOpen(false);
                setHash(item.href.includes("#") ? "#contact" : "");
              }}
            >
              {item.label}
            </Link>
          ))}
          <span className="nav-sep" aria-hidden="true" />
          <span className="lang-switch" aria-label="Language / زبان">
            <Link
              href={otherLocalePath("fa")}
              hrefLang="fa"
              scroll={true}
              aria-current={locale === "fa"}
              onClick={() => setMenuOpen(false)}
            >
              فارسی
            </Link>
            <span className="sep" aria-hidden="true" />
            <Link
              href={otherLocalePath("en")}
              hrefLang="en"
              scroll={true}
              aria-current={locale === "en"}
              onClick={() => setMenuOpen(false)}
            >
              EN
            </Link>
          </span>
          {settings && (
            <span className="menu-extra">
              <a
                className="menu-email"
                href={`mailto:${settings.email}`}
                onClick={() => setMenuOpen(false)}
              >
                {settings.email}
              </a>
              <SocialIcons locale={locale} settings={settings} dict={dict} />
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
