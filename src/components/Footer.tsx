import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/brochure", label: "Brochure" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#0A2540] text-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-sm font-semibold tracking-tight text-white">
              {site.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
              Premium industrial packaging built for repeatability, protection,
              and brand presence. Serving manufacturers and fast-moving supply
              chains from Silvassa.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-white/75">
              <MapPin className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
              <span>Silvassa, India</span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Facebook", href: "#", Icon: FaFacebookF },
                { label: "Instagram", href: "#", Icon: FaInstagram },
                { label: "LinkedIn", href: "#", Icon: FaLinkedinIn },
                {
                  label: "WhatsApp",
                  href: "https://wa.me/918780148784",
                  Icon: FaWhatsapp,
                },
              ].map(({ label, href, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/15"
                  aria-label={label}
                  title={label}
                >
                  <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Quick links</p>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/75 hover:text-white inline-flex items-center gap-1"
                  >
                    {l.label}{" "}
                    <ArrowUpRight
                      className="h-4 w-4 text-[#FF6200]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-white/75">
              <p className="font-medium text-white">{site.contact.phone}</p>
              <p className="font-medium text-white">{site.contact.email}</p>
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
                className="inline-flex items-center gap-2 text-white hover:underline"
              >
                Open in Google Maps{" "}
                <ArrowUpRight
                  className="h-4 w-4 text-[#FF6200]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jagannath Packaging Industries. All Rights Reserved.</p>
          <p>Premium industrial packaging • Silvassa, India</p>
        </div>
      </Container>
    </footer>
  );
}

