export const LEAD_TITLE = "Fractional CTO and Architecture Review | Birmingham, AL & Remote | CornerstoneCode";

export const LEAD_META_DESCRIPTION =
  "Fractional CTO, architecture reviews, roadmaps, and a governed way for your team to work with AI coding agents. Book an architecture review.";

export const LEAD_H1 = "The agents write the code. Someone senior decides.";

export const LEAD_SUB =
  "Fractional CTO, architecture reviews, roadmaps, and a governed way for your team to work with AI coding agents.";

export const LEAD_CTA = "Book an architecture review";

export const LEAD_KICKER = "04 / Lead · Technical leadership";

export const LEAD_DEFINITION = LEAD_SUB;

export const LEAD_LLMS =
  "Fractional CTO, architecture reviews, technical roadmaps, and a governed way for a team to work with AI coding agents: a written spec, a review, and a person accountable for what merges.";

export const LEAD_VISUAL_TEXT =
  "A spec, specs/partner-portal-auth.md, beside pull request 214, Partner SSO through the existing IdP, written by a coding agent from that spec, three files, plus 38 minus 11. The spec goal is partner sign-in with company SSO, no shared passwords, and no new user table. Decision ADR-014 is OIDC through the existing identity provider. Rejected options are custom auth and magic links. Three of four acceptance checks are done: a partner admin can remove a user, the session ends within 5 minutes of removal, and every sign-in is written to the audit log. Load test at 3x current partners is still open. Out of scope: billing and partner self-signup. The pull request adds verifyPartner, removes a password column, and tests the five-minute rule. It is stamped Approved by tech lead, ADR-014.";

export const leadDiff = [
  { kind: "file", text: "auth/oidc.ts" },
  { kind: "add", text: "export async function verifyPartner(token: string) {" },
  { kind: "add", text: "  const claims = await idp.verify(token, { audience: PORTAL });" },
  { kind: "add", text: '  if (!claims.org) throw new AuthError("no_org");' },
  { kind: "add", text: '  await audit.write("signin", { org: claims.org, sub: claims.sub });' },
  { kind: "add", text: '  return session.issue(claims, { ttl: "5m" });' },
  { kind: "add", text: "}" },
  { kind: "file", text: "users/table.ts" },
  { kind: "del", text: 'export const partnerUsers = table("partner_users", {' },
  { kind: "del", text: "  password_hash: text()," },
  { kind: "file", text: "test/offboarding.spec.ts" },
  { kind: "add", text: 'it("ends the session within 5 minutes of removal", async () => {' },
  { kind: "add", text: "  await admin.removeUser(partner, alice);" },
  { kind: "add", text: '  await clock.advance("5m");' },
  { kind: "add", text: "  expect(await session.valid(alice)).toBe(false);" },
  { kind: "add", text: "});" },
] as const;
