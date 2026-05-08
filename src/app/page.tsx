import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { MachinesSection } from "@/components/MachinesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { CounterSection } from "@/components/CounterSection";
import { GallerySection } from "@/components/GallerySection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { CertificateSection } from "@/components/CertificateSection";
import { CTA } from "@/components/CTA";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BackToTop } from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Leading corrugated packaging manufacturer in India. Premium quality corrugated boxes, 2 ply rolls & 4 colour offset printed cartons.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <MachinesSection />
      <IndustriesSection />
      <CounterSection />
      <GallerySection />
      <PortfolioSection />
      <CertificateSection />
      <CTA />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
