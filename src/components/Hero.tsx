import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Boxes, Factory, Layers, Package, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={images.hero.main}
          alt="Industrial packaging production"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540]/90 via-[#0A2540]/72 to-[#0A2540]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_10%,rgba(255,98,0,0.25),transparent_55%)]" />
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-14 left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl animate-[float_7s_ease-in-out_infinite]" />
        <div className="absolute top-28 right-8 h-56 w-56 rounded-full bg-[#FF6200]/15 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute bottom-10 left-1/3 h-44 w-44 rounded-full bg-white/8 blur-2xl animate-[float_8s_ease-in-out_infinite]" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <FadeIn>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs text-white/80 ring-1 ring-white/15">
            <Factory className="h-4 w-4 text-[--color-accent]" aria-hidden="true" />
            <span>Packaging Manufacturer • Silvassa, India</span>
          </div>
        </FadeIn>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <FadeIn>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Leading Corrugated Packaging Manufacturer in India
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Premium quality corrugated boxes, 2 ply rolls &amp; 4 colour
                offset printed cartons
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contact" size="lg">
                  Get Instant Quote
                </Button>
                <Button
                  href="/products"
                  size="lg"
                  variant="outline"
                  className="text-white ring-white/30 hover:bg-white/10"
                >
                  Explore Products
                </Button>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, label: "Quality-first process" },
                  { icon: Truck, label: "On-time dispatch" },
                  { icon: BadgeCheck, label: "Trusted B2B supplier" },
                ].map((x) => (
                  <div
                    key={x.label}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15"
                  >
                    <x.icon className="h-5 w-5 text-[--color-accent]" aria-hidden="true" />
                    <span className="text-sm text-white">{x.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <FadeIn className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur">
              <p className="text-sm font-semibold text-white">
                Core product range
              </p>
              <div className="mt-5 space-y-4">
                {[
                  {
                    icon: Boxes,
                    title: "Corrugated Boxes",
                    desc: "Custom sizes, burst strength options, and clean die-cuts for efficient packing lines.",
                  },
                  {
                    icon: Layers,
                    title: "2 Ply Rolls",
                    desc: "Consistent GSM, reliable cushioning, and smooth unrolling for fast handling.",
                  },
                  {
                    icon: Package,
                    title: "4 Colour Offset Printed Cartons",
                    desc: "Sharp print, consistent color, and premium finishing for retail-ready presentation.",
                  },
                ].map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl bg-black/25 p-4 ring-1 ring-white/10"
                  >
                    <div className="flex items-start gap-3">
                      <p.icon className="mt-0.5 h-5 w-5 text-[--color-accent]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">{p.title}</p>
                        <p className="mt-1 text-sm leading-6 text-white/75">{p.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/brochure"
                  className="text-sm font-medium text-white hover:underline"
                >
                  Download brochure →
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}

