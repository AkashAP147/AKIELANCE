export type JournalCategory = "Experiment" | "Engineering Note" | "Product Idea" | "Update";

export interface JournalEntry {
  slug: string;
  title: string;
  category: JournalCategory;
  date: string;
  readingTime: string;
  summary: string;
  tags: string[];
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
}

export const journalEntries: JournalEntry[] = [
  {
    slug: "why-akielance-exists",
    title: "Why AKIELANCE Exists: Building Beyond the Horizon",
    category: "Update",
    date: "November 2026",
    readingTime: "3 min read",
    summary:
      "The thinking behind starting an independent, founder-led technology brand—combining engineering discipline with long-term product ambition.",
    tags: ["Brand", "Philosophy", "Product"],
    sections: [
      {
        paragraphs: [
          "Most personal portfolios stop at listing tools and past assignments. AKIELANCE was created to be something more intentional: a home for ideas that deserve to be engineered properly and grown into real products.",
          "The name combines AK—my own identity as a founder and developer—with CIEL, inspired by the French word for sky. Together, they point toward a simple standard: keep raising the ceiling of what you build.",
        ],
      },
      {
        heading: "Starting Small, Thinking Long-Term",
        paragraphs: [
          "Right now, AKIELANCE is a founder-led emerging brand. There is no inflated narrative—just focused engineering, honest experimentation, and a commitment to craft.",
          "Every project, whether an analytics platform, an AI vision prototype, or an infrastructure diagnostic tool, is built as a stepping stone toward a durable global technology company.",
        ],
      },
    ],
  },
  {
    slug: "designing-ai-virtual-try-on-pipelines",
    title: "Notes on Pose Alignment in AI Virtual Try-On Systems",
    category: "Experiment",
    date: "October 2026",
    readingTime: "4 min read",
    summary:
      "Lessons from experimenting with garment segmentation, human pose keypoints, and preserving fabric texture during generative synthesis.",
    tags: ["Computer Vision", "Generative AI", "PyTorch"],
    sections: [
      {
        heading: "Where Naive Image-to-Image Fails",
        paragraphs: [
          "Early virtual try-on experiments often fail in predictable ways: logos warp unnaturally, sleeves bleed into background regions, or skin tone shifts under the target garment.",
          "Separating structural alignment from texture synthesis makes the pipeline far easier to debug. By generating a clean clothing-agnostic person representation first, the generative stage can focus purely on realistic drape and lighting.",
        ],
      },
      {
        heading: "Latency vs. Visual Fidelity",
        paragraphs: [
          "For a web-facing product, inference speed matters almost as much as output quality. Optimizing resolution stages and caching intermediate pose representations keeps the interactive experience responsive.",
        ],
      },
    ],
  },
  {
    slug: "unified-web-infrastructure-diagnostics",
    title: "Designing a Single-Pass Website Availability & DNS Inspector",
    category: "Engineering Note",
    date: "September 2026",
    readingTime: "4 min read",
    summary:
      "Architectural notes on combining HTTP probing, DNS record resolution, and headless visual capture into one deterministic report.",
    tags: ["Infrastructure", "DNS", "TypeScript"],
    sections: [
      {
        heading: "Reducing Diagnostic Friction",
        paragraphs: [
          "When verifying whether a deployment is healthy, engineers routinely stitch together multiple CLI checks: DNS propagation, TLS/HTTP status, redirect chains, and visual confirmation.",
          "Structuring these checks as parallel, time-bounded tasks allows a single URL submission to return a complete diagnostic picture within seconds—complete with clear failure states when a domain is unreachable or misconfigured.",
        ],
      },
    ],
  },
  {
    slug: "structured-academic-analytics",
    title: "Turning Raw Examination Data into Readable Academic Insights",
    category: "Product Idea",
    date: "August 2026",
    readingTime: "3 min read",
    summary:
      "How thoughtful information hierarchy turns dense university result sheets into an intuitive decision-making tool for students.",
    tags: ["Data Analytics", "UX", "Next.js"],
    sections: [
      {
        paragraphs: [
          "Data products rarely fail because of missing math; they fail because the presentation buries the signal. In VTU Result Analytics, the goal was to surface credit-weighted SGPA/CGPA trends and subject-level clarity immediately.",
          "Clean typography, restrained color coding, and mobile-first tables make complex academic records effortless to scan.",
        ],
      },
    ],
  },
];

export const journalCategories: ("All" | JournalCategory)[] = [
  "All",
  "Experiment",
  "Engineering Note",
  "Product Idea",
  "Update",
];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug);
}
