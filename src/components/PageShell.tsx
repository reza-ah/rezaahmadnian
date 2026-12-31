import type { ReactNode } from "react";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale, SiteContent } from "@/lib/types";

import Footer from "./Footer";
import TopBar from "./TopBar";

/** Shared chrome for every page: top bar + content + footer/contact. */
export default function PageShell({
  locale,
  dict,
  content,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  content: SiteContent;
  children: ReactNode;
}) {
  return (
    <>
      <TopBar locale={locale} name={content.profile.name[locale]} dict={dict} settings={content.settings} />
      <main>{children}</main>
      <Footer
        locale={locale}
        profile={content.profile}
        settings={content.settings}
        dict={dict}
      />
    </>
  );
}
