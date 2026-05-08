import Image from "next/image";
import { Award, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { images } from "@/lib/images";

const certs = [
  { src: images.certificates[0], label: "Certification / Compliance" },
  { src: images.certificates[1], label: "Quality document" },
] as const;

export function CertificateSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#F8F9FA] border-t border-black/5">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Trust"
            title="Certificates and compliance (add your real docs)"
            description="Upload your certificates, audit reports, and compliance documents to strengthen procurement trust."
          />
        </FadeIn>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start">
          <FadeIn className="lg:col-span-5 rounded-3xl bg-white p-7 ring-1 ring-black/10 shadow-[--color-shadow]">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#0A2540]/10 ring-1 ring-black/10">
                <Award className="h-5 w-5 text-[--color-accent]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-semibold text-[--color-foreground]">
                  Procurement-friendly proof
                </p>
                <p className="mt-2 text-sm leading-6 text-[--color-muted]">
                  Add ISO, MSME, or industry-specific documents here. This
                  section is designed to look premium and reduce buyer friction.
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {[
                "Clear document previews",
                "Supports multiple certificates",
                "Built for trust-building",
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-2 rounded-2xl bg-[#F8F9FA] p-4 ring-1 ring-black/10"
                >
                  <BadgeCheck className="h-4 w-4 text-[--color-accent]" aria-hidden="true" />
                  <span className="text-sm text-[--color-muted]">{x}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {certs.map((c, idx) => (
              <FadeIn
                key={`${c.label}-${idx}`}
                className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={c.src}
                    alt={c.label}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover opacity-90"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4">
                  <p className="text-sm font-semibold text-white">{c.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

