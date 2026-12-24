import { z } from "zod";

// One schema for the enquiry form, used by the browser (instant errors) and
// by the server action (the check that actually counts).

const MAX_SHORT = 120;
const MAX_LONG = 2000;

const MIN_DIGITS_IN_INDIA = 10;
const MIN_DIGITS_WITH_COUNTRY_CODE = 8;
const MAX_DIGITS = 15;

/** Accepts Indian numbers, and foreign ones when they start with + and a country code. */
function isPhoneNumber(value: string): boolean {
  if (!/^\+?[\d\s().-]+$/.test(value)) return false;
  const digitCount = value.replace(/\D/g, "").length;
  const minDigits = value.startsWith("+") ? MIN_DIGITS_WITH_COUNTRY_CODE : MIN_DIGITS_IN_INDIA;
  return digitCount >= minDigits && digitCount <= MAX_DIGITS;
}

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(MAX_SHORT),
  phone: z
    .string()
    .trim()
    .max(MAX_SHORT)
    .refine(isPhoneNumber, "Enter a valid number, with + and country code if outside India."),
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
