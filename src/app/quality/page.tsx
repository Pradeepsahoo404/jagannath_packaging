import type { Metadata } from "next";
import { BadgeCheck, ClipboardCheck, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Quality",
  description:
    "Quality approach at Jagannath Packaging Industries — defined checks across materials, printing, and finishing for consistent output.",
};

const steps = [
  {
    title: "Material selection",
    desc: "We align board and paper choices to your load, stacking, and transit requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Process control",
    desc: "Controlled settings and repeatable operations to reduce variation and improve consistency.",
    icon: ClipboardCheck,
  },
  {
    title: "Finishing & inspection",
    desc: "Checks for cut, fold, print alignment, and overall presentation before dispatch.",
    icon: BadgeCheck,
  },
  {
    title: "Packing & dispatch",
    desc: "Organized packing and timely dispatch to keep your supply chain stable.",
    icon: Truck,
  },
] as const;

export default function QualityPage() {
  return (
    <Container className="py-12 sm:py-16">
      <FadeIn>
        <SectionHeading
          eyebrow="Quality"
          title="Consistency you can plan production around"
          description="Manufacturing discipline plus practical checks—so the packaging you receive matches what you approved."
        />
      </FadeIn>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {steps.map((s) => (
          <FadeIn
            key={s.title}
            className="rounded-3xl bg-[--color-card] p-6 ring-1 ring-[--color-card-border]"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-black/25 ring-1 ring-white/10">
                <s.icon className="h-5 w-5 text-[--color-accent]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-semibold text-[--color-foreground]">
                  {s.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-[--color-muted]">
                  {s.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12 rounded-3xl bg-black/25 p-8 ring-1 ring-white/10 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[--color-foreground]">
              Want a fast quotation with accurate recommendations?
            </p>
            <p className="mt-2 text-sm leading-6 text-[--color-muted]">
              Share dimensions, quantity, printing requirements, and delivery
              city. We’ll respond with the best-fit packaging option.
            </p>
          </div>
          <Button href="/contact" size="lg">
            Contact Sales
          </Button>
        </div>
      </FadeIn>
    </Container>
  );
}

