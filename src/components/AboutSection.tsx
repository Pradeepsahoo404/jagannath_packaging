import { CheckCircle2, Factory, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/ui/icon-badge";
import { site } from "@/lib/site";

export function AboutSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="About"
            title="Manufacturing discipline. Premium packaging outcomes."
            description="We focus on repeatable processes and consistent finishes—so procurement gets predictability and your brand gets presentation."
          />
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <FadeIn className="lg:col-span-7 rounded-3xl bg-[#F8F9FA] p-6 ring-1 ring-black/10 sm:p-8">
            <p className="text-sm leading-7 text-[--color-muted]">
              <span className="font-semibold text-[--color-foreground]">
                {site.name}
              </span>{" "}
              is a packaging manufacturer based in{" "}
              <span className="text-[--color-foreground]">Silvassa</span>,
              serving B2B customers who need consistent output, dependable lead
              times, and packaging that protects products during storage and
              transit.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Factory,
                  title: "Manufacturing-first",
                  desc: "Designed for repeatability and stable supply.",
                },
                {
                  icon: ShieldCheck,
                  title: "Quality controls",
                  desc: "Checks across materials, printing, and finishing.",
                },
                {
                  icon: CheckCircle2,
                  title: "Client-ready output",
                  desc: "Clean finishes and consistent presentation.",
                },
                {
                  icon: CheckCircle2,
                  title: "Support & guidance",
                  desc: "Recommendations based on use-case and route.",
                },
              ].map((x) => (
                <div
                  key={x.title}
                  className="rounded-2xl bg-white p-4 ring-1 ring-black/10"
                >
                  <div className="flex items-start gap-3">
                    <IconBadge size="sm" className="mt-0.5">
                      <x.icon className="h-4 w-4" aria-hidden="true" />
                    </IconBadge>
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
            <div className="mt-6">
              <Button href="/about" variant="secondary" size="lg" className="whitespace-nowrap">
                Company Profile
              </Button>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-5 rounded-3xl bg-[#0A2540] p-6 ring-1 ring-black/10 sm:p-8">
            <p className="text-sm font-semibold text-white">
              What we manufacture
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {site.products.map((p) => (
                <li
                  key={p.slug}
                  className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 text-white/80"
                >
                  <p className="font-semibold text-white">
                    {p.name}
                  </p>
                  <p className="mt-1 leading-6">{p.short}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button href="/contact" size="lg" className="whitespace-nowrap">
                Request a Quote
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

