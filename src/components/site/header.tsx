"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Factory, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[--color-background]/70 backdrop-blur">
      <div className="hidden border-b border-white/8 md:block">
        <Container className="flex items-center justify-between py-2 text-xs text-[--color-muted]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{site.contact.phone}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{site.contact.email}</span>
            </span>
          </div>
          <span>Silvassa, India • Packaging Manufacturer</span>
        </Container>
      </div>

      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
            <Factory className="h-5 w-5 text-[--color-accent]" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">
              Jagannath Packaging
            </span>
            <span className="block text-[11px] text-[--color-muted]">
              Industries
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm text-[--color-muted] hover:text-[--color-foreground] hover:bg-white/5",
                  active && "text-[--color-foreground] bg-white/5 ring-1 ring-white/10",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/contact" size="sm" className="hidden sm:inline-flex">
            Get a Quote
          </Button>
          <Button
            href="/contact"
            size="sm"
            variant="secondary"
            className="sm:hidden"
          >
            Contact
          </Button>
        </div>
      </Container>
    </header>
  );
}

