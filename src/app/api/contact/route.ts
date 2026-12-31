import { createClient } from "@sanity/client";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Contact form backend.
 *
 * POST /api/contact
 *   1. Validates the submission and runs anti-spam checks
 *      (honeypot field, time trap, basic per-IP rate limit).
 *   2. Saves the message as a `contactMessage` document in Sanity,
 *      visible in the Studio under «پیام‌های تماس».
 *   3. Emails a notification via Resend (reply-to = the visitor),
 *      when RESEND_API_KEY is configured.
 *
 * Server-only environment variables (never exposed to the browser):
 *   SANITY_API_WRITE_TOKEN  Sanity API token with Editor permission
 *                           (falls back to SANITY_API_TOKEN)
 *   RESEND_API_KEY          Resend API key (optional; without it the
 *                           message is still saved, email is skipped)
 *   CONTACT_NOTIFY_EMAIL    Where notifications go
 *                           (default reza.ahmadnian@gmail.com)
 *   CONTACT_FROM_EMAIL      Sender address
 *                           (default onboarding@resend.dev)
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The only project types the contact form offers (FA + EN labels). */
const PROJECT_TYPES = new Set([
  "طراحی",
  "مدل‌سازی",
  "مشاوره",
  "Design",
  "3D Modeling",
  "Consultation",
]);

/** Basic in-memory rate limit: max 5 submissions per IP per 15 minutes. */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  locale: "fa" | "en";
}

async function saveToSanity(payload: ContactPayload): Promise<boolean> {
  const token =
    process.env.SANITY_API_WRITE_TOKEN?.trim() ||
    process.env.SANITY_API_TOKEN?.trim() ||
    "";
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";
  const dataset =
    process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
  if (!token || !projectId) return false;

  const client = createClient({
    projectId,
    dataset,
    apiVersion: "2026-01-01",
    token,
    useCdn: false,
  });
  await client.create({
    _type: "contactMessage",
    name: payload.name,
    email: payload.email,
    phone: payload.phone || undefined,
    projectType: payload.projectType || undefined,
    message: payload.message,
    locale: payload.locale,
    status: "new",
    createdAt: new Date().toISOString(),
  });
  return true;
}

async function sendNotification(
  payload: ContactPayload,
): Promise<"sent" | "skipped" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  if (!apiKey) return "skipped";

  const to =
    process.env.CONTACT_NOTIFY_EMAIL?.trim() || "reza.ahmadnian@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  const subject = `پیام جدید از سایت — ${payload.name}${
    payload.projectType ? ` (${payload.projectType})` : ""
  }`;
  const lines = [
    `نام: ${payload.name}`,
    `ایمیل: ${payload.email}`,
    ...(payload.phone ? [`تلفن: ${payload.phone}`] : []),
    ...(payload.projectType ? [`نوع پروژه: ${payload.projectType}`] : []),
    `زبان سایت: ${payload.locale === "fa" ? "فارسی" : "English"}`,
    "",
    payload.message,
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject,
        text: lines.join("\n"),
        html: `<div dir="auto" style="font-family:sans-serif;line-height:1.8">${lines
          .map((line) => escapeHtml(line) || "&nbsp;")
          .join("<br>")}</div>`,
      }),
    });
    if (!response.ok) {
      console.error(
        "Resend notification failed:",
        response.status,
        await response.text().catch(() => ""),
      );
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("Resend notification failed:", error);
    return "failed";
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid-json" },
      { status: 400 },
    );
  }

  // Anti-spam: honeypot field filled or form submitted implausibly fast.
  // Pretend success so bots get no signal, but save nothing.
  const honeypot = clean(body.website, 200);
  const startedAt =
    typeof body.startedAt === "number" ? body.startedAt : 0;
  if (honeypot || (startedAt > 0 && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const payload: ContactPayload = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 30),
    projectType: clean(body.projectType, 100),
    message: clean(body.message, 5000),
    locale: body.locale === "en" ? "en" : "fa",
  };

  if (
    payload.name.length < 2 ||
    !EMAIL_RE.test(payload.email) ||
    payload.message.length < 5 ||
    (payload.projectType !== "" && !PROJECT_TYPES.has(payload.projectType))
  ) {
    return NextResponse.json(
      { ok: false, error: "validation" },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate-limited" },
      { status: 429 },
    );
  }

  let saved = false;
  try {
    saved = await saveToSanity(payload);
  } catch (error) {
    console.error("Saving contact message to Sanity failed:", error);
  }
  if (!saved) {
    return NextResponse.json(
      { ok: false, error: "not-configured" },
      { status: 503 },
    );
  }

  const email = await sendNotification(payload);
  return NextResponse.json({
    ok: true,
    emailSent: email === "sent",
    ...(email === "skipped" ? { emailSkipped: true } : {}),
  });
}
