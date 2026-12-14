"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { assessSubmission, readyBrief, type BriefState } from "@/lib/brief";
import { CONTACT_EMAIL } from "@/lib/site";

const initialState: BriefState = { status: "idle", message: "" };

export function BriefForm({ tone = "bone" }: { tone?: "bone" | "ink" }) {
  const [state, setState] = useState<BriefState>(initialState);
  const [startedAt, setStartedAt] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const onInk = tone === "ink";
  const field = "border border-line bg-paper text-copy outline-offset-2 focus-visible:border-bronze focus-visible:outline-bronze";
  const label = onInk ? "text-bone" : "text-copy";
  const quiet = onInk ? "text-mist" : "text-body";
  const link = onInk ? "text-bone decoration-ash hover:decoration-amber" : "text-copy decoration-line hover:decoration-bronze";
  const liveRole = state.status === "error" || state.status === "fallback" ? "alert" : "status";

  function rememberStart() {
    setStartedAt((current) => (current === "" ? String(Date.now()) : current));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const assessed = assessSubmission(
      {
        name: formData.get("name"),
        email: formData.get("email"),
        need: formData.get("need"),
        honeypot: formData.get("fax_number"),
        startedAt: formData.get("started_at"),
      },
      Date.now(),
      CONTACT_EMAIL,
    );

    if (!assessed.ok) {
      setState(assessed.state);
      return;
    }

    const next = readyBrief(CONTACT_EMAIL, assessed.brief);
    setState(next);
    if (next.mailto) {
      const opener = document.createElement("a");
      opener.href = next.mailto;
      opener.rel = "noopener";
      document.body.appendChild(opener);
      opener.click();
      opener.remove();
    }
  }

  return (
    <form onSubmit={onSubmit} aria-describedby="brief-note" className={`relative space-y-5 ${label}`}>
      <p id="brief-note" className={`text-sm leading-relaxed ${quiet}`}>
        Name, email, and what you need are required. This opens your email app with the brief addressed to{" "}
        <ObfuscatedEmail className={`font-medium underline underline-offset-4 ${link}`} />.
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
        <label htmlFor="need" className={`text-sm font-medium ${label}`}>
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
        <button
          type="submit"
          className="btn-amber inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold"
        >
          Request the call
        </button>
        <p role={liveRole} aria-live={liveRole === "alert" ? "assertive" : "polite"} className={`text-sm leading-relaxed ${quiet}`}>
          {state.message}
          {state.mailto ? (
            <>
              {" "}
              <a className={`font-medium underline underline-offset-4 ${link}`} href={state.mailto}>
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
      <label htmlFor={id} className="text-sm font-medium">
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
