import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { IconBadge } from "@/components/ui/icon-badge";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jagannath Packaging Industries for quotations and inquiries. Located in Silvassa, India.",
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    `${site.contact.addressLines.join(", ")}`,
  );

  return (
    <>
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Contact"
              title="Get a quotation or packaging recommendation"
              description="Share dimensions, quantity, printing needs, and delivery city. We’ll respond quickly with next steps."
            />
          </FadeIn>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            <FadeIn className="lg:col-span-7 rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <ContactForm />
              <p className="mt-6 text-xs leading-6 text-[--color-muted]">
                By submitting this form, you agree to be contacted regarding your
                inquiry. We do not sell your data.
              </p>
            </FadeIn>

            <FadeIn className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
                <p className="text-sm font-semibold text-[--color-foreground]">
                  Contact details
                </p>
                <div className="mt-4 grid gap-3 text-sm text-[--color-muted]">
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10">
                    <IconBadge size="sm">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </IconBadge>
                    <span>{site.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10">
                    <IconBadge size="sm">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </IconBadge>
                    <span>{site.contact.email}</span>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10">
                    <IconBadge size="sm" className="mt-0.5">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </IconBadge>
                    <span className="leading-6">
                      {site.contact.addressLines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10">
                    <IconBadge size="sm">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </IconBadge>
                    <span>Mon–Sat: 9:00 AM – 7:00 PM</span>
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    href={site.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[--color-foreground] hover:underline"
                  >
                    Open location in Google Maps →
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
                <p className="text-sm font-semibold text-[--color-foreground]">
                  For faster quotation
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[--color-muted]">
                  <li>• Dimensions (L × W × H) or roll width</li>
                  <li>• Quantity / monthly requirement</li>
                  <li>• Printing requirement (if any)</li>
                  <li>• Delivery city and timeline</li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 border-t border-black/5 bg-[#F8F9FA]">
        <Container>
          <FadeIn className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow]">
            <div className="aspect-[16/9] w-full">
              <iframe
                title="Jagannath Packaging Industries location"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

