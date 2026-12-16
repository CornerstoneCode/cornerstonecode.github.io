import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EMAIL_MAX,
  MAILTO_READY_MESSAGE,
  MIN_SUBMIT_MS,
  NAME_MAX,
  NEED_MAX,
  SENT_MESSAGE,
  assessSubmission,
  briefMailto,
  briefSubject,
  formSubmitPayload,
  formSubmitSucceeded,
  formSubmitUrl,
  readyBrief,
} from "./brief.ts";

const now = 1_700_000_000_000;
const recipient = "mike.gotfryd@icloud.com";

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
    if (!result.ok) assert.match(result.state.message, /need|message/i);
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

describe("briefMailto", () => {
  it("addresses the brief to the contact inbox", () => {
    const href = briefMailto(recipient, brief);
    assert.equal(href.startsWith(`mailto:${recipient}?`), true);
    const decoded = decodeURIComponent(href);
    assert.match(decoded, new RegExp(briefSubject("Ada Lovelace").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(decoded, /ada@example.com/);
    assert.match(decoded, /Connect the billing system/);
  });

  it("encodes characters that would break the mailto query", () => {
    const href = briefMailto(recipient, { ...brief, need: "A & B?" });
    assert.match(href, /A%20%26%20B%3F/);
    assert.match(decodeURIComponent(href), /A & B\?/);
  });
});

describe("formSubmit", () => {
  it("posts to the FormSubmit ajax endpoint for the contact inbox", () => {
    assert.equal(formSubmitUrl(recipient), "https://formsubmit.co/ajax/mike.gotfryd@icloud.com");
  });

  it("sends subject, template, captcha, and honeypot fields", () => {
    const payload = formSubmitPayload(brief);
    assert.equal(payload.name, brief.name);
    assert.equal(payload.email, brief.email);
    assert.equal(payload.message, brief.need);
    assert.equal(payload._replyto, brief.email);
    assert.equal(payload._subject, briefSubject(brief.name));
    assert.equal(payload._template, "table");
    assert.equal(payload._captcha, "false");
    assert.equal(payload._honey, "");
    assert.doesNotMatch(payload._subject, /—|–/);
  });

  it("accepts FormSubmit's success flag as a string or a boolean", () => {
    assert.equal(formSubmitSucceeded({ success: "true" }), true);
    assert.equal(formSubmitSucceeded({ success: true }), true);
    assert.equal(formSubmitSucceeded({ success: "false" }), false);
    assert.equal(formSubmitSucceeded({ message: "ok" }), false);
    assert.equal(formSubmitSucceeded(null), false);
  });
});

describe("readyBrief", () => {
  it("returns a prefilled mailto for the visitor to send", () => {
    const state = readyBrief(recipient, brief);
    assert.equal(state.status, "sent");
    assert.equal(state.message, MAILTO_READY_MESSAGE);
    assert.equal(state.mailto, briefMailto(recipient, brief));
    assert.doesNotMatch(state.message, /—|–/);
  });
});
