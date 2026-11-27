export type ProjectStatus = "Active" | "Prototype" | "In Development" | "Ongoing";

export type ProjectCategory =
  | "Data & Analytics"
  | "AI & Computer Vision"
  | "Infrastructure & Tooling"
  | "Full-Stack Systems";

export type ProjectVisualType = "analytics" | "vision" | "infrastructure" | "systems";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  featured: boolean;
  visualType: ProjectVisualType;
  technologies: string[];
  problemStatement: string;
  engineeringApproach: string;
  highlights: string[];
  /** Set a real URL when deployed; leave undefined if not yet public */
  liveUrl?: string;
  /** Set a real repository URL when public; leave undefined if private/in-progress */
  githubUrl?: string;
}

/**
 * Central configuration for all AKIELANCE projects.
 * Edit or extend this array to add, reorder, or update projects across the entire site.
 */
export const projects: ProjectItem[] = [
  {
    slug: "vtu-result-analytics",
    title: "VTU Result Analytics",
    subtitle: "University examination intelligence and academic insight platform",
    shortDescription:
      "A web platform that analyses university examination results and presents clear, structured academic insights for students and cohorts.",
    fullDescription:
      "VTU Result Analytics transforms raw university examination scorecards into structured, readable academic intelligence. Instead of parsing dense PDFs or fragmented result tables manually, the platform normalizes subject grades, SGPA/CGPA trajectories, and backlog patterns into an intuitive analytical interface.",
    category: "Data & Analytics",
    status: "Active",
    year: "2026",
    featured: true,
    visualType: "analytics",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Data Parsing", "Charting"],
    problemStatement:
      "University examination portals typically present raw per-semester marks without longitudinal context, making it difficult to track subject-wise performance trends, credit weighting, and cohort distributions.",
    engineeringApproach:
      "Built a structured parsing and normalization pipeline that extracts examination records, computes credit-weighted SGPA/CGPA accurately across curriculum schemes, and renders clean comparative views with zero clutter.",
    highlights: [
      "Automated extraction and validation of semester result sheets",
      "Credit-weighted SGPA and cumulative CGPA breakdown",
      "Subject-level performance distribution and pass/fail clarity",
      "Fast, mobile-first reading layout built for high-traffic result days",
    ],
  },
  {
    slug: "ai-virtual-try-on",
    title: "AI Virtual Try-On",
    subtitle: "Computer vision and generative garment visualization",
    shortDescription:
      "An AI-powered clothing visualization project using computer vision and generative models to preview garments realistically.",
    fullDescription:
      "AI Virtual Try-On explores how modern computer vision and generative synthesis can bridge the gap between static apparel catalogs and real-world fit visualization. The system segments body posture, aligns garment geometry, and synthesizes natural drape and lighting.",
    category: "AI & Computer Vision",
    status: "Prototype",
    year: "2026",
    featured: true,
    visualType: "vision",
    technologies: ["Python", "Computer Vision", "Generative Models", "PyTorch", "Next.js"],
    problemStatement:
      "Online apparel browsing relies on flat product photography that gives shoppers little intuition for how a garment drapes, proportions, or pairs with their silhouette.",
    engineeringApproach:
      "Combined human pose estimation and clothing-agnostic person segmentation with conditional generative warping to preserve garment texture, folds, and natural lighting consistency.",
    highlights: [
      "Pose-aware human parsing and garment mask alignment",
      "Texture-preserving conditional image synthesis",
      "Clean web interface for uploading reference person and garment inputs",
      "Modular inference pipeline designed for iterative model upgrades",
    ],
  },
  {
    slug: "website-availability-infrastructure-checker",
    title: "Website Availability & Infrastructure Checker",
    subtitle: "Automated URL diagnostics, DNS inspection, and visual reporting",
    shortDescription:
      "A diagnostic tool that checks URL availability, inspects DNS records, captures website screenshots, and generates structured reports.",
    fullDescription:
      "Built for engineers and operators who need an immediate, unified snapshot of a web property's health. Given a target domain or URL, the tool verifies HTTP reachability, resolves DNS records, captures a rendered screenshot, and compiles an actionable diagnostic report.",
    category: "Infrastructure & Tooling",
    status: "Active",
    year: "2026",
    featured: true,
    visualType: "infrastructure",
    technologies: ["TypeScript", "Node.js", "DNS Diagnostics", "Headless Capture", "Next.js"],
    problemStatement:
      "Checking whether a site is truly healthy often requires jumping between curl, dig/nslookup, SSL inspectors, and a browser—slowing down incident triage and client handoffs.",
    engineeringApproach:
      "Unified HTTP status & latency probing, multi-record DNS resolution (A, AAAA, MX, TXT, NS), and automated viewport capture into a single deterministic inspection pipeline with exportable reports.",
    highlights: [
      "End-to-end HTTP reachability, redirect chain, and response timing checks",
      "Structured DNS record lookup and propagation verification",
      "Automated rendered page screenshot capture for visual confirmation",
      "Clean, shareable report format suitable for engineering audits",
    ],
  },
  {
    slug: "smart-web-applications",
    title: "Smart Web Applications",
    subtitle: "Selected full-stack systems and product experiments",
    shortDescription:
      "A collection of focused full-stack applications and technical experiments exploring clean interfaces, automation, and practical utility.",
    fullDescription:
      "Smart Web Applications represents an ongoing body of full-stack engineering work inside AKIELANCE—focused on small, sharp tools, API-driven workflows, and modern web architectures that prioritize speed, clarity, and maintainability.",
    category: "Full-Stack Systems",
    status: "Ongoing",
    year: "2025–2026",
    featured: true,
    visualType: "systems",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    problemStatement:
      "Many everyday workflows are bogged down by bloated software or fragile scripts that lack a thoughtful user interface.",
    engineeringApproach:
      "Each experiment starts from a concrete operational bottleneck and pairs server-first web architecture with minimal, keyboard-friendly UI patterns.",
    highlights: [
      "Type-safe full-stack patterns with Next.js App Router and server actions",
      "Reusable design system primitives and accessible form validation",
      "Clean separation between domain logic, data configuration, and presentation",
      "Production-ready deployment workflows designed for edge and serverless runtimes",
    ],
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Data & Analytics",
  "AI & Computer Vision",
  "Infrastructure & Tooling",
  "Full-Stack Systems",
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
