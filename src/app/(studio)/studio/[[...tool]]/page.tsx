import { isSanityConfigured } from "@/lib/sanity";

import StudioClient from "./StudioClient";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main
        style={{
          minHeight: "100svh",
          display: "grid",
          placeItems: "center",
          background: "#0a0908",
          color: "#ece5d8",
          fontFamily: "Tahoma, sans-serif",
          padding: "2rem",
          lineHeight: 2,
        }}
      >
        <div style={{ maxWidth: "36rem" }}>
          <h1 style={{ fontWeight: 400, color: "#c9a86a" }}>
            پنل مدیریت محتوا (Sanity Studio)
          </h1>
          <p>
            هنوز پروژهٔ Sanity وصل نشده است. اول در{" "}
            <a
              href="https://www.sanity.io/manage"
              style={{ color: "#e8d5a8" }}
              target="_blank"
              rel="noreferrer"
            >
              sanity.io/manage
            </a>{" "}
            یک پروژهٔ رایگان بسازید، بعد Project ID را در متغیر محیطی{" "}
            <code dir="ltr">NEXT_PUBLIC_SANITY_PROJECT_ID</code> در Vercel (و
            فایل <code dir="ltr">.env.local</code> برای اجرای محلی) بگذارید و
            دوباره دیپلوی کنید. راهنمای کامل قدم‌به‌قدم در فایل README پروژه
            است.
          </p>
          <p>تا آن موقع، سایت با محتوای پیش‌فرض نمایش داده می‌شود.</p>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
