import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EMAIL_MAX,
  MIN_SUBMIT_MS,
  NAME_MAX,
  NEED_MAX,
  SENT_MESSAGE,
  assessSubmission,
  briefDeliveryConfig,
  sendBrief,
} from "./brief.ts";

const now = 1_700_000_000_000;
const recipient = "mike.gotfryd@icloud.com";
const from = "CornerstoneCode <onboarding@resend.dev>";

function fields(overrides = {}) {
  return {
    name: "Ada Lovelace",
    email: "ada@example.com",
    need: "Connect the billing system.",
    honeypot: "",
    startedAt: String(now - 10_000),
    ...overrides,
  };
}

const brief = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  need: "Connect the billing system.",
};

describe("assessSubmission", () => {
  it("accepts a complete brief after the minimum wait", () => {
    const result = assessSubmission(fields(), now, recipient);
    assert.equal(result.ok, true);
    if (result.ok) assert.deepEqual(result.brief, brief);
  });

  it("rejects an empty name", () => {
    const result = assessSubmission(fields({ name: "  \n " }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.state.status, "error");
      assert.match(result.state.message, /name/i);
    }
  });

  it("rejects a name longer than 120 characters", () => {
    const result = assessSubmission(fields({ name: "a".repeat(NAME_MAX + 1) }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.match(result.state.message, /120/);
  });

  it("rejects an invalid email", () => {
    const result = assessSubmission(fields({ email: "not-an-email" }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.match(result.state.message, /email/i);
  });

  it("rejects an email that contains a newline", () => {
    const result = assessSubmission(fields({ email: "ada@example.com\nBcc: evil@example.com" }), now, recipient);
    assert.equal(result.ok, false);
  });

  it("rejects an email longer than 200 characters", () => {
    const result = assessSubmission(fields({ email: `${"a".repeat(EMAIL_MAX)}@example.com` }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.match(result.state.message, /200/);
  });

  it("rejects an empty need", () => {
    const result = assessSubmission(fields({ need: "   " }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.match(result.state.message, /need/i);
  });

  it("rejects a need longer than 5000 characters", () => {
    const result = assessSubmission(fields({ need: "a".repeat(NEED_MAX + 1) }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.match(result.state.message, /5000/);
  });

  it("collapses newlines in the name and keeps them in the need", () => {
    const result = assessSubmission(fields({ name: "Ada\nLovelace", need: "Line one\n\nLine two" }), now, recipient);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.brief.name, "Ada Lovelace");
      assert.equal(result.brief.need, "Line one\n\nLine two");
    }
  });

  it("pretends a filled honeypot was sent and does not return a mailto", () => {
    const result = assessSubmission(fields({ honeypot: "https://spam.test" }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.state.status, "sent");
      assert.equal(result.state.message, SENT_MESSAGE);
      assert.equal(result.state.mailto, undefined);
    }
  });

  it("ignores a honeypot that is only whitespace", () => {
    const result = assessSubmission(fields({ honeypot: "  " }), now, recipient);
    assert.equal(result.ok, true);
  });

  it("rejects a brief submitted too quickly", () => {
    const result = assessSubmission(fields({ startedAt: String(now - (MIN_SUBMIT_MS - 1)) }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.state.status, "error");
      assert.match(result.state.message, /wait/i);
    }
  });

  it("returns the mailto fallback when the timestamp is missing", () => {
    const result = assessSubmission(fields({ startedAt: "" }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.state.status, "fallback");
      assert.match(result.state.mailto ?? "", /^mailto:mike\.gotfryd@icloud\.com\?/);
    }
  });

  it("rejects a timestamp in the future", () => {
    const result = assessSubmission(fields({ startedAt: String(now + 120_000) }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.state.status, "error");
  });

  it("rejects a timestamp older than 12 hours", () => {
    const result = assessSubmission(fields({ startedAt: String(now - 13 * 60 * 60 * 1000) }), now, recipient);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.state.status, "error");
  });
});

describe("briefDeliveryConfig", () => {
  it("defaults the inbox and the onboarding sender", () => {
    const config = briefDeliveryConfig({}, recipient);
    assert.equal(config.to, recipient);
    assert.equal(config.from, from);
    assert.equal(config.apiKey, undefined);
  });

  it("uses CONTACT_TO and CONTACT_FROM when they are set", () => {
    const config = briefDeliveryConfig(
      {
        CONTACT_TO: " owner@example.com ",
        CONTACT_FROM: " CornerstoneCode <briefs@example.com> ",
        RESEND_API_KEY: " re_live ",
      },
      recipient,
    );
    assert.equal(config.to, "owner@example.com");
    assert.equal(config.from, "CornerstoneCode <briefs@example.com>");
    assert.equal(config.apiKey, " re_live ");
  });
});

describe("sendBrief", () => {
  it("returns a prefilled mailto when the API key is missing", async () => {
    let called = false;
    const state = await sendBrief({
      brief,
      apiKey: "  ",
      to: recipient,
      from,
      fetchImpl: async () => {
        called = true;
        throw new Error("should not send");
      },
    });
    assert.equal(called, false);
    assert.equal(state.status, "fallback");
    assert.equal(state.mailto?.startsWith(`mailto:${recipient}?`), true);
    const decoded = decodeURIComponent(state.mailto ?? "");
    assert.match(decoded, /30-minute call — Ada Lovelace/);
    assert.match(decoded, /ada@example.com/);
    assert.match(decoded, /Connect the billing system/);
  });

  it("encodes characters that would break the mailto query", async () => {
    const state = await sendBrief({
      brief: { ...brief, need: "A & B?" },
      apiKey: undefined,
      to: recipient,
      from,
    });
    assert.equal(state.status, "fallback");
    assert.match(state.mailto ?? "", /A%20%26%20B%3F/);
    assert.match(decodeURIComponent(state.mailto ?? ""), /A & B\?/);
  });

  it("posts to Resend with reply-to set to the visitor", async () => {
    /** @type {{ url: string, init: RequestInit } | undefined} */
    let captured;
    const state = await sendBrief({
      brief,
      apiKey: "re_test",
      to: recipient,
      from,
      fetchImpl: async (url, init) => {
        captured = { url: String(url), init: init ?? {} };
        return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
      },
    });
    assert.equal(state.status, "sent");
    assert.equal(state.message, SENT_MESSAGE);
    assert.equal(captured?.url, "https://api.resend.com/emails");
    assert.equal(captured?.init.method, "POST");
    assert.equal(header(captured?.init.headers, "authorization"), "Bearer re_test");
    const body = JSON.parse(String(captured?.init.body));
    assert.deepEqual(body.to, [recipient]);
    assert.equal(body.reply_to, brief.email);
    assert.equal(body.from, from);
    assert.equal(body.subject, "30-minute call — Ada Lovelace");
    assert.match(body.text, /Connect the billing system/);
  });

  it("falls back when Resend rejects the message", async () => {
    const state = await sendBrief({
      brief,
      apiKey: "re_test",
      to: recipient,
      from,
      fetchImpl: async () => new Response("nope", { status: 403 }),
    });
    assert.equal(state.status, "fallback");
    assert.match(state.message, /could not be sent/i);
    assert.match(state.mailto ?? "", /^mailto:/);
    assert.doesNotMatch(state.message, /nope/);
  });

  it("falls back when the request throws", async () => {
    const state = await sendBrief({
      brief,
      apiKey: "re_test",
      to: recipient,
      from,
      fetchImpl: async () => {
        throw new Error("network down");
      },
    });
    assert.equal(state.status, "fallback");
    assert.doesNotMatch(state.message, /network down/);
  });
});

/**
 * @param {HeadersInit | undefined} headers
 * @param {string} name
 */
function header(headers, name) {
  if (!headers) return undefined;
  if (headers instanceof Headers) return headers.get(name) ?? undefined;
  if (Array.isArray(headers)) {
    const found = headers.find(([key]) => key.toLowerCase() === name);
    return found?.[1];
  }
  const value = headers[name] ?? headers[name.toLowerCase()] ?? headers.Authorization;
  return typeof value === "string" ? value : undefined;
}
