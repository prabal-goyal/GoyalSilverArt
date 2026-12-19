"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2Icon, TriangleAlertIcon } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";

import { sendEnquiry } from "@/app/actions/send-enquiry";
import { WhatsappIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { type EnquiryValues, enquirySchema, enquirySummary } from "@/lib/enquiry";
import { CATEGORY_META, products } from "@/lib/products";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const SEVERAL_PRODUCTS = "Several products / not sure";

/** Dropdown groups: one per product category, then a catch-all. */
const productGroups = (["components", "chains"] as const).map((category) => ({
  label: CATEGORY_META[category].name,
  titles: products.filter((product) => product.category === category).map((p) => p.title),
}));

type Outcome =
  | { status: "sent"; whatsappHref: string }
  | { status: "failed"; error: string; whatsappHref: string };

interface EnquiryFormProps {
  /** Preselects a product, e.g. when arriving from /contact?product=lobster-lock. */
  initialProduct?: string;
}

/** Emails the enquiry to the business, then offers WhatsApp for a faster reply. */
export function EnquiryForm({ initialProduct }: EnquiryFormProps) {
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [isSending, startSending] = useTransition();
  const [honeypot, setHoneypot] = useState("");
  // Taken once, when the form first renders, for the server's bot check.
  const [startedAt] = useState(() => Date.now());

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      product: initialProduct ?? "",
      message: "",
    },
  });

  function onValid(values: EnquiryValues) {
    const whatsappHref = whatsappLink(enquirySummary(values));
    startSending(async () => {
      const result = await sendEnquiry({ values, honeypot, startedAt });
      if (result.ok) {
        trackEvent("generate_lead", { form: "enquiry", product: values.product || "none" });
        setOutcome({ status: "sent", whatsappHref });
        reset();
      } else {
        setOutcome({ status: "failed", error: result.error, whatsappHref });
      }
    });
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onValid)(event);
      }}
      className="flex flex-1 flex-col"
    >
      <h3 className="mb-1.5 text-[28px]">Quick enquiry</h3>
      <p className="mb-5.5 text-[15px] text-muted-foreground">
        Send us your requirement and we reply with a quote.
      </p>

      {/* Hidden from people and screen readers; bots tend to fill it in. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(event) => {
          setHoneypot(event.target.value);
        }}
        className="absolute -left-[9999px] size-px opacity-0"
      />

      <div className="grid flex-1 grid-cols-1 gap-3 min-[521px]:grid-cols-2 min-[521px]:grid-rows-[repeat(2,auto)_1fr]">
        <Field error={errors.name?.message}>
          <Input
            placeholder="Your name"
            aria-label="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field error={errors.phone?.message}>
          <Input
            type="tel"
            inputMode="tel"
            placeholder="Phone / WhatsApp number"
            aria-label="Phone or WhatsApp number"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
        <Field error={errors.email?.message}>
          <Input
            type="email"
            placeholder="Email (optional)"
            aria-label="Email, optional"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field>
          <Controller
            name="product"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value || null}
                onValueChange={(value) => {
                  field.onChange(value ?? "");
                }}
              >
                <SelectTrigger
                  aria-label="Product"
                  onBlur={field.onBlur}
                  className="w-full rounded-[6px] bg-card pr-3 pl-3 text-base shadow-xs data-[size=default]:h-10 md:text-sm"
                >
                  <SelectValue placeholder="Product (optional)" />
                </SelectTrigger>
                <SelectContent
                  data-lenis-prevent
                  alignItemWithTrigger={false}
                  className="max-h-80 rounded-[8px] p-1 shadow-soft"
                >
                  {productGroups.map((group) => (
                    <SelectGroup key={group.label}>
                      <SelectLabel className="px-2 pt-2 pb-1 text-[11px] font-semibold tracking-[0.12em] uppercase">
                        {group.label}
                      </SelectLabel>
                      {group.titles.map((title) => (
                        <SelectItem key={title} value={title} className="rounded-[5px] px-2 py-2 text-sm">
                          {title}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                  <SelectSeparator />
                  <SelectItem value={SEVERAL_PRODUCTS} className="rounded-[5px] px-2 py-2 text-sm">
                    {SEVERAL_PRODUCTS}
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field full>
          <Textarea
            placeholder="Your requirement: sizes, quantity, city. E.g. 500 g of 3mm balls, delivery to Delhi"
            aria-label="Your requirement"
            className="min-h-22 flex-1 resize-y"
            {...register("message")}
          />
        </Field>
      </div>

      <Button type="submit" size="lg" className="mt-5 w-full" disabled={isSending}>
        {isSending ? "Sending..." : "Send enquiry"}
      </Button>

      {outcome ? (
        <div
          role="status"
          className={cn(
            "mt-4 flex items-start gap-3 rounded-xl px-4 py-3.5 text-[15px]",
            outcome.status === "sent" ? "bg-ruby-soft" : "border border-destructive/30 bg-card"
          )}
        >
          {outcome.status === "sent" ? (
            <CheckCircle2Icon aria-hidden="true" className="mt-0.5 size-5 flex-none text-ruby" />
          ) : (
            <TriangleAlertIcon aria-hidden="true" className="mt-0.5 size-5 flex-none text-destructive" />
          )}
          <p>
            {outcome.status === "sent"
              ? "Thank you, your enquiry has been sent. For a faster reply, "
              : `${outcome.error} Please send it on WhatsApp instead: `}
            <Link
              href={outcome.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-ruby underline-offset-4 hover:underline"
            >
              <WhatsappIcon className="size-4" />
              {outcome.status === "sent" ? "continue on WhatsApp" : "open WhatsApp"}
            </Link>
          </p>
        </div>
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
