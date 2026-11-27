"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/brand/SocialIcons";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";

export function ProjectShowcaseClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5 border-b border-white/10 pb-6"
      >
        {projectCategories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                isSelected
                  ? "bg-ink-light text-obsidian"
                  : "border border-white/12 bg-white/[0.03] text-ink-silver hover:border-white/30 hover:text-ink-light"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col justify-between border border-white/10 bg-midnight transition-colors hover:border-sky-accent/45"
          >
            <div>
              <Link href={`/projects/${project.slug}`} className="block">
                <ProjectVisual
                  type={project.visualType}
                  className="aspect-[16/9] border-0 border-b border-white/10"
                />
              </Link>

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
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-ink-light transition-colors group-hover:text-sky-accent"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                  </Link>
                  <p className="text-sm leading-relaxed text-ink-silver">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-ink-silver"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] px-7 py-4 text-xs">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-ink-light transition-colors hover:text-sky-accent"
              >
                View Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-silver hover:text-ink-light"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-silver hover:text-ink-light"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
