import type { Metadata } from "next";
import Image from "next/image";
import { Boxes, Layers, Package, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { CTA } from "@/components/CTA";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Manufacturing services by Jagannath Packaging Industries — corrugated boxes, 2 ply rolls, and offset printed cartons.",
};

const services = [
  {
    title: "Corrugated Boxes",
    icon: Boxes,
    image: images.services.corrugatedBoxes,
    lead:
      "Industrial corrugated packaging built for stacking strength, transit protection, and repeatable packing operations.",
    features: [
      "Custom sizes and die-cuts",
      "Board selection aligned to load and route",
      "Clean slotting, folding and finishing",
      "Suitable for manufacturing and dispatch supply chains",
    ],
    benefits: [
      "Reduced transit damage risk",
      "Improved packing efficiency",
      "More consistent deliveries to your customers",
    ],
  },
  {
    title: "2 Ply Rolls",
    icon: Layers,
    image: images.services.twoPlyRolls,
    lead:
      "Reliable cushioning and wrapping rolls for internal movement, storage protection, and fast dispatch handling.",
    features: [
      "Consistent quality across repeat procurement",
      "Smooth unrolling for faster operations",
      "Suitable for packing, wrapping, and cushioning",
      "Stable performance for recurring use-cases",
    ],
    benefits: [
      "Better protection during handling",
      "Faster packing and movement",
      "Lower variation across batches",
    ],
  },
  {
    title: "4 Colour Offset Printed Cartons",
    icon: Package,
    image: images.services.offsetCartons,
    lead:
      "Premium printed cartons designed for brand presence, consistent color, and client-ready presentation.",
    features: [
      "Sharp print and stable registration",
      "Premium look for retail-ready packaging",
      "Repeatable visual output across runs",
      "Finishing aligned to brand requirements",
    ],
    benefits: [
      "Stronger shelf appeal",
      "Brand-consistent presentation",
      "Reduced approval cycles with stable output",
    ],
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Services"
              title="Detailed manufacturing services for corrugated packaging"
              description="Features, benefits, and visuals for each core service—designed for B2B decision-making and procurement confidence."
            />
          </FadeIn>

          <div className="mt-10 grid gap-8">
            {services.map((s, idx) => (
              <FadeIn
                key={s.title}
                className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow]"
              >
                <div className="grid gap-0 lg:grid-cols-12">
                  <div
                    className={[
                      "relative min-h-[240px] lg:min-h-[340px]",
                      idx % 2 === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:order-2",
                    ].join(" ")}
                  >
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/65 via-[#0A2540]/18 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/85 ring-1 ring-white/20 backdrop-blur">
                        <s.icon className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
                        <span>Core service</span>
                      </div>
                      <p className="mt-3 text-xl font-semibold text-white">
                        {s.title}
                      </p>
                    </div>
                  </div>

                  <div
                    className={[
                      "p-6 sm:p-8",
                      idx % 2 === 0 ? "lg:col-span-7" : "lg:col-span-7 lg:order-1",
                    ].join(" ")}
                  >
                    <p className="text-sm leading-7 text-[--color-muted]">
                      {s.lead}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-sm font-semibold text-[--color-foreground]">
                          Features
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-[--color-muted]">
                          {s.features.map((f) => (
                            <li key={f} className="flex gap-2">
                              <Sparkles
                                className="mt-0.5 h-4 w-4 text-[#FF6200]"
                                aria-hidden="true"
                              />
                              <span className="leading-6">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[--color-foreground]">
                          Benefits
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-[--color-muted]">
                          {s.benefits.map((b) => (
                            <li key={b} className="leading-6">
                              • {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}

