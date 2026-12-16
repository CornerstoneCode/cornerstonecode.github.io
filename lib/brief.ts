import { siteConfig } from "./site-config.ts";

export const NAME_MAX = 120;
export const EMAIL_MAX = 200;
export const NEED_MAX = 5000;
export const MIN_SUBMIT_MS = 3_000;
export const MAX_SUBMIT_AGE_MS = 12 * 60 * 60 * 1000;

export const SENT_MESSAGE = "Sent. You will get a reply by email.";
export const FALLBACK_MESSAGE = "This could not be sent from the site.";
export const MAILTO_READY_MESSAGE = siteConfig.consultingEnabled
  ? "Your email app should open with this brief. If it does not, send it from the link."
  : "Your email app should open with this message. If it does not, send it from the link.";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FUTURE_SKEW_MS = 60_000;

export type Brief = {
  name: string;
  email: string;
  need: string;
};

export type BriefState = {
  status: "idle" | "sent" | "error" | "fallback";
  message: string;
  mailto?: string;
};

export type Assessed = { ok: true; brief: Brief } | { ok: false; state: BriefState };

function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readStartedAt(value: unknown): number | null {
  const text = asText(value).trim();
  if (!/^\d+$/.test(text)) return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

export function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function invalid(message: string): Assessed {
  return { ok: false, state: { status: "error", message } };
}

export function briefSubject(name: string): string {
  const prefix = siteConfig.consultingEnabled ? "Start a conversation" : "Contact";
  return `${prefix}: ${name}`;
}

/** FormSubmit AJAX endpoint. A normal form post uses the address without /ajax/. */
export function formSubmitUrl(recipient: string): string {
  return `https://formsubmit.co/ajax/${recipient}`;
}

/**
 * Fields FormSubmit documents for an AJAX post.
 * reCAPTCHA sends people off the page, so AJAX on a static export turns it off.
 * An empty _honey value is ignored; a filled one is discarded by FormSubmit.
 */
export function formSubmitPayload(brief: Brief): Record<string, string> {
  return {
    name: brief.name,
    email: brief.email,
    message: brief.need,
    _replyto: brief.email,
    _subject: briefSubject(brief.name),
    _template: "table",
    _captcha: "false",
    _honey: "",
  };
}

export function formSubmitSucceeded(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const success = (body as { success?: unknown }).success;
  return success === true || success === "true";
}

export function briefMailto(recipient: string, brief: Brief): string {
  const subject = briefSubject(brief.name);
  const body = [`Name: ${brief.name}`, `Email: ${brief.email}`, "", brief.need].join("\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function readyBrief(recipient: string, brief: Brief): BriefState {
  return {
    status: "sent",
    message: MAILTO_READY_MESSAGE,
    mailto: briefMailto(recipient, brief),
  };
}

function blocked(message: string, recipient: string, brief: Brief): Assessed {
  return { ok: false, state: { status: "error", message, mailto: briefMailto(recipient, brief) } };
}

export function assessSubmission(
  fields: {
    name: unknown;
    email: unknown;
    need: unknown;
    honeypot: unknown;
    startedAt: unknown;
  },
  now: number,
  recipient: string,
): Assessed {
  if (asText(fields.honeypot).trim()) {
    return { ok: false, state: { status: "sent", message: SENT_MESSAGE } };
  }

  const name = oneLine(asText(fields.name));
  const email = oneLine(asText(fields.email));
  const need = asText(fields.need).trim();

  if (!name) return invalid("Enter your name.");
  if (name.length > NAME_MAX) return invalid(`Name must be ${NAME_MAX} characters or fewer.`);
  if (!EMAIL_PATTERN.test(email)) return invalid("Enter a valid email address.");
  if (email.length > EMAIL_MAX) return invalid(`Email must be ${EMAIL_MAX} characters or fewer.`);
  if (!need) return invalid(siteConfig.consultingEnabled ? "Describe what you need." : "Enter a message.");
  if (need.length > NEED_MAX) {
    return invalid(
      siteConfig.consultingEnabled
        ? `Keep what you need to ${NEED_MAX} characters or fewer.`
        : `Keep the message to ${NEED_MAX} characters or fewer.`,
    );
  }

  const brief = { name, email, need };
  const startedAt = readStartedAt(fields.startedAt);
  if (startedAt === null) return { ok: false, state: { status: "fallback", message: FALLBACK_MESSAGE, mailto: briefMailto(recipient, brief) } };
  if (startedAt > now + FUTURE_SKEW_MS || now - startedAt > MAX_SUBMIT_AGE_MS) {
    return blocked(
      siteConfig.consultingEnabled ? "Refresh the page and send the brief again." : "Refresh the page and send the message again.",
      recipient,
      brief,
    );
  }
  if (now - startedAt < MIN_SUBMIT_MS) {
    return blocked(
      siteConfig.consultingEnabled ? "Wait a few seconds and send the brief again." : "Wait a few seconds and send the message again.",
      recipient,
      brief,
    );
  }

  return { ok: true, brief };
}

