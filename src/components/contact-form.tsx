"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2Icon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().min(10, "Enter a valid phone number."),
  email: z
    .union([z.literal(""), z.email("Enter a valid email address.")])
    .optional(),
  product: z.string().trim().optional(),
  message: z.string().trim().min(10, "Tell us a bit about what you need."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

interface ContactFormProps {
  /** Prefills the product field, e.g. when arriving from a product's "Enquire" link. */
  initialProduct?: string;
}

/**
 * Builds a mailto: link from the form values. There's no email API in v1
 * (see PLAN.md), so "submitting" opens the visitor's own email client with
 * the message pre-filled instead of posting to a server.
 */
function buildMailtoLink(values: ContactFormValues): string {
  const subject = values.product
    ? `Inquiry: ${values.product}`
    : "Inquiry from website";

  const bodyLines = [
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    values.email ? `Email: ${values.email}` : null,
    values.product ? `Product: ${values.product}` : null,
    "",
    values.message,
  ].filter((line): line is string => line !== null);

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  return `mailto:${siteConfig.email}?${params.toString()}`;
}

export function ContactForm({ initialProduct }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      product: initialProduct ?? "",
      message: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    window.location.href = buildMailtoLink(values);
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="grid gap-1.5">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          {...register("name")}
        />
        {errors.name ? (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          {...register("phone")}
        />
        {errors.phone ? (
          <p className="text-sm text-destructive">{errors.phone.message}</p>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="email">Email (optional)</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email ? (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="product">Product (optional)</Label>
        <Input id="product" {...register("product")} />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        ) : null}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        Send Inquiry
      </Button>

      {submitted ? (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2Icon className="size-4 shrink-0" />
          Opening your email app with this message pre-filled — send it from
          there to complete your inquiry.
        </p>
      ) : null}
    </form>
  );
}
