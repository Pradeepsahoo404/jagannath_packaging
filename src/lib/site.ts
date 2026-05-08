export const site = {
  name: "Jagannath Packaging Industries",
  legalName: "Jagannath Packaging Industries",
  tagline: "Precision packaging for reliable supply chains.",
  description:
    "Jagannath Packaging Industries is a packaging manufacturer in Silvassa, India, specializing in corrugated boxes, 2 ply rolls, and 4 colour offset printed cartons.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  location: {
    city: "Silvassa",
    region: "Dadra and Nagar Haveli and Daman and Diu",
    country: "IN",
  },
  contact: {
    phone: "+91 87801 48784",
    email: "jagannathpackaging1226@gmail.com",
    addressLines: [
      "Jagannath Packaging Industries",
      "Plot No 25, First Floor, Konark Synthetics Ltd",
      "Amli, Silvassa – 396230",
    ],
  },
  links: {
    googleMaps:
      "https://maps.google.com/?q=Plot%20No%2025%2C%20First%20Floor%2C%20Konark%20Synthetics%20Ltd%2C%20Amli%2C%20Silvassa%20396230",
  },
  products: [
    {
      slug: "corrugated-boxes",
      name: "Corrugated Boxes",
      short:
        "Custom corrugated cartons engineered for strength, stacking, and repeatable packing operations.",
    },
    {
      slug: "2-ply-rolls",
      name: "2 Ply Rolls",
      short:
        "Consistent cushioning and wrapping rolls for efficient handling, protection, and transit readiness.",
    },
    {
      slug: "offset-printed-cartons",
      name: "4 Colour Offset Printed Cartons",
      short:
        "Premium printed cartons with sharp registration and brand-consistent finish for retail-ready packaging.",
    },
  ],
} as const;

