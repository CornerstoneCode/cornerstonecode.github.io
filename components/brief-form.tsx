"use client";

import { useState, type FormEvent } from "react";

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function BriefForm({
  email,
  tone = "bone",
  initialNeed = "",
}: {
  email: string;
  tone?: "bone" | "amber";
  initialNeed?: string;
}) {
  const [status, setStatus] = useState("");
  const field = tone === "amber" ? "border-ink/20 bg-bone text-ink" : "border-stone bg-bone text-ink";
  const quiet = tone === "amber" ? "text-ink" : "text-body";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = oneLine(String(data.get("name") ?? ""));
    const from = oneLine(String(data.get("email") ?? ""));
    const need = String(data.get("need") ?? "").trim();
    const body = [`Name: ${name}`, `Email: ${from}`, "", need].join("\n");
    const href = `mailto:${email}?subject=${encodeURIComponent(`30-minute call — ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus(`Your email app should open with this brief addressed to ${email}. Nothing was sent from this website.`);
  }

  return (
    <form onSubmit={onSubmit} aria-describedby="brief-note" className="space-y-5 text-ink">
      <p id="brief-note" className={`text-sm leading-relaxed ${quiet}`}>
        Name, email, and what you need are required. This form does not submit to a server. It opens your email app, addressed to{" "}
        <a className="font-medium text-ink underline underline-offset-4" href={`mailto:${email}`}>
          {email}
        </a>
        .
      </p>
      <Field id="name" label="Name" autoComplete="name" required maxLength={120} fieldClass={field} />
      <Field id="email" label="Email" type="email" autoComplete="email" required maxLength={200} fieldClass={field} />
      <div>
        <label htmlFor="need" className="text-sm font-medium text-ink">
          What you need
        </label>
        <textarea id="need" name="need" required rows={6} maxLength={5000} defaultValue={initialNeed} className={`mt-2 w-full border px-3 py-3 text-base leading-relaxed ${field}`} />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={`${tone === "amber" ? "btn-ink" : "btn-amber"} inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold`}>
          Request the call
        </button>
        <p role="status" aria-live="polite" className={`text-sm leading-relaxed ${quiet}`}>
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
  fieldClass,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
  fieldClass: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required ? <span className="sr-only"> (required)</span> : null}
      </label>
      <input id={id} name={id} type={type} autoComplete={autoComplete} required={required} maxLength={maxLength} className={`mt-2 w-full border px-3 py-3 text-base ${fieldClass}`} />
    </div>
  );
}
