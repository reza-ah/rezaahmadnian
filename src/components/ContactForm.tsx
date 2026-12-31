"use client";

import { useState, type FormEvent } from "react";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/types";

type FormStatus = "idle" | "sending" | "success" | "error";

/**
 * Contact form: submits to POST /api/contact, which saves the message
 * in Sanity («پیام‌های تماس» in the Studio) and emails a notification.
 * Includes a honeypot field and a time trap against spam bots.
 */
export default function ContactForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
  /** Kept for compatibility with Footer; no longer used (no mailto). */
  email?: string;
}) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [startedAt] = useState(() => Date.now());

  const sending = status === "sending";

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: from,
          phone,
          projectType: type,
          message,
          locale,
          website,
          startedAt,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;
      if (!response.ok || !data?.ok) throw new Error("submit failed");
      setStatus("success");
      setName("");
      setFrom("");
      setPhone("");
      setType("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>
            {dict.formName}{" "}
            <span className="required-mark" aria-label={dict.requiredMark}>
              *
            </span>
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
            placeholder={dict.formNamePlaceholder}
            disabled={sending}
          />
        </label>
        <label>
          <span>
            {dict.formEmail}{" "}
            <span className="required-mark" aria-label={dict.requiredMark}>
              *
            </span>
          </span>
          <input
            type="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
            autoComplete="email"
            dir="ltr"
            placeholder={dict.formEmailPlaceholder}
            disabled={sending}
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span className="field-label">
            {dict.formPhone}{" "}
            <span className="optional-mark">({dict.optional})</span>
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            dir="ltr"
            inputMode="tel"
            className="phone-input"
            placeholder={dict.formPhonePlaceholder}
            disabled={sending}
          />
        </label>
        <label>
          <span>{dict.formType}</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            disabled={sending}
          >
            <option value="">{dict.formTypePlaceholder}</option>
            {dict.formTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>
          {dict.formMessage}{" "}
          <span className="required-mark" aria-label={dict.requiredMark}>
            *
          </span>
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder={dict.formMessagePlaceholder}
          required
          disabled={sending}
        />
      </label>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div className="hp-field" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-gold" disabled={sending}>
          {sending ? dict.formSending : dict.formSend}
        </button>
        <span className="form-hint">{dict.formHint}</span>
      </div>
      {status === "success" && (
        <p className="form-status form-status-success" role="status">
          {dict.formSuccess}
        </p>
      )}
      {status === "error" && (
        <p className="form-status form-status-error" role="alert">
          {dict.formError}
        </p>
      )}
    </form>
  );
}
