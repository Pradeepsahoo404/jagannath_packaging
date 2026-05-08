import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { images } from "@/lib/images";

const items = [
  { src: images.portfolio[0], title: "Corrugated shipping cartons" },
  { src: images.portfolio[1], title: "Printed cartons" },
  { src: images.portfolio[2], title: "2 ply rolls" },
  { src: images.portfolio[3], title: "Retail-ready packaging" },
] as const;

export function PortfolioSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Portfolio"
            title="Recent work (replace with your real samples)"
            description="Showcase sample outputs to build confidence with procurement and brand teams."
          />
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, idx) => (
            <FadeIn
              key={`${it.title}-${idx}`}
              className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={it.src}
                  alt={it.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-90"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-sm font-semibold text-white">{it.title}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

