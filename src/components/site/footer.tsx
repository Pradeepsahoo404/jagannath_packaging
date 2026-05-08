import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/8 bg-black/20">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-sm font-semibold tracking-tight text-[--color-foreground]">
              {site.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-6 text-[--color-muted]">
              Premium industrial packaging built for repeatability, protection,
              and brand presence. Serving manufacturers and fast-moving supply
              chains from Silvassa.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-[--color-muted]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Silvassa, India</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[--color-foreground]">
              Quick links
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[--color-muted] hover:text-[--color-foreground] inline-flex items-center gap-1"
                  >
                    {l.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[--color-foreground]">
              Contact
            </p>
            <div className="mt-4 space-y-2 text-sm text-[--color-muted]">
              <p>{site.contact.phone}</p>
              <p>{site.contact.email}</p>
              <p className="leading-6">
                {site.contact.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </p>
              <Link
                href={site.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[--color-foreground] hover:underline"
              >
                Open in Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-[--color-muted] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Made for trust, speed, and lead generation.</p>
        </div>
      </Container>
    </footer>
  );
}

