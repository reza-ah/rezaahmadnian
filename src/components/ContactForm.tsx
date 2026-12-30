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
  const [type, setType] = useState(dict.formTypes[0]);
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject =
      locale === "fa"
        ? `پروژهٔ طراحی — ${type}`
        : `Design project — ${type}`;
    const body = [
      `${dict.formName}: ${name}`,
      `${dict.formEmail}: ${from}`,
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
          <span>{dict.formName}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
          />
        </label>
        <label>
          <span>{dict.formEmail}</span>
          <input
            type="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
            autoComplete="email"
            dir="ltr"
          />
        </label>
      </div>
      <label>
        <span>{dict.formType}</span>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {dict.formTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{dict.formMessage}</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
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
