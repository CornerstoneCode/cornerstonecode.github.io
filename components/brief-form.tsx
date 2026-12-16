"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import {
  FALLBACK_MESSAGE,
  SENT_MESSAGE,
  assessSubmission,
  briefMailto,
  formSubmitPayload,
  formSubmitSucceeded,
  formSubmitUrl,
  type BriefState,
} from "@/lib/brief";
import { siteConfig } from "@/lib/site-config";
import { CONTACT_EMAIL, CONVERSATION_CTA } from "@/lib/site";

const initialState: BriefState = { status: "idle", message: "" };

export function BriefForm({ tone = "bone" }: { tone?: "bone" | "ink" }) {
  const [state, setState] = useState<BriefState>(initialState);
  const [pending, setPending] = useState(false);
  const [startedAt, setStartedAt] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const onInk = tone === "ink";
  const field = "border border-line bg-paper text-copy outline-offset-2 focus-visible:border-bronze focus-visible:outline-bronze";
  const label = onInk ? "text-bone" : "text-copy";
  const quiet = onInk ? "text-mist" : "text-body";
  const link = onInk ? "text-bone decoration-ash hover:decoration-amber" : "text-copy decoration-line hover:decoration-bronze";
  const isError = state.status === "error" || state.status === "fallback";
  const copy = siteConfig.consultingEnabled
    ? {
        note: "Name, email, and what you need are required. This sends the brief to",
        field: "What you need",
        button: CONVERSATION_CTA,
        mailto: "Email this brief",
      }
    : {
        note: "Name, email, and a message are required. This sends the message to",
        field: "Message",
        button: "Send",
        mailto: "Email this message",
      };

  function rememberStart() {
    setStartedAt((current) => (current === "" ? String(Date.now()) : current));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const formData = new FormData(event.currentTarget);
    const assessed = assessSubmission(
      {
        name: formData.get("name"),
        email: formData.get("email"),
        need: formData.get("need"),
        honeypot: formData.get("_honey"),
        startedAt: formData.get("started_at"),
      },
      Date.now(),
      CONTACT_EMAIL,
    );

    if (!assessed.ok) {
      setState(assessed.state);
      return;
    }

    const brief = assessed.brief;
    setPending(true);
    setState({ status: "idle", message: "Sending." });
    try {
      const response = await fetch(formSubmitUrl(CONTACT_EMAIL), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formSubmitPayload(brief)),
      });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok || !formSubmitSucceeded(data)) {
        setState({
          status: "error",
          message: FALLBACK_MESSAGE,
          mailto: briefMailto(CONTACT_EMAIL, brief),
        });
        return;
      }
      setState({ status: "sent", message: SENT_MESSAGE });
    } catch {
      setState({
        status: "error",
        message: FALLBACK_MESSAGE,
        mailto: briefMailto(CONTACT_EMAIL, brief),
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} aria-describedby="brief-note" aria-busy={pending} className={`relative space-y-5 ${label}`}>
      <p id="brief-note" className={`text-sm leading-relaxed ${quiet}`}>
        {copy.note}{" "}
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
          {copy.field}
          <span className="sr-only"> (required)</span>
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
        <label htmlFor="_honey">Leave this field empty</label>
        <input id="_honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="started_at" value={startedAt} readOnly />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="btn-amber inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold disabled:opacity-60"
        >
          {copy.button}
        </button>
        <div className={`text-sm leading-relaxed ${quiet}`}>
          <p aria-live="polite" aria-atomic="true">
            {isError ? "" : state.message}
          </p>
          <p aria-live="assertive" aria-atomic="true" role={isError ? "alert" : undefined}>
            {isError ? (
              <>
                {state.message}{" "}
                {state.mailto ? (
                  <>
                    <a className={`font-medium underline underline-offset-4 ${link}`} href={state.mailto}>
                      {copy.mailto}
                    </a>
                    .
                  </>
                ) : null}
              </>
            ) : null}
          </p>
        </div>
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
