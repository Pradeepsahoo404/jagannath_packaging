"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  phoneInternational = "918780148784",
  message = "Hello! I want a quotation for packaging.",
  className,
}: {
  phoneInternational?: string;
  message?: string;
  className?: string;
}) {
  const href = `https://wa.me/${phoneInternational}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-5 text-sm font-semibold text-black shadow-[0_16px_40px_rgba(16,185,129,0.25)] transition hover:bg-emerald-400",
        className,
      )}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      WhatsApp
    </Link>
  );
}

