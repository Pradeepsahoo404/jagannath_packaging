import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion";
import { images } from "@/lib/images";

const gallery = [
  { src: images.gallery[0], alt: "Factory floor" },
  { src: images.gallery[1], alt: "Packaging production" },
  { src: images.gallery[2], alt: "Finished cartons" },
  { src: images.gallery[3], alt: "Dispatch readiness" },
  { src: images.gallery[4], alt: "Manufacturing unit" },
  { src: images.gallery[5], alt: "Machine lineup" },
] as const;

export function GallerySection() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-[#F8F9FA]">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Gallery"
            title="Factory gallery"
            description="Masonry-style layout with hover zoom. Replace placeholders in `public/images/factory/` with real photos."
          />
        </FadeIn>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((img, idx) => (
            <FadeIn
              key={`${img.alt}-${idx}`}
              className="mb-4 break-inside-avoid overflow-hidden rounded-3xl bg-[--color-card] ring-1 ring-[--color-card-border] shadow-[--color-shadow]"
            >
              <div
                className={[
                  "group relative overflow-hidden",
                  idx % 3 === 0 ? "aspect-[4/5]" : idx % 3 === 1 ? "aspect-[4/3]" : "aspect-[16/10]",
                ].join(" ")}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent opacity-60" />
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

