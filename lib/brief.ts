export const NAME_MAX = 120;
export const EMAIL_MAX = 200;
export const NEED_MAX = 5000;
export const MIN_SUBMIT_MS = 3_000;
export const MAX_SUBMIT_AGE_MS = 12 * 60 * 60 * 1000;

export const SENT_MESSAGE = "Sent. You will get a reply by email.";
export const FALLBACK_MESSAGE = "This could not be sent from the site.";

const DEFAULT_FROM = "CornerstoneCode <onboarding@resend.dev>";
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

type SendFetch = (input: Parameters<typeof fetch>[0], init?: RequestInit) => Promise<Response>;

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
  return `30-minute call: ${name}`;
}

export function briefMailto(recipient: string, brief: Brief): string {
  const subject = briefSubject(brief.name);
  const body = [`Name: ${brief.name}`, `Email: ${brief.email}`, "", brief.need].join("\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
  if (!need) return invalid("Describe what you need.");
  if (need.length > NEED_MAX) return invalid(`Keep what you need to ${NEED_MAX} characters or fewer.`);

  const brief = { name, email, need };
  const startedAt = readStartedAt(fields.startedAt);
  if (startedAt === null) return { ok: false, state: { status: "fallback", message: FALLBACK_MESSAGE, mailto: briefMailto(recipient, brief) } };
  if (startedAt > now + FUTURE_SKEW_MS || now - startedAt > MAX_SUBMIT_AGE_MS) {
    return blocked("Refresh the page and send the brief again.", recipient, brief);
  }
  if (now - startedAt < MIN_SUBMIT_MS) return blocked("Wait a few seconds and send the brief again.", recipient, brief);

  return { ok: true, brief };
}

export function briefDeliveryConfig(
  env: { CONTACT_TO?: string; CONTACT_FROM?: string; RESEND_API_KEY?: string },
  fallbackTo: string,
): { to: string; from: string; apiKey: string | undefined } {
  return {
    to: env.CONTACT_TO?.trim() || fallbackTo,
    from: env.CONTACT_FROM?.trim() || DEFAULT_FROM,
    apiKey: env.RESEND_API_KEY,
  };
}

function fallback(to: string, brief: Brief): BriefState {
  return { status: "fallback", message: FALLBACK_MESSAGE, mailto: briefMailto(to, brief) };
}

export async function sendBrief(options: {
  brief: Brief;
  apiKey: string | undefined;
  to: string;
  from: string;
  fetchImpl?: SendFetch;
}): Promise<BriefState> {
  const apiKey = options.apiKey?.trim();
  if (!apiKey) return fallback(options.to, options.brief);

  try {
    const response = await (options.fetchImpl ?? fetch)("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: options.from,
        to: [options.to],
        reply_to: options.brief.email,
        subject: briefSubject(options.brief.name),
        text: [`Name: ${options.brief.name}`, `Email: ${options.brief.email}`, "", options.brief.need].join("\n"),
      }),
      cache: "no-store",
    });
    if (!response.ok) return fallback(options.to, options.brief);
    return { status: "sent", message: SENT_MESSAGE };
  } catch {
    return fallback(options.to, options.brief);
  }
}
