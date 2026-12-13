"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { assessSubmission, briefMailto } from "@/lib/brief";
import { CONTACT_EMAIL } from "@/lib/site";

export function BriefForm({ tone = "bone" }: { tone?: "bone" | "amber" }) {
  const [startedAt, setStartedAt] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState<string | undefined>();
  const [alert, setAlert] = useState(false);
  const field = tone === "amber" ? "border-ink/20 bg-bone text-ink" : "border-stone bg-bone text-ink";
  const quiet = tone === "amber" ? "text-ink" : "text-body";

  function rememberStart() {
    setStartedAt((current) => (current === "" ? String(Date.now()) : current));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const assessed = assessSubmission(
      {
        name: data.get("name"),
        email: data.get("email"),
        need: data.get("need"),
        honeypot: data.get("fax_number"),
        startedAt: data.get("started_at"),
      },
      Date.now(),
      CONTACT_EMAIL,
    );

    if (!assessed.ok) {
      setMessage(assessed.state.message);
      setMailto(assessed.state.mailto);
      setAlert(assessed.state.status === "error");
      return;
    }

    const href = briefMailto(CONTACT_EMAIL, assessed.brief);
    setMailto(href);
    setAlert(false);
    setMessage("Your email app should open with this brief. If it does not, use the link.");
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} aria-describedby="brief-note" className="relative space-y-5 text-ink">
      <p id="brief-note" className={`text-sm leading-relaxed ${quiet}`}>
        Name, email, and what you need are required. This opens an email to{" "}
        <ObfuscatedEmail className="font-medium text-ink underline underline-offset-4" /> with your brief.
      </p>
      <Field
        id="name"
        label="Name"
        autoComplete="name"
        required
        maxLength={120}
        fieldClass={field}
        value={name}
        onFocus={rememberStart}
        onChange={(event) => {
          rememberStart();
          setName(event.target.value);
        }}
      />
      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
        maxLength={200}
        fieldClass={field}
        value={email}
        onFocus={rememberStart}
        onChange={(event) => {
          rememberStart();
          setEmail(event.target.value);
        }}
      />
      <div>
        <label htmlFor="need" className="text-sm font-medium text-ink">
          What you need
        </label>
        <textarea
          id="need"
          name="need"
          required
          rows={5}
          maxLength={5000}
          value={need}
          onFocus={rememberStart}
          onChange={(event) => {
            rememberStart();
            setNeed(event.target.value);
          }}
          className={`mt-2 w-full border px-3 py-3 text-base leading-relaxed ${field}`}
        />
      </div>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="fax_number">Fax</label>
        <input id="fax_number" name="fax_number" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="started_at" value={startedAt} readOnly />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={`${tone === "amber" ? "btn-ink" : "btn-amber"} inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold`}>
          Request the call
        </button>
        <p role={alert ? "alert" : "status"} aria-live={alert ? "assertive" : "polite"} className={`text-sm leading-relaxed ${quiet}`}>
          {message}
          {mailto ? (
            <>
              {" "}
              <a className="font-medium text-ink underline underline-offset-4" href={mailto}>
                Email this brief
              </a>
              .
            </>
          ) : null}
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
  value,
  onChange,
  onFocus,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
  fieldClass: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onFocus: () => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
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
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        className={`mt-2 w-full border px-3 py-3 text-base ${fieldClass}`}
      />
    </div>
  );
}
