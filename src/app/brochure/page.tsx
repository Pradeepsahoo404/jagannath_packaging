import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Download, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Brochure",
  description:
    "Download the company brochure for Jagannath Packaging Industries (products, services, and contact).",
};

export default function BrochurePage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Brochure"
            title="Digital brochure"
            description="A brochure-style page that works like a premium company profile—plus a simulated PDF download button."
          />
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <FadeIn className="lg:col-span-7 rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl">
              <Image
                src={images.brochure.cover}
                alt="Company brochure cover"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540]/90 via-[#0A2540]/70 to-[#0A2540]/35" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/85 ring-1 ring-white/20 backdrop-blur">
                  <FileText className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
                  <span>Company profile</span>
                </div>
                <p className="mt-3 text-2xl font-semibold text-white">
                  {site.name}
                </p>
                <p className="mt-1 text-sm text-white/75">
                  Corrugated Boxes • 2 Ply Rolls • 4 Colour Offset Printed Cartons
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm leading-7 text-[--color-muted]">
                This digital brochure is designed for B2B clients: clear product
                range, manufacturing strength, and trust signals—all in one place.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Premium manufacturing",
                    desc: "Quality-first output built for repeat procurement.",
                    icon: ShieldCheck,
                  },
                  {
                    title: "Client-ready finish",
                    desc: "Clean converting and premium print presentation.",
                    icon: Sparkles,
                  },
                ].map((x) => (
                  <div
                    key={x.title}
                    className="rounded-2xl bg-[#F8F9FA] p-5 ring-1 ring-black/10"
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#0A2540]/10 ring-1 ring-black/10">
                        <x.icon className="h-5 w-5 text-[#FF6200]" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[--color-foreground]">
                          {x.title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-[--color-muted]">
                          {x.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <p className="text-sm font-semibold text-[--color-foreground]">
                Download brochure (PDF simulation)
              </p>
              <p className="mt-2 text-sm leading-6 text-[--color-muted]">
                If you upload a real PDF to{" "}
                <span className="font-medium text-[--color-foreground]">
                  public/brochure/jagannath-packaging-brochure.pdf
                </span>
                , this button will download it.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Button
                  href="/brochure/jagannath-packaging-brochure.pdf"
                  size="lg"
                  variant="primary"
                  className="w-full"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Brochure
                </Button>
                <Link
                  href="/contact"
                  className="text-sm font-medium text-[--color-foreground] hover:underline self-center"
                >
                  Request quotation →
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-[#0A2540] p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <p className="text-sm font-semibold text-white">
                What to include in the brochure
              </p>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                <li>• Company overview + manufacturing unit</li>
                <li>• Product range and specifications</li>
                <li>• Certificates / compliance</li>
                <li>• Contact details + map</li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

