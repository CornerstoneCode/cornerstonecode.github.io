"use client";

import { useState, type FormEvent } from "react";

type PillarOption = {
  value: string;
  label: string;
};

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function ContactForm({
  email,
  pillars,
}: {
  email: string;
  pillars: readonly PillarOption[];
}) {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = oneLine(String(data.get("name") ?? ""));
    const from = oneLine(String(data.get("email") ?? ""));
    const company = oneLine(String(data.get("company") ?? ""));
    const pillar = oneLine(String(data.get("pillar") ?? ""));
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${from}`,
      `Company: ${company || "(not provided)"}`,
      `Pillar: ${pillar}`,
      "",
      message,
    ].join("\n");

    const href = `mailto:${email}?subject=${encodeURIComponent(
      `CornerstoneCode inquiry — ${pillar}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setStatus(
      `Your email app should open with this message addressed to ${email}. Nothing was sent from this website.`,
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <p id="contact-note" className="text-sm leading-relaxed text-slate">
        Name, email, pillar, and message are required. This form does not submit to a server yet. It
        opens your email app with the message filled in, addressed to{" "}
        <a className="font-semibold text-accent underline underline-offset-2" href={`mailto:${email}`}>
          {email}
        </a>
        .
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" autoComplete="name" required maxLength={120} />
        <Field id="email" label="Email" type="email" autoComplete="email" required maxLength={200} />
      </div>

      <Field
        id="company"
        label="Company"
        autoComplete="organization"
        maxLength={160}
        hint="Optional."
      />

      <div>
        <label htmlFor="pillar" className="text-sm font-semibold text-ink">
          Which pillar
        </label>
        <select
          id="pillar"
          name="pillar"
          required
          defaultValue=""
          className="mt-2 w-full rounded-lg border border-line bg-raised px-3 py-3 text-base text-ink"
        >
          <option value="" disabled>
            Select a pillar
          </option>
          {pillars.map((pillar) => (
            <option key={pillar.value} value={pillar.label}>
              {pillar.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          aria-describedby="message-hint"
          className="mt-2 w-full rounded-lg border border-line bg-raised px-3 py-3 text-base leading-relaxed text-ink"
        />
        <p id="message-hint" className="mt-2 text-sm text-slate">
          A few sentences is enough: what you are trying to do, and what is in the way.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Open email to send
        </button>
        <p role="status" aria-live="polite" className="text-sm leading-relaxed text-slate">
          {status}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  required = false,
  maxLength,
  hint,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
  hint?: string;
}) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? <span className="sr-only"> (required)</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        maxLength={maxLength}
        aria-describedby={hintId}
        className="mt-2 w-full rounded-lg border border-line bg-raised px-3 py-3 text-base text-ink"
      />
      {hint ? (
        <p id={hintId} className="mt-2 text-sm text-slate">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
