import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "@/components/brand/SocialIcons";
import { projects, getProjectBySlug } from "@/data/projects";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
    keywords: [project.title, project.category, ...project.technologies, "AKIELANCE"],
    openGraph: {
      title: `${project.title} | AKIELANCE`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="bg-obsidian text-ink-light min-h-screen">
      {/* Header */}
      <section className="bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-24 space-y-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-silver transition-colors hover:text-ink-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Projects
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-accent">
                {project.category}
              </span>
              <span className="text-white/20">·</span>
              <span className="rounded-full border border-white/15 px-3 py-0.5 font-mono text-xs text-ink-silver">
                {project.status}
              </span>
              <span className="text-white/20">·</span>
              <span className="font-mono text-xs text-ink-silver">{project.year}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-silver">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink-light px-5 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-white/40"
              >
                <GitHubIcon className="h-4 w-4" />
                View Repository
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-xs text-ink-silver">
                Status: {project.status} — Public links configurable in src/data/projects.ts
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Visual & Details */}
      <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8 space-y-16">
        <ProjectVisual type={project.visualType} className="aspect-[16/9] w-full" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold tracking-tight">Overview</h2>
              <p className="text-base leading-relaxed text-ink-silver">
                {project.fullDescription}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Problem Context
              </h2>
              <p className="text-base leading-relaxed text-ink-silver">
                {project.problemStatement}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Engineering Approach
              </h2>
              <p className="text-base leading-relaxed text-ink-silver">
                {project.engineeringApproach}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Key Capabilities
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-silver">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-accent mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-white/10 bg-midnight p-6 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-silver">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-obsidian px-2.5 py-1 font-mono text-xs text-ink-light"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-white/10 bg-midnight p-6 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-silver">
                Interested in this architecture?
              </h3>
              <p className="text-sm leading-relaxed text-ink-silver">
                Discuss this system or collaborate on a similar engineering challenge.
              </p>
              <Link
                href="/about#contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-accent hover:underline"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Next Project */}
        <div className="border-t border-white/10 pt-12 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-silver">
              Next Project
            </span>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="block font-display text-2xl font-semibold text-ink-light hover:text-sky-accent transition-colors"
            >
              {nextProject.title} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
