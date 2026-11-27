export const siteConfig = {
  brand: {
    name: "AKIELANCE",
    tagline: "Beyond the Horizon.",
    philosophy: "Build beyond the horizon.",
    supportingStatement: "We build ideas into meaningful technology.",
    eyebrow: "INDEPENDENT TECHNOLOGY BRAND",
    heroDescription:
      "AKIELANCE is a founder-led technology brand exploring ideas, engineering digital products, and building technology with purpose.",
    vision:
      "To create meaningful technology that expands possibilities and makes ambitious ideas real.",
    mission:
      "To explore, engineer, and build useful digital products through thoughtful design and practical innovation.",
    etymology: {
      ak: "Represents the founder's identity — Akash.",
      ciel: "Inspired by the French word for sky — limitless space, altitude, and clarity.",
    },
  },
  founder: {
    name: "Akash Patil",
    role: "Founder & Software Developer",
    location: "India",
    bio: "Software developer and builder focused on turning complex technical ideas into clear, dependable digital products. Currently leading AKIELANCE as an independent engineering studio and product lab.",
    interests: [
      "Full-stack development",
      "Artificial intelligence",
      "Machine learning",
      "Computer vision",
      "Product engineering",
      "Software architecture",
    ],
    learningFocus: [
      {
        topic: "Applied Computer Vision & Generative Pipelines",
        detail: "Exploring diffusion-based garment warping, pose estimation, and inference latency optimization.",
      },
      {
        topic: "Distributed Systems & Reliability Tooling",
        detail: "Designing resilient health-check probes, DNS diagnostics, and automated infrastructure reporting.",
      },
      {
        topic: "Modern Full-Stack Product Architecture",
        detail: "Server-first React patterns, edge caching strategies, and type-safe API design.",
      },
    ],
    skills: [
      {
        domain: "Frontend & Product UI",
        items: ["TypeScript", "Next.js (App Router)", "React", "Tailwind CSS", "Framer Motion", "Accessible UI Systems"],
      },
      {
        domain: "Backend & Infrastructure",
        items: ["Node.js", "Python", "REST & Server Actions", "PostgreSQL", "DNS & HTTP Diagnostics", "Vercel / Cloud Deployment"],
      },
      {
        domain: "AI, ML & Vision",
        items: ["Computer Vision", "Generative Models", "PyTorch Fundamentals", "Image Processing Pipelines", "Data Analytics"],
      },
      {
        domain: "Engineering Craft",
        items: ["Software Architecture", "System Design", "API Design", "Git & CI/CD", "Performance Profiling"],
      },
    ],
  },
  links: {
    // Update these environment variables or values when personal links are ready
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contactakielance@gmail.com",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/AkashAP147",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/akashpatil147/",
    resumePath: "/resume/Akash-Patil-Resume.pdf",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://akielance.com",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Founder", href: "/founder" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
