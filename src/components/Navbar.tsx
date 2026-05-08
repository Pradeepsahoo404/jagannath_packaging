"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Factory, Menu, X } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/brochure", label: "Brochure" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#1F2937]/95 text-white backdrop-blur">
      <Container className="flex h-[72px] items-center gap-4">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
            <Factory
              className="h-5 w-5 text-[#FF6200]"
              aria-hidden="true"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">
              Jagannath Packaging
            </span>
            <span className="block text-[11px] text-white/70">
              Industries
            </span>
          </span>
        </Link>

        <nav
          className="flex flex-1 items-center gap-1 overflow-x-auto px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center md:gap-2"
          aria-label="Primary"
        >
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative shrink-0 rounded-full px-3 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75 transition hover:text-white hover:bg-white/10 md:bg-transparent md:text-xs md:hover:bg-transparent",
                  active && "text-white",
                )}
              >
                {item.label}
                {active ? (
                  <span className="absolute left-1/2 top-full mt-2 hidden h-0.5 w-8 -translate-x-1/2 rounded-full bg-[#FF6200] md:block" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            {["ISO", "ISO", "ISO"].map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 text-[10px] font-bold"
                title="Certificate badge"
              >
                {t}
              </span>
            ))}
            <Link
              href="#"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <Button href="/contact" size="sm" className="inline-flex" variant="primary">
            Get Quote
          </Button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav"
              className="fixed right-0 top-0 z-[60] h-dvh w-[86vw] max-w-sm bg-white shadow-2xl md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
                <div className="inline-flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0A2540]">
                    <Factory className="h-5 w-5 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-[--color-foreground]">
                    Jagannath Packaging
                  </span>
                </div>
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-full bg-black/5 text-[--color-foreground]"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 py-5">
                <nav className="grid gap-2">
                  {nav.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "rounded-2xl px-4 py-3 text-sm font-semibold ring-1 transition",
                          active
                            ? "bg-[#F8F9FA] ring-black/10 text-[--color-foreground]"
                            : "bg-white ring-black/10 text-[--color-muted] hover:text-[--color-foreground] hover:bg-[#F8F9FA]",
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-5">
                  <Button href="/contact" size="lg" className="w-full">
                    Get Quote
                  </Button>
                </div>

                <div className="mt-6 rounded-3xl bg-[#0A2540] p-5 text-white">
                  <p className="text-xs font-semibold tracking-wide text-white/80">
                    CONTACT
                  </p>
                  <p className="mt-3 text-sm font-semibold">{site.contact.phone}</p>
                  <p className="mt-1 text-sm text-white/80">{site.contact.email}</p>
                </div>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

