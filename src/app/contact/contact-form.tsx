"use client";

import { useActionState } from "react";
import { ChevronDown, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { submitLead, type LeadFormState } from "./actions";

const initialState: LeadFormState = {
  ok: false,
  message: "",
};

function Field({
  label,
  name,
  required,
  placeholder,
  type = "text",
  className,
  inputMode,
  pattern,
  minLength,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
  className?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  pattern?: string;
  minLength?: number;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="block text-xs font-semibold tracking-wide text-[--color-muted]">
        {label} {required ? <span className="text-[--color-accent]">*</span> : null}
      </span>
      <input
        name={name}
        type={type}
        inputMode={inputMode}
        pattern={pattern}
        minLength={minLength}
        required={required}
        placeholder={placeholder}
        className="mt-2 h-11 w-full rounded-2xl bg-[#F8F9FA] px-4 text-sm text-[--color-foreground] ring-1 ring-black/10 placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[--color-accent]"
      />
    </label>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitLead, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="hidden">
        <label>
          Website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Your name"
          name="name"
          required
          placeholder="Full name"
          minLength={2}
        />
        <Field
          label="Phone"
          name="phone"
          required
          placeholder="+91 87801 48784"
          inputMode="tel"
          pattern="^[0-9+ ()-]{10,}$"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Email (optional)"
          name="email"
          type="email"
          placeholder="name@company.com"
        />
        <label className="block">
          <span className="block text-xs font-semibold tracking-wide text-[--color-muted]">
            Product <span className="text-[--color-accent]">*</span>
          </span>
          <div className="relative mt-2">
            <select
              name="product"
              required
              defaultValue=""
              className="h-11 w-full appearance-none rounded-2xl bg-[#F8F9FA] pl-4 pr-10 text-sm text-[--color-foreground] ring-1 ring-black/10 focus:outline-none focus:ring-2 focus:ring-[#FF6200]"
            >
              <option value="" disabled>
                Select a product
              </option>
              <option value="Corrugated Boxes">Corrugated Boxes</option>
              <option value="2 Ply Rolls">2 Ply Rolls</option>
              <option value="4 Colour Offset Printed Cartons">
                4 Colour Offset Printed Cartons
              </option>
              <option value="Other / Not sure">Other / Not sure</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45"
              aria-hidden="true"
            />
          </div>
        </label>
      </div>

      <Field
        label="Quantity / requirement"
        name="quantity"
        required
        placeholder="e.g., 5,000 boxes/month"
        minLength={2}
      />

      <label className="block">
        <span className="block text-xs font-semibold tracking-wide text-[--color-muted]">
          Message <span className="text-[--color-accent]">*</span>
        </span>
        <textarea
          name="message"
          required
          placeholder="Share dimensions, use-case, printing needs, delivery city, and timeline."
          rows={5}
          minLength={10}
          className="mt-2 w-full rounded-2xl bg-[#F8F9FA] px-4 py-3 text-sm text-[--color-foreground] ring-1 ring-black/10 placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[--color-accent]"
        />
      </label>

      {state.message ? (
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm ring-1",
            state.ok
              ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
              : "bg-amber-50 text-amber-800 ring-amber-200",
          )}
          role="status"
        >
          {state.message}
        </div>
      ) : null}

      <div className="pt-1">
        <Button
          type="submit"
          size="lg"
          className="w-full whitespace-nowrap justify-center px-8 shadow-[0_18px_55px_rgba(255,98,0,0.28)] hover:shadow-[0_22px_70px_rgba(255,98,0,0.34)]"
          disabled={pending}
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Query
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

