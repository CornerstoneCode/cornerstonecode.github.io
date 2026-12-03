"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { submitBrief } from "@/app/contact/actions";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import type { BriefState } from "@/lib/brief";

const initialState: BriefState = { status: "idle", message: "" };

export function BriefForm({ tone = "bone" }: { tone?: "bone" | "amber" }) {
  const [state, formAction, pending] = useActionState(submitBrief, initialState);
  const [startedAt, setStartedAt] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const field = tone === "amber" ? "border-ink/20 bg-bone text-ink" : "border-stone bg-bone text-ink";
  const quiet = tone === "amber" ? "text-ink" : "text-body";
  const liveRole = !pending && (state.status === "error" || state.status === "fallback") ? "alert" : "status";

  function rememberStart() {
    setStartedAt((current) => (current === "" ? String(Date.now()) : current));
  }

  return (
    <form action={formAction} aria-describedby="brief-note" aria-busy={pending} className="relative space-y-5 text-ink">
      <p id="brief-note" className={`text-sm leading-relaxed ${quiet}`}>
        Name, email, and what you need are required. This sends the brief by email to <ObfuscatedEmail className="font-medium text-ink underline underline-offset-4" />.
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
        <button
          type="submit"
          disabled={pending}
          className={`${tone === "amber" ? "btn-ink" : "btn-amber"} inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold disabled:opacity-60`}
        >
          Request the call
        </button>
        <p role={liveRole} aria-live={liveRole === "alert" ? "assertive" : "polite"} className={`text-sm leading-relaxed ${quiet}`}>
          {pending ? "Sending…" : state.message}
          {!pending && state.mailto ? (
            <>
              {" "}
              <a className="font-medium text-ink underline underline-offset-4" href={state.mailto}>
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
