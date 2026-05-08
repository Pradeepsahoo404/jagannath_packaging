import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { machines } from "@/lib/machines";

export function MachinesSection() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Manufacturing unit & machines"
            title="A production setup built for repeat quality"
            description="Six key machines that support consistent output, clean finishing, and dependable delivery."
          />
        </FadeIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {machines.map((m) => (
            <FadeIn
              key={m.title}
              className="group overflow-hidden rounded-3xl bg-[--color-card] ring-1 ring-[--color-card-border] shadow-[--color-shadow] transition hover:-translate-y-1 hover:shadow-[--color-shadow-hover]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={m.src}
                  alt={m.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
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
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

