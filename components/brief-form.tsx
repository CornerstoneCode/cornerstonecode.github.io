"use client";

import { useState, type FormEvent } from "react";

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function BriefForm({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = oneLine(String(data.get("name") ?? ""));
    const from = oneLine(String(data.get("email") ?? ""));
    const need = String(data.get("need") ?? "").trim();
    const body = [`Name: ${name}`, `Email: ${from}`, "", need].join("\n");
    const href = `mailto:${email}?subject=${encodeURIComponent(
      `CornerstoneCode brief — ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus(
      `Your email app should open with this brief addressed to ${email}. Nothing was sent from this website.`,
    );
  }

  return (
    <form onSubmit={onSubmit} aria-describedby="brief-note" className="space-y-5">
      <p id="brief-note" className="text-sm leading-relaxed text-muted">
        Name, email, and what you need are required. This form does not submit to a server. It opens
        your email app, addressed to{" "}
        <a className="text-text underline decoration-line underline-offset-4" href={`mailto:${email}`}>
          {email}
        </a>
        .
      </p>
      <Field id="name" label="Name" autoComplete="name" required maxLength={120} />
      <Field id="email" label="Email" type="email" autoComplete="email" required maxLength={200} />
      <div>
        <label htmlFor="need" className="text-sm font-medium text-text">
          What you need
        </label>
        <textarea
          id="need"
          name="need"
          required
          rows={5}
          maxLength={5000}
          className="mt-2 w-full border border-line bg-surface px-3 py-3 text-base leading-relaxed text-text"
        />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn-accent inline-flex min-h-11 items-center justify-center px-4 text-sm font-medium">
          Start a brief
        </button>
        <p role="status" aria-live="polite" className="text-sm leading-relaxed text-muted">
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
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-text">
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
        className="mt-2 w-full border border-line bg-surface px-3 py-3 text-base text-text"
      />
    </div>
  );
}
