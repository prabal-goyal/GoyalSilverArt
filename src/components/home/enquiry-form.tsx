"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { WhatsappIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { products } from "@/lib/products";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const SEVERAL_PRODUCTS = "Several products / not sure";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  business: z.string().trim(),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{10,15}$/, "Enter a valid phone number."),
  city: z.string().trim(),
  product: z.string(),
  quantity: z.string().trim(),
  message: z.string().trim(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

/** Turns the form into a WhatsApp message; nothing is sent to a server. */
function buildWhatsappMessage(values: EnquiryValues): string {
  const from = [
    `Hi, this is ${values.name}`,
    values.business && ` from ${values.business}`,
    values.city && `, ${values.city}`,
    ".",
  ].join("");
  return [
    from,
    values.product && `Product: ${values.product}`,
    values.quantity && `Quantity: ${values.quantity}`,
    values.message,
    `Phone: ${values.phone}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const selectClass =
  "h-10 w-full appearance-none rounded-lg border border-input bg-card bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2357534e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] bg-size-[16px] bg-position-[right_12px_center] bg-no-repeat pr-9 pl-3 text-base shadow-xs has-[option[value=\"\"]:checked]:text-[#8a847c] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm";

interface EnquiryFormProps {
  /** Preselects a product, e.g. when arriving from /contact?product=lobster-lock. */
  initialProduct?: string;
}

export function EnquiryForm({ initialProduct }: EnquiryFormProps) {
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      business: "",
      phone: "",
      city: "",
      product: initialProduct ?? "",
      quantity: "",
      message: "",
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit((values) => {
          setWhatsappHref(whatsappLink(buildWhatsappMessage(values)));
          trackEvent("generate_lead", { form: "enquiry", product: values.product || "none" });
        })(event);
      }}
      className="flex flex-1 flex-col"
    >
      <h3 className="mb-1.5 text-[28px]">Quick enquiry</h3>
      <p className="mb-5.5 text-[15px] text-muted-foreground">
        Fill this in and we turn it into a WhatsApp message, ready to send.
      </p>

      <div className="grid flex-1 grid-cols-1 gap-3 min-[521px]:grid-cols-2 min-[521px]:grid-rows-[repeat(4,auto)_1fr]">
        <Field error={errors.name?.message}>
          <Input
            placeholder="Your name"
            aria-label="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field>
          <Input
            placeholder="Business name"
            aria-label="Business name"
            autoComplete="organization"
            {...register("business")}
          />
        </Field>
        <Field error={errors.phone?.message}>
          <Input
            type="tel"
            inputMode="tel"
            placeholder="Phone number"
            aria-label="Phone number"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
        <Field>
          <Input
            placeholder="City"
            aria-label="City"
            autoComplete="address-level2"
            {...register("city")}
          />
        </Field>
        <Field full>
          <select
            aria-label="Product"
            className={selectClass}
            {...register("product")}
          >
            <option value="">Choose a product (optional)</option>
            {products.map((product) => (
              <option key={product.id} value={product.title} className="text-foreground">
                {product.title}
              </option>
            ))}
            <option value={SEVERAL_PRODUCTS} className="text-foreground">
              {SEVERAL_PRODUCTS}
            </option>
          </select>
        </Field>
        <Field full>
          <Input
            placeholder="Quantity, e.g. 500 g of 3mm balls"
            aria-label="Quantity in grams or pieces"
            {...register("quantity")}
          />
        </Field>
        <Field full>
          <Textarea
            placeholder="Anything else? Sizes, finish, delivery city..."
            aria-label="Anything else"
            className="min-h-22 flex-1 resize-y"
            {...register("message")}
          />
        </Field>
      </div>

      <Button type="submit" size="lg" className="mt-5 w-full">
        <WhatsappIcon data-icon="inline-start" />
        Prepare WhatsApp message
      </Button>

      {whatsappHref ? (
        <p role="status" className="mt-4 rounded-xl bg-ruby-soft px-4 py-3.5 text-[15px]">
          Your message is ready.{" "}
          <Link
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ruby underline-offset-4 hover:underline"
          >
            Open WhatsApp to send it &rarr;
          </Link>
        </p>
      ) : null}
    </form>
  );
}

function Field({
  full,
  error,
  children,
}: {
  full?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col", full && "min-[521px]:col-span-2")}>
      {children}
      {error ? <p className="mt-1.5 text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
