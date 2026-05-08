import type { Metadata } from "next";
import Image from "next/image";
import { Boxes, Layers, Package, Ruler, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/ui/icon-badge";
import { site } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Corrugated boxes, 2 ply rolls, and 4 colour offset printed cartons manufactured in Silvassa, India.",
};

const productDetails = [
  {
    slug: "corrugated-boxes",
    icon: Boxes,
    headline: "Corrugated Boxes",
    image: images.products.corrugatedBoxes,
    points: [
      "Custom dimensions and die-cuts",
      "Optimized board selection for stacking & transit",
      "Clean slotting, folding, and finishing",
    ],
  },
  {
    slug: "2-ply-rolls",
    icon: Layers,
    headline: "2 Ply Rolls",
    image: images.products.twoPlyRolls,
    points: [
      "Consistent quality for cushioning and wrapping",
      "Smooth unrolling for fast packing operations",
      "Suitable for storage, movement, and dispatch",
    ],
  },
  {
    slug: "offset-printed-cartons",
    icon: Package,
    headline: "4 Colour Offset Printed Cartons",
    image: images.products.offsetCartons,
    points: [
      "Sharp print and stable color output",
      "Retail-ready look with premium finishing",
      "Brand-consistent presentation at scale",
    ],
  },
] as const;

export default function ProductsPage() {
  return (
    <>
      <section className="py-12 sm:py-16 bg-white">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Core products"
              title="Packaging engineered for performance and presentation"
              description="Choose structures that protect your product in the field—and present it well at delivery and on shelf."
            />
          </FadeIn>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {productDetails.map((p) => (
              <FadeIn
                key={p.slug}
                className="rounded-3xl bg-[--color-card] ring-1 ring-[--color-card-border] shadow-[--color-shadow] transition hover:-translate-y-1 hover:shadow-[--color-shadow-hover]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-3xl">
                  <Image
                    src={p.image}
                    alt={p.headline}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <IconBadge>
                      <p.icon className="h-5 w-5" aria-hidden="true" />
                    </IconBadge>
                    <p className="text-base font-semibold text-[--color-foreground]">
                      {p.headline}
                    </p>
                  </div>
                  <ul className="mt-5 space-y-2 text-sm text-[--color-muted]">
                    {p.points.map((x) => (
                      <li key={x} className="flex gap-2">
                        <Sparkles
                          className="mt-0.5 h-4 w-4 text-[--color-accent]"
                          aria-hidden="true"
                        />
                        <span className="leading-6">{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16 border-t border-black/5 bg-[#F8F9FA]">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <FadeIn className="lg:col-span-7 rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <p className="text-sm font-semibold text-[--color-foreground]">
                Typical information we need for quotation
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "Product dimensions (L × W × H)",
                  "Quantity / monthly requirement",
                  "Printing requirements (if any)",
                  "Delivery city and timeline",
                  "Application (shipping / retail / internal movement)",
                  "Preferred packaging style (if known)",
                ].map((x) => (
                  <div
                    key={x}
                    className="flex items-start gap-3 rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10"
                  >
                    <IconBadge size="sm" className="mt-0.5">
                      <Ruler className="h-4 w-4" aria-hidden="true" />
                    </IconBadge>
                    <p className="text-sm leading-6 text-[--color-muted]">{x}</p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn className="lg:col-span-5 rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <p className="text-sm font-semibold text-[--color-foreground]">
                Quick navigation
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[--color-muted]">
                {site.products.map((p) => (
                  <li
                    key={p.slug}
                    className="rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10"
                  >
                    <p className="font-semibold text-[--color-foreground]">{p.name}</p>
                    <p className="mt-1 leading-6">{p.short}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg" className="whitespace-nowrap">
                  Get Pricing
                </Button>
                <Button
                  href="/quality"
                  size="lg"
                  variant="secondary"
                  className="whitespace-nowrap"
                >
                  Quality Process
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}

