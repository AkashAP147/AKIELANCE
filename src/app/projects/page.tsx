import type { Metadata } from "next";
import { ProjectShowcaseClient } from "@/components/projects/ProjectShowcaseClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected software systems, AI & computer vision prototypes, analytics platforms, and infrastructure tools built at AKIELANCE.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <section className="bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
              Projects & Systems
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-light sm:text-5xl">
              Engineered Work
            </h1>
            <p className="text-lg leading-relaxed text-ink-silver">
              A focused body of products, prototypes, and technical systems spanning data
              analytics, computer vision, infrastructure diagnostics, and full-stack applications.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <ProjectShowcaseClient />
      </section>
    </div>
  );
}
