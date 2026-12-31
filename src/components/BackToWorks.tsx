"use client";

import Link from "next/link";

import type { Locale } from "@/lib/types";

/** Back link that flags the works list to restore its scroll spot. */
export default function BackToWorks({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  return (
    <Link
      className="back-link"
      href={`/${locale}/works`}
      onClick={() => {
        try {
          sessionStorage.setItem("reza-works-restore", locale);
        } catch {}
      }}
    >
      <span aria-hidden="true">{locale === "fa" ? "→" : "←"}</span> {label}
    </Link>
  );
}
