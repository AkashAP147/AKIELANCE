import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Cpu, Layers, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { journalEntries } from "@/data/journal";
import { HorizonHeroVisual } from "@/components/visuals/HorizonHeroVisual";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { Reveal, StaggerGrid, StaggerItem, HorizonRule } from "@/components/ui/MotionPrimitives";

const pillars = [
  {
    index: "01",
    title: "Exploratory Engineering",
    description:
      "Investigating emerging software patterns, computer vision pipelines, and developer tooling through working prototypes.",
    icon: Compass,
  },
  {
    index: "02",
    title: "Purposeful Products",
    description:
      "Every system starts with a real friction point—turning raw data or complex workflows into calm, dependable interfaces.",
    icon: Layers,
  },
  {
    index: "03",
    title: "Architectural Discipline",
    description:
      "Clean type systems, resilient APIs, and maintainable codebases built to evolve rather than be rewritten.",
    icon: Cpu,
  },
  {
    index: "04",
    title: "Global Ambition",
    description:
      "Beginning as an independent, founder-led lab with the standards and clarity of a global technology company.",
    icon: Sparkles,
  },
];

const engineeringDomains = [
  {
    title: "Full-Stack Product Engineering",
    description:
      "End-to-end web applications using Next.js App Router, TypeScript, and server-first architectures designed for speed and clarity.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    title: "AI, ML & Computer Vision",
    description:
      "Applied machine learning and generative vision systems—from garment segmentation and pose alignment to practical inference workflows.",
    tags: ["Python", "PyTorch", "Computer Vision"],
  },
  {
    title: "Data & Academic Analytics",
    description:
      "Transforming unstructured examination records and raw datasets into structured, legible insights.",
    tags: ["Data Parsing", "Visualization", "Normalization"],
  },
  {
    title: "Infrastructure & Diagnostics",
    description:
      "Reliability tooling for HTTP reachability, DNS record inspection, and automated visual verification.",
    tags: ["DNS", "HTTP Probing", "Automation"],
  },
];

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const latestJournal = journalEntries.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-obsidian bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 lg:px-8 lg:pt-28 lg:pb-32">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-accent" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-silver">
                  {siteConfig.brand.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-5xl font-semibold tracking-[-0.035em] text-ink-light sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
                {siteConfig.brand.tagline}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-ink-silver sm:text-xl">
                {siteConfig.brand.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-light px-6 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent"
                >
                  Explore Our Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-transparent px-6 py-3 text-sm font-medium text-ink-light transition-colors hover:border-white/40 hover:bg-white/[0.04]"
                >
                  About AKIELANCE
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HorizonHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & ETYMOLOGY (Warm Off-White Editorial Surface) */}
      <section className="bg-alabaster text-ink-dark border-b border-black/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  01 / Brand Identity
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  {siteConfig.brand.supportingStatement}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <p className="text-lg leading-relaxed text-ink-slate">
                  AKIELANCE is an independent technology brand founded by{" "}
                  <span className="font-medium text-ink-dark">{siteConfig.founder.name}</span>.
                  It exists as a disciplined studio for software engineering, applied artificial
                  intelligence, and thoughtful digital products.
                </p>

                <div className="grid grid-cols-1 gap-6 border-t border-black/10 pt-8 sm:grid-cols-2">
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-dark">
                      AK — Akash
                    </span>
                    <p className="text-sm leading-relaxed text-ink-slate">
                      {siteConfig.brand.etymology.ak}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-dark">
                      CIEL — Sky
                    </span>
                    <p className="text-sm leading-relaxed text-ink-slate">
                      {siteConfig.brand.etymology.ciel}
                    </p>
                  </div>
                </div>

                <div>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink-dark underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-ink-dark"
                  >
                    Read the AKIELANCE philosophy
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHAT AKIELANCE REPRESENTS */}
      <section className="bg-stone text-ink-dark border-b border-black/10 bg-horizon-grid-light">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  02 / Principles
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  What AKIELANCE Represents
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-slate">
                A founder-led commitment to clarity, technical rigor, and building work that endures.
              </p>
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-px bg-black/10 border border-black/10 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem
                    key={pillar.index}
                    className="flex flex-col justify-between bg-alabaster p-7 space-y-6 transition-colors hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-ink-slate">{pillar.index}</span>
                      <Icon className="h-4 w-4 text-ink-dark/70" strokeWidth={1.75} />
                    </div>
                    <div className="space-y-2.5">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink-dark">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-slate">
                        {pillar.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </Reveal>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="bg-obsidian text-ink-light border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                  03 / Selected Work
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-silver transition-colors hover:text-ink-light"
              >
                View all projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <StaggerItem key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex h-full flex-col justify-between border border-white/10 bg-midnight transition-all duration-300 hover:-translate-y-1 hover:border-sky-accent/45"
                  >
                    <div>
                      <ProjectVisual type={project.visualType} className="aspect-[16/9] border-0 border-b border-white/10" />
                      <div className="p-7 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-accent">
                            {project.category}
                          </span>
                          <span className="rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[11px] text-ink-silver">
                            {project.status}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-display text-xl font-semibold tracking-tight text-ink-light group-hover:text-sky-accent transition-colors flex items-center justify-between gap-2">
                            <span>{project.title}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                          </h3>
                          <p className="text-sm leading-relaxed text-ink-silver">
                            {project.shortDescription}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-white/[0.06] px-7 py-4">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] text-ink-silver/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </Reveal>
        </div>
      </section>

      {/* 5. FOUNDER INTRODUCTION */}
      <section className="bg-midnight text-ink-light border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                  04 / Leadership
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  {siteConfig.founder.name}
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-silver">
                  {siteConfig.founder.role}
                </p>
                <p className="max-w-2xl text-base leading-relaxed text-ink-silver sm:text-lg">
                  {siteConfig.founder.bio}
                </p>
                <div className="pt-2">
                  <Link
                    href="/about#leadership"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-sky-accent/60 hover:bg-sky-accent/10"
                  >
                    About AKIELANCE & Leadership
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="border border-white/10 bg-obsidian p-7 space-y-5">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-silver">
                    Core Engineering Focus
                  </p>
                  <ul className="space-y-3">
                    {siteConfig.founder.interests.map((interest) => (
                      <li
                        key={interest}
                        className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 text-sm text-ink-light last:border-0 last:pb-0"
                      >
                        <span>{interest}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-accent/80" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. TECHNOLOGY & ENGINEERING FOCUS */}
      <section className="bg-alabaster text-ink-dark border-b border-black/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mb-14 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                05 / Capabilities
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                Technology & Engineering Focus
              </h2>
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {engineeringDomains.map((domain) => (
                <StaggerItem
                  key={domain.title}
                  className="border border-black/10 bg-white/60 p-8 space-y-4 transition-colors hover:bg-white"
                >
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink-dark">
                    {domain.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-slate">
                    {domain.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {domain.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 bg-stone px-3 py-1 font-mono text-[11px] text-ink-dark"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </Reveal>
        </div>
      </section>

      {/* 7. LATEST UPDATES & EXPERIMENTS */}
      <section className="bg-obsidian text-ink-light border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                  06 / Journal
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  Latest Experiments & Notes
                </h2>
              </div>
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-silver transition-colors hover:text-ink-light"
              >
                Read all notes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <HorizonRule className="mb-2" />
            <div className="divide-y divide-white/10 border-b border-white/10">
              {latestJournal.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/journal/${entry.slug}`}
                  className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:px-4"
                >
                  <div className="md:col-span-3 flex items-center gap-3">
                    <span className="font-mono text-xs text-sky-accent">{entry.category}</span>
                    <span className="text-white/20">·</span>
                    <span className="font-mono text-xs text-ink-silver">{entry.date}</span>
                  </div>
                  <div className="md:col-span-7 space-y-1">
                    <h3 className="font-display text-lg font-medium text-ink-light group-hover:text-sky-accent transition-colors">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-ink-silver line-clamp-1">{entry.summary}</p>
                  </div>
                  <div className="md:col-span-2 flex justify-start md:justify-end">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-silver group-hover:text-ink-light">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. CONTACT CTA */}
      <section className="bg-midnight text-ink-light">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 border border-white/10 bg-obsidian p-10 sm:p-14 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                  07 / Connect
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  Building something meaningful?
                </h2>
                <p className="text-base leading-relaxed text-ink-silver">
                  Reach out to discuss engineering collaborations, product ideas, or opportunities
                  with AKIELANCE and Akash Patil.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-light px-6 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
