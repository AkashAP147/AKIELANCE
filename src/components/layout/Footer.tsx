import React from "react";
import Link from "next/link";
import { AkielanceWordmark } from "@/components/brand/AkielanceMark";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-obsidian text-ink-silver">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block text-ink-light">
              <AkielanceWordmark symbolSize={22} />
            </Link>
            <p className="font-display text-lg font-medium text-ink-light">
              {siteConfig.brand.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-ink-silver">
              {siteConfig.brand.supportingStatement} An independent, founder-led technology brand
              by {siteConfig.founder.name}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-light/70">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ink-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-light/70">
              Connect
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="transition-colors hover:text-ink-light"
                >
                  {siteConfig.links.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink-light"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink-light"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-silver/70 sm:flex-row sm:items-center">
          <p>© {year} AKIELANCE. Built by {siteConfig.founder.name}.</p>
          <p className="font-mono tracking-wider uppercase">
            {siteConfig.brand.philosophy}
          </p>
        </div>
      </div>
    </footer>
  );
}
