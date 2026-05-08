import { Cpu, Shirt, ShoppingBag, ShoppingCart, Stethoscope, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { IconBadge } from "@/components/ui/icon-badge";

const industries = [
  {
    title: "Textile",
    icon: Shirt,
    desc: "Transit-safe packaging for bulk movement and recurring dispatch cycles.",
  },
  {
    title: "FMCG",
    icon: ShoppingBag,
    desc: "Printed cartons and sturdy shipping boxes for consistent presentation and shelf readiness.",
  },
  {
    title: "Electronics",
    icon: Cpu,
    desc: "Protective corrugated packaging optimized for handling and transit stability.",
  },
  {
    title: "Food & Beverages",
    icon: UtensilsCrossed,
    desc: "Packaging designed to support organized storage and reliable deliveries.",
  },
  {
    title: "Pharma",
    icon: Stethoscope,
    desc: "Clean, consistent output that supports controlled dispatch operations.",
  },
  {
    title: "E-commerce",
    icon: ShoppingCart,
    desc: "Durable shipping packaging built for fast fulfillment and stacking.",
  },
] as const;

export function IndustriesSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-[#F8F9FA]">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Industries"
            title="Industries we serve"
            description="We supply packaging across multiple sectors with a focus on protection, repeatability, and premium presentation."
          />
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <FadeIn
              key={i.title}
              className="rounded-3xl bg-[--color-card] p-6 ring-1 ring-[--color-card-border] shadow-[--color-shadow] transition hover:-translate-y-1 hover:shadow-[--color-shadow-hover]"
            >
              <div className="flex items-start gap-3">
                <IconBadge>
                  <i.icon className="h-5 w-5 text-[--color-accent]" aria-hidden="true" />
                </IconBadge>
                <div>
                  <p className="text-base font-semibold text-[--color-foreground]">
                    {i.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[--color-muted]">
                    {i.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

