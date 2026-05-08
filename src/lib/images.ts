/**
 * Central image registry.
 *
 * Update paths here in the future (real photos),
 * and the whole site updates automatically.
 */
export const images = {
  hero: {
    main: "/images/dummy/hero-packaging-line.svg",
    product: "/images/dummy/product-carton-hero.svg",
  },
  products: {
    corrugatedBoxes: "/images/dummy/product-corrugated-box.svg",
    twoPlyRolls: "/images/dummy/product-2ply-rolls.svg",
    offsetCartons: "/images/dummy/product-offset-printed-carton.svg",
  },
  about: {
    unit: "/images/dummy/factory-01.svg",
  },
  services: {
    corrugatedBoxes: "/images/dummy/service-corrugated.svg",
    twoPlyRolls: "/images/dummy/service-rolls.svg",
    offsetCartons: "/images/dummy/service-offset.svg",
  },
  machines: {
    corrugation: "/images/dummy/machine-01.svg",
    sheetCutting: "/images/dummy/machine-02.svg",
    printing: "/images/dummy/machine-03.svg",
    dieCutting: "/images/dummy/machine-04.svg",
    stitching: "/images/dummy/machine-05.svg",
    pasting: "/images/dummy/machine-06.svg",
  },
  gallery: [
    "/images/dummy/factory-01.svg",
    "/images/dummy/factory-02.svg",
    "/images/dummy/factory-03.svg",
    "/images/dummy/factory-04.svg",
    "/images/dummy/factory-05.svg",
    "/images/dummy/factory-06.svg",
  ] as const,
  portfolio: [
    "/images/dummy/portfolio-01.svg",
    "/images/dummy/portfolio-02.svg",
    "/images/dummy/portfolio-03.svg",
    "/images/dummy/portfolio-04.svg",
  ] as const,
  certificates: [
    "/images/dummy/certificate-01.svg",
    "/images/dummy/certificate-02.svg",
  ] as const,
  brochure: {
    cover: "/images/dummy/brochure-cover.svg",
  },
} as const;

