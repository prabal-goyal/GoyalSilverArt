import { z } from "zod";

// One schema for the enquiry form, used by the browser (instant errors) and
// by the server action (the check that actually counts).

const MAX_SHORT = 120;
const MAX_LONG = 2000;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(MAX_SHORT),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{10,15}$/, "Enter a valid phone number."),
  email: z.union([z.literal(""), z.email("Enter a valid email, or leave it empty.")]),
  product: z.string().max(MAX_SHORT),
  message: z.string().trim().max(MAX_LONG),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;

/** Plain-text summary, used for the email body and the WhatsApp message. */
export function enquirySummary(values: EnquiryValues): string {
  return [
    `Hi, this is ${values.name}.`,
    values.product && `Product: ${values.product}`,
    values.message && `Requirement: ${values.message}`,
    `Phone: ${values.phone}`,
    values.email && `Email: ${values.email}`,
  ]
    .filter(Boolean)
    .join("\n");
}
