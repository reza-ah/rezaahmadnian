"use client";

import { useState, type FormEvent } from "react";

import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/types";

/**
 * Contact form with no backend: submitting composes a mailto: link to
 * the site email with the visitor's details prefilled.
 */
export default function ContactForm({
  locale,
  dict,
  email,
}: {
  locale: Locale;
  dict: Dictionary;
  email: string;
}) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject =
      locale === "fa"
        ? `پروژهٔ طراحی${type ? ` — ${type}` : ""}`
        : `Design project${type ? ` — ${type}` : ""}`;
    const body = [
      `${dict.formName}: ${name}`,
      `${dict.formEmail}: ${from}`,
      ...(phone ? [`${dict.formPhone}: ${phone}`] : []),
      `${dict.formType}: ${type}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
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
          />
        </label>
        <label>
          <span>{dict.formType}</span>
          <select value={type} onChange={(e) => setType(e.target.value)}>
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
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-gold">
          {dict.formSend}
        </button>
        <span className="form-hint">{dict.formHint}</span>
      </div>
    </form>
  );
}
