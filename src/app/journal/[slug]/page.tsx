import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { journalEntries, getJournalEntryBySlug } from "@/data/journal";

export function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) {
    return { title: "Note Not Found" };
  }
  return {
    title: entry.title,
    description: entry.summary,
    keywords: [...entry.tags, entry.category, "AKIELANCE"],
    openGraph: {
      title: `${entry.title} | AKIELANCE`,
      description: entry.summary,
      type: "article",
    },
  };
}

export default async function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="bg-obsidian text-ink-light min-h-screen">
      <header className="bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 lg:py-24 space-y-6">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-silver transition-colors hover:text-ink-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Journal Notes
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="uppercase tracking-[0.16em] text-sky-accent">
              {entry.category}
            </span>
            <span className="text-white/20">·</span>
            <span className="text-ink-silver">{entry.date}</span>
            <span className="text-white/20">·</span>
            <span className="text-ink-silver">{entry.readingTime}</span>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {entry.title}
          </h1>

          <p className="text-lg leading-relaxed text-ink-silver">{entry.summary}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 space-y-10">
        {entry.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            {section.heading && (
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-light pt-2">
                {section.heading}
              </h2>
            )}
            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-base leading-[1.8] text-ink-silver">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <div className="border-t border-white/10 pt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-midnight px-3 py-1 font-mono text-xs text-ink-silver"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            href="/journal"
            className="font-mono text-xs uppercase tracking-[0.16em] text-sky-accent hover:underline"
          >
            ← Back to Journal
          </Link>
        </div>
      </div>
    </article>
  );
}
