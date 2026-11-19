"use server";

import { assessSubmission, briefDeliveryConfig, sendBrief, type BriefState } from "@/lib/brief";
import { CONTACT_EMAIL } from "@/lib/site";

export async function submitBrief(_prev: BriefState, formData: FormData): Promise<BriefState> {
  const delivery = briefDeliveryConfig(
    {
      CONTACT_TO: process.env.CONTACT_TO,
      CONTACT_FROM: process.env.CONTACT_FROM,
      RESEND_API_KEY: process.env.RESEND_API_KEY,
    },
    CONTACT_EMAIL,
  );
  const assessed = assessSubmission(
    {
      name: formData.get("name"),
      email: formData.get("email"),
      need: formData.get("need"),
      honeypot: formData.get("fax_number"),
      startedAt: formData.get("started_at"),
    },
    Date.now(),
    delivery.to,
  );

  if (!assessed.ok) return assessed.state;

  // No shared rate limit. A Vercel function's memory is not shared across
  // instances, so a limit that holds would need a store such as Redis.
  return sendBrief({
    brief: assessed.brief,
    apiKey: delivery.apiKey,
    to: delivery.to,
    from: delivery.from,
  });
}
