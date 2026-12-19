"use server";

import { EmailNotConfiguredError, sendEnquiryEmail } from "@/lib/email";
import { enquirySchema } from "@/lib/enquiry";

// Bots fill in every field and submit instantly; people take a few seconds.
const MIN_FILL_TIME_MS = 3000;

export type SendEnquiryResult = { ok: true } | { ok: false; error: string };

interface SendEnquiryInput {
  values: unknown;
  /** Hidden field people never see; anything in it means a bot. */
  honeypot: string;
  /** Date.now() when the form was first shown. */
  startedAt: number;
}

export async function sendEnquiry(input: SendEnquiryInput): Promise<SendEnquiryResult> {
  // Pretend success to bots, so they get no signal to adapt to.
  if (input.honeypot !== "" || Date.now() - input.startedAt < MIN_FILL_TIME_MS) {
    return { ok: true };
  }

  const parsed = enquirySchema.safeParse(input.values);
  if (!parsed.success) {
    return { ok: false, error: "Some details look wrong. Please check the form and try again." };
  }

  try {
    await sendEnquiryEmail(parsed.data);
    return { ok: true };
  } catch (error) {
    console.error("Enquiry email failed:", error);
    if (error instanceof EmailNotConfiguredError) {
      return { ok: false, error: "Email enquiries aren't switched on yet." };
    }
    return { ok: false, error: "We couldn't send your enquiry just now." };
  }
}
