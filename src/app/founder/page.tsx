import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Founder — Akash Patil",
  description:
    "Personal portfolio of Akash Patil, Founder & Software Developer at AKIELANCE. Full-stack development, AI, computer vision, and software architecture.",
};

export default function FounderPage() {
  const selectedProjects = projects.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero / Intro */}
      <section className="bg-obsidian bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                Founder Portfolio
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-light sm:text-5xl lg:text-6xl">
                {siteConfig.founder.name}
              </h1>
              <p className="font-mono text-sm uppercase tracking-[0.14em] text-ink-silver">
                {siteConfig.founder.role} — AKIELANCE
              </p>
              <p className="max-w-2xl text-lg leading-relaxed text-ink-silver">
                {siteConfig.founder.bio}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={siteConfig.links.resumePath}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-light px-6 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-ink-light transition-colors hover:border-white/35"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-ink-light transition-colors hover:border-white/35"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Interest & Skills */}
      <section className="bg-alabaster text-ink-dark border-b border-black/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  01 / Discipline
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight">
                  Areas of Interest
                </h2>
                <p className="text-sm leading-relaxed text-ink-slate">
                  Core technical domains driving my engineering work and product exploration.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {siteConfig.founder.interests.map((interest, idx) => (
                  <div
                    key={interest}
                    className="flex items-center justify-between border border-black/10 bg-white/70 px-5 py-4"
                  >
                    <span className="font-medium text-ink-dark">{interest}</span>
                    <span className="font-mono text-xs text-ink-slate">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="border-t border-black/10 pt-16">
            <Reveal>
              <div className="mb-10 space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  02 / Technical Stack
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight">
                  Skills & Technologies
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {siteConfig.founder.skills.map((group) => (
                  <div
                    key={group.domain}
                    className="border border-black/10 bg-white/70 p-7 space-y-4"
                  >
                    <h3 className="font-display text-lg font-semibold text-ink-dark">
                      {group.domain}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-black/10 bg-stone px-3 py-1 font-mono text-xs text-ink-dark"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Current Learning Focus */}
      <section className="bg-obsidian text-ink-light border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mb-12 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                03 / Continuous Growth
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Current Learning Focus
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {siteConfig.founder.learningFocus.map((item) => (
                <div
                  key={item.topic}
                  className="border border-white/10 bg-midnight p-7 space-y-3"
                >
                  <h3 className="font-display text-lg font-semibold text-ink-light">
                    {item.topic}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-silver">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="bg-midnight text-ink-light border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                  04 / Selected Work
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight">
                  Projects Built
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-sm text-ink-silver hover:text-ink-light"
              >
                Full showcase →
              </Link>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {selectedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col justify-between gap-4 py-6 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-medium text-ink-light group-hover:text-sky-accent transition-colors">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-ink-silver">
                        [{project.status}]
                      </span>
                    </div>
                    <p className="text-sm text-ink-silver">{project.shortDescription}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-sky-accent shrink-0">
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Direct Contact */}
      <section className="bg-obsidian text-ink-light">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border border-white/10 bg-midnight p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">Direct Contact</h2>
              <p className="text-sm text-ink-silver">
                Available for engineering collaborations, product discussions, and technical roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 px-5 py-2.5 text-sm text-ink-light hover:border-sky-accent/50"
              >
                <Mail className="h-4 w-4 text-sky-accent" />
                {siteConfig.links.email}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink-light px-5 py-2.5 text-sm font-medium text-obsidian hover:bg-sky-accent"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
