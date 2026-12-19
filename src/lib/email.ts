import "server-only";

import nodemailer from "nodemailer";

import { type EnquiryValues, enquirySummary } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site-config";

export class EmailNotConfiguredError extends Error {
  constructor() {
    super("SMTP_PASSWORD is not set, so enquiry emails can't be sent.");
  }
}

/** Removes line breaks so user input can't add extra email headers. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/**
 * Emails one enquiry to the business inbox through the info@ mailbox
 * (GoDaddy SMTP). Plain text only, so user input is never rendered as HTML.
 */
export async function sendEnquiryEmail(values: EnquiryValues): Promise<void> {
  const password = process.env.SMTP_PASSWORD;
  if (!password) throw new EmailNotConfiguredError();

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtpout.secureserver.net",
    port,
    secure: port === 465,
    auth: { user: siteConfig.email, pass: password },
  });

  const product = values.product ? oneLine(values.product) : "General enquiry";
  await transport.sendMail({
    from: `"${siteConfig.name} website" <${siteConfig.email}>`,
    to: siteConfig.enquiryInbox,
    replyTo: values.email || undefined,
    subject: `New enquiry: ${product}, from ${oneLine(values.name)}`,
    text: [
      enquirySummary(values),
      "",
      `WhatsApp / call: ${values.phone}`,
      "Sent from the enquiry form on www.goyalsilverart.in",
    ].join("\n"),
  });
}
