import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-white">
      <Container>
        <FadeIn className="relative overflow-hidden rounded-3xl bg-[#0A2540] p-8 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_300px_at_10%_0%,rgba(255,98,0,0.25),transparent_60%)]" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-tight text-white">
                Need packaging that ships well and looks premium?
              </p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Share your dimensions, quantity, printing needs, and delivery
                city. We’ll respond with recommendations and a quotation.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/contact" size="lg" className="whitespace-nowrap sm:min-w-[170px]">
                Request Quotation
              </Button>
              <Button
                href="/brochure"
                size="lg"
                variant="outline"
                className="text-white ring-white/25 hover:bg-white/10 whitespace-nowrap sm:min-w-[170px]"
              >
                Download Brochure
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

