export type Machine = {
  title: string;
  src: string;
  desc: string;
  details: string[];
};

import { images } from "@/lib/images";

export const machines: Machine[] = [
  {
    title: "Corrugation Machine",
    src: images.machines.corrugation,
    desc: "Consistent flute formation and controlled output for repeat quality.",
    details: [
      "Stable flute profile for stacking strength",
      "Controlled running parameters for repeat orders",
      "Supports scalable, procurement-friendly output",
    ],
  },
  {
    title: "Sheet Cutting Machine",
    src: images.machines.sheetCutting,
    desc: "Accurate cutting for clean converting and stable packing performance.",
    details: [
      "Clean cuts for better folding and fitting",
      "Repeatable accuracy across production batches",
      "Improves downstream converting efficiency",
    ],
  },
  {
    title: "Printing Machine",
    src: images.machines.printing,
    desc: "Sharp print and consistent alignment for premium presentation.",
    details: [
      "Consistent registration and alignment",
      "Brand-friendly visual output",
      "Built for clarity across repeat runs",
    ],
  },
  {
    title: "Die Cutting Machine",
    src: images.machines.dieCutting,
    desc: "Clean die-cuts for efficient assembly and client-ready finishes.",
    details: [
      "Precise shapes for better fit and usability",
      "Reduced variation in converting",
      "Improves the overall finishing quality",
    ],
  },
  {
    title: "Box Stitching Machine",
    src: images.machines.stitching,
    desc: "Strong joining for transit-ready corrugated packaging.",
    details: [
      "Secure joints for heavier loads",
      "Designed for reliable shipping performance",
      "Supports durability-focused applications",
    ],
  },
  {
    title: "Sheet Pasting Machine",
    src: images.machines.pasting,
    desc: "Reliable pasting for stable structure and consistent conversion.",
    details: [
      "Even bonding for better structural stability",
      "Consistent conversion across batches",
      "Supports premium finishing and presentation",
    ],
  },
];

