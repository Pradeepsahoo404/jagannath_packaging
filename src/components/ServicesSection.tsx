import { Boxes, Layers, Package, Ruler, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/ui/icon-badge";

const services = [
  {
    title: "Corrugated box manufacturing",
    icon: Boxes,
    bullets: [
      "Custom dimensions and die-cuts",
      "Optimized board selection for stacking & transit",
      "Reliable output for repeat packing lines",
    ],
  },
  {
    title: "2 ply rolls supply",
    icon: Layers,
    bullets: [
      "Consistent cushioning for internal movement",
      "Smooth unrolling for fast operations",
      "Stable quality for repeat procurement",
    ],
  },
  {
    title: "Offset printed carton production",
    icon: Package,
    bullets: [
      "Sharp 4-colour printing",
      "Brand-consistent finishes",
      "Retail-ready presentation",
    ],
  },
] as const;

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-[#F8F9FA]">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="What we do"
            title="Premium corrugated packaging, manufactured with consistency"
            description="Modern, quality-first manufacturing for corrugated boxes, 2 ply rolls, and 4 colour offset printed cartons."
          />
        </FadeIn>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <FadeIn
              key={s.title}
              className="rounded-3xl bg-[--color-card] p-6 ring-1 ring-[--color-card-border] shadow-[--color-shadow] transition hover:-translate-y-1 hover:shadow-[--color-shadow-hover]"
            >
              <div className="flex items-center gap-3">
                <IconBadge>
                  <s.icon className="h-5 w-5 text-[--color-accent]" aria-hidden="true" />
                </IconBadge>
                <p className="text-base font-semibold text-[--color-foreground]">
                  {s.title === "Corrugated box manufacturing"
                    ? "Corrugated Boxes"
                    : s.title === "2 ply rolls supply"
                      ? "2 Ply Rolls"
                      : "4 Colour Offset Printed Cartons"}
                </p>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-[--color-muted]">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <Sparkles className="mt-0.5 h-4 w-4 text-[--color-accent]" aria-hidden="true" />
                    <span className="leading-6">{b}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10 rounded-3xl bg-white p-7 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[--color-foreground]">
                For accurate quotations
              </p>
              <p className="mt-2 text-sm leading-6 text-[--color-muted]">
                Share dimensions, quantity, printing requirements, and delivery
                city. We’ll recommend the best-fit structure and finish.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg" className="whitespace-nowrap">
                Get Instant Quote
              </Button>
              <Button
                href="/products"
                size="lg"
                variant="secondary"
                className="whitespace-nowrap"
              >
                Explore Products
              </Button>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Product dimensions (L × W × H)",
              "Quantity / monthly requirement",
              "Printing requirements (if any)",
              "Delivery city and timeline",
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
      </Container>
    </section>
  );
}

