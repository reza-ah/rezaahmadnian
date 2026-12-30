import Link from "next/link";

import type { Locale } from "@/lib/types";

export default function TopBar({
  locale,
  name,
}: {
  locale: Locale;
  name: string;
}) {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link href={`/${locale}`} className="brand" aria-label={name}>
          {locale === "fa" ? (
            name
          ) : (
            <>
              Reza <em>Ahmadnian</em>
            </>
          )}
        </Link>
        <nav className="lang-switch" aria-label="Language / زبان">
          <Link href="/fa" hrefLang="fa" aria-current={locale === "fa"}>
            فارسی
          </Link>
          <span className="sep" aria-hidden="true" />
          <Link href="/en" hrefLang="en" aria-current={locale === "en"}>
            EN
          </Link>
        </nav>
      </div>
    </header>
  );
}
