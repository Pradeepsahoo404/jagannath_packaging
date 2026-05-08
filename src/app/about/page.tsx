import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Factory, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { machines } from "@/lib/machines";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Company profile of Jagannath Packaging Industries — manufacturing-focused packaging partner in Silvassa, India.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="py-16 sm:py-20 bg-white">
        <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Company profile"
            title="A packaging manufacturer built for B2B reliability"
            description="Our focus is consistent output, stable supply, and packaging that protects products while maintaining a premium finish."
          />
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <FadeIn className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-black/10">
                  <Image
                    src={images.about.unit}
                    alt="Manufacturing unit"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div>
                  <p className="text-sm leading-7 text-[--color-muted]">
                    <span className="font-semibold text-[--color-foreground]">
                      {site.name}
                    </span>{" "}
                    is based in{" "}
                    <span className="text-[--color-foreground]">Silvassa</span>,
                    serving manufacturers with corrugated boxes, 2 ply rolls,
                    and 4 colour offset printed cartons.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[--color-muted]">
                    We run a quality-first workflow—from material selection to
                    finishing—so procurement teams get predictability and brands
                    get consistent presentation.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Factory,
                    title: "Manufacturing strength",
                    desc: "Repeatable output, stable schedules, and dependable communication.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Quality controls",
                    desc: "Checks across materials, printing, and finishing to reduce variation.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Client-ready finishing",
                    desc: "Clean cuts, consistent folds, and premium print presentation.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Support & guidance",
                    desc: "We help select the right structure based on load, route, and use-case.",
                  },
                ].map((x) => (
                  <div
                    key={x.title}
                    className="rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10"
                  >
                    <div className="flex items-start gap-3">
                      <x.icon
                        className="mt-0.5 h-5 w-5 text-[--color-accent]"
                        aria-hidden="true"
                      />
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

            <FadeIn className="mt-8 rounded-3xl bg-[#0A2540] p-7 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <p className="text-sm font-semibold text-white">Company journey</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  { title: "Start", desc: "Built for reliable corrugated packaging supply." },
                  { title: "Scale", desc: "Expanded capabilities to support repeat B2B procurement." },
                  { title: "Today", desc: "Premium manufacturing for protection + presentation." },
                ].map((x) => (
                  <div
                    key={x.title}
                    className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15"
                  >
                    <p className="text-sm font-semibold text-white">{x.title}</p>
                    <p className="mt-1 text-sm leading-6 text-white/75">
                      {x.desc}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </FadeIn>

          <FadeIn className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-8">
              <p className="text-sm font-semibold text-[--color-foreground]">
                Why choose us
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[--color-muted]">
                {[
                  "Consistent quality across repeat orders",
                  "Premium printing and finishing for brand presentation",
                  "Packaging recommendations based on application and route",
                  "Responsive support for faster quotations and approvals",
                ].map((x) => (
                  <li
                    key={x}
                    className="rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10"
                  >
                    {x}
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm font-semibold text-[--color-foreground]">
                What we manufacture
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[--color-muted]">
                {site.products.map((p) => (
                  <li
                    key={p.slug}
                    className="rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10"
                  >
                    <p className="font-semibold text-[--color-foreground]">
                      {p.name}
                    </p>
                    <p className="mt-1 leading-6">{p.short}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Button href="/contact" size="lg">
                  Get Instant Quote
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 border-t border-black/5 bg-[#F8F9FA]">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Machines"
              title="Full machine details"
              description="Core machines that support consistent output, clean converting, and premium finishes."
            />
          </FadeIn>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {machines.map((m) => (
              <FadeIn
                key={m.title}
                className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={m.src}
                    alt={m.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-base font-semibold text-[--color-foreground]">
                    {m.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[--color-muted]">
                    {m.desc}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[--color-muted]">
                    {m.details.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

